import { Mic, MicOff, Video, VideoOff, SkipForward } from 'lucide-react';

interface VideoControlsProps {
  isMuted: boolean;
  isVideoOff: boolean;
  onToggleMute: () => void;
  onToggleVideo: () => void;
  onSkip: () => void;
}

export default function VideoControls({
  isMuted,
  isVideoOff,
  onToggleMute,
  onToggleVideo,
  onSkip,
}: VideoControlsProps) {
  return (
    <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 flex gap-4">
      <button
        onClick={onToggleMute}
        className={`p-4 rounded-full shadow-lg transition-all ${
          isMuted ? 'bg-red-500 hover:bg-red-600' : 'bg-white hover:bg-gray-100'
        }`}
      >
        {isMuted ? (
          <MicOff className={`w-6 h-6 ${isMuted ? 'text-white' : 'text-gray-700'}`} />
        ) : (
          <Mic className="w-6 h-6 text-gray-700" />
        )}
      </button>

      <button
        onClick={onToggleVideo}
        className={`p-4 rounded-full shadow-lg transition-all ${
          isVideoOff ? 'bg-red-500 hover:bg-red-600' : 'bg-white hover:bg-gray-100'
        }`}
      >
        {isVideoOff ? (
          <VideoOff className={`w-6 h-6 ${isVideoOff ? 'text-white' : 'text-gray-700'}`} />
        ) : (
          <Video className="w-6 h-6 text-gray-700" />
        )}
      </button>

      <button
        onClick={onSkip}
        className="p-4 rounded-full bg-blue-500 hover:bg-blue-600 shadow-lg transition-all"
      >
        <SkipForward className="w-6 h-6 text-white" />
      </button>
    </div>
  );
}
