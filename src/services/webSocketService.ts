import { Client, IMessage } from '@stomp/stompjs';
import SockJS from 'sockjs-client';

export interface SignalingMessage {
  type: 'OFFER' | 'ANSWER' | 'ICE_CANDIDATE' | 'MATCH_REQUEST' | 'MATCH_FOUND' | 'SKIP' | 'DISCONNECT';
  fromUserId?: string;
  toUserId?: string;
  roomId?: string;
  data?: any;
}

class WebSocketService {
  client: Client | null = null;
  connected: boolean = false;
  subscriptions: Map<string, any> = new Map();

  connect(url: string = 'http://localhost:8080/ws'): Promise<void> {
    return new Promise((resolve, reject) => {
      const socket = new SockJS(url);

      this.client = new Client({
        webSocketFactory: () => socket,
        debug: (str: string) => console.log('STOMP:', str),
        reconnectDelay: 5000,
        heartbeatIncoming: 4000,
        heartbeatOutgoing: 4000,
      });

      this.client.onConnect = () => {
        console.log('WebSocket connected');
        this.connected = true;
        resolve();
      };

      this.client.onStompError = (frame) => {
        console.error('STOMP error:', frame);
        reject(frame);
      };

      this.client.activate();
    });
  }

  subscribe(destination: string, callback: (data: any) => void): any {
    if (!this.connected || !this.client) {
      console.error('WebSocket not connected');
      return null;
    }

    const subscription = this.client.subscribe(destination, (message: IMessage) => {
      const data = JSON.parse(message.body);
      callback(data);
    });

    this.subscriptions.set(destination, subscription);
    return subscription;
  }

  send(destination: string, body: any): void {
    if (!this.connected || !this.client) {
      console.error('WebSocket not connected');
      return;
    }

    this.client.publish({
      destination,
      body: JSON.stringify(body),
    });
  }

  requestMatch(userId: string): void {
    this.send('/app/match', {
      type: 'MATCH_REQUEST',
      fromUserId: userId,
    });
  }

  sendSignal(signal: SignalingMessage): void {
    this.send('/app/signal', signal);
  }

  skipPartner(userId: string, roomId: string): void {
    this.send('/app/skip', {
      type: 'SKIP',
      fromUserId: userId,
      roomId: roomId,
    });
  }

  disconnect(): void {
    this.subscriptions.forEach((subscription) => {
      subscription.unsubscribe();
    });
    this.subscriptions.clear();

    if (this.client) {
      this.client.deactivate();
      this.client = null;
    }
    this.connected = false;
  }
}

export default new WebSocketService();
