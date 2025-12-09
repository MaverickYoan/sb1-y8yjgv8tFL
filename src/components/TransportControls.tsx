import { Play, Pause, Square, RotateCcw } from 'lucide-react';

interface TransportControlsProps {
  isPlaying: boolean;
  onPlayPause: () => void;
  onStop: () => void;
  onClear: () => void;
  tempo: number;
  onTempoChange: (tempo: number) => void;
}

export const TransportControls = ({
  isPlaying,
  onPlayPause,
  onStop,
  onClear,
  tempo,
  onTempoChange,
}: TransportControlsProps) => {
  return (
    <div className="flex items-center gap-4 bg-gray-800 p-4 rounded-lg">
      <div className="flex gap-2">
        <button
          onClick={onPlayPause}
          className="p-3 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
        >
          {isPlaying ? <Pause size={24} /> : <Play size={24} />}
        </button>
        <button
          onClick={onStop}
          className="p-3 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
        >
          <Square size={24} />
        </button>
        <button
          onClick={onClear}
          className="p-3 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors"
        >
          <RotateCcw size={24} />
        </button>
      </div>

      <div className="flex items-center gap-3 ml-auto">
        <label className="text-white font-medium">BPM:</label>
        <input
          type="range"
          min="60"
          max="200"
          value={tempo}
          onChange={(e) => onTempoChange(Number(e.target.value))}
          className="w-32"
        />
        <span className="text-white font-bold text-lg w-12">{tempo}</span>
      </div>
    </div>
  );
};
