import { useState } from 'react';
import { Video } from 'lucide-react';
import VideoPlayer from './components/VideoPlayer';
import VideoControls from './components/VideoControls';
import ChatBox from './components/ChatBox';

function App() {
  const [localStream, setLocalStream] = useState<MediaStream | null>(null);
  const [remoteStream] = useState<MediaStream | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const startCamera = async () => {
    try {
      setError(null);
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });
      setLocalStream(stream);
      setHasStarted(true);
    } catch (error: any) {
      console.error('Camera error:', error);
      setError('Unable to access camera/microphone. Please grant permissions and try again.');
    }
  };

  const startSearch = () => {
    setIsSearching(true);
    setTimeout(() => {
      setIsSearching(false);
    }, 3000);
  };

  const toggleAudio = () => {
    if (localStream) {
      localStream.getAudioTracks().forEach((track) => {
        track.enabled = !isMuted;
      });
      setIsMuted(!isMuted);
    }
  };

  const toggleVideo = () => {
    if (localStream) {
      localStream.getVideoTracks().forEach((track) => {
        track.enabled = isVideoOff;
      });
      setIsVideoOff(!isVideoOff);
    }
  };

  const skipPartner = () => {
    setIsSearching(true);
    setTimeout(() => {
      setIsSearching(false);
    }, 2000);
  };

  if (!hasStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-2xl p-8 max-w-md text-center">
          <Video className="w-16 h-16 text-blue-500 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome to Lively</h1>
          <p className="text-gray-600 mb-6">
            Connect with random strangers for video chat. Click below to start.
          </p>
          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-4 text-sm">
              {error}
            </div>
          )}
          <button
            onClick={startCamera}
            className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg hover:from-blue-600 hover:to-purple-600 transition-all transform hover:scale-105 shadow-lg font-semibold"
          >
            Start Lively
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600">
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Video className="w-8 h-8 text-blue-500" />
              <h1 className="text-3xl font-bold text-gray-800">Lively</h1>
            </div>
            <div className="text-sm text-gray-600">
              {remoteStream ? (
                <span className="flex items-center">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
                  Connected
                </span>
              ) : (
                <span className="text-gray-500">Not connected</span>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-2xl overflow-hidden">
              <div className="relative aspect-video">
                {remoteStream ? (
                  <VideoPlayer stream={remoteStream} muted={false} />
                ) : (
                  <div className="w-full h-full bg-gray-900 flex items-center justify-center min-h-[400px]">
                    {isSearching ? (
                      <div className="text-center">
                        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-white mx-auto mb-4"></div>
                        <p className="text-white text-xl font-semibold">Looking for someone...</p>
                      </div>
                    ) : (
                      <button
                        onClick={startSearch}
                        className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg text-xl font-semibold hover:from-blue-600 hover:to-purple-600 transition-all transform hover:scale-105 shadow-lg"
                      >
                        Start Chatting
                      </button>
                    )}
                  </div>
                )}

                {localStream && (
                  <div className="absolute bottom-4 right-4 w-48 aspect-video rounded-lg overflow-hidden shadow-lg border-2 border-white">
                    <VideoPlayer stream={localStream} muted={true} />
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <ChatBox disabled={!remoteStream} />
          </div>
        </div>
      </div>

      {localStream && (
        <VideoControls
          isMuted={isMuted}
          isVideoOff={isVideoOff}
          onToggleMute={toggleAudio}
          onToggleVideo={toggleVideo}
          onSkip={skipPartner}
        />
      )}
    </div>
  );
}

export default App;
