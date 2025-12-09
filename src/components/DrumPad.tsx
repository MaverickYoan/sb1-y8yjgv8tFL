import { DrumSound } from '../hooks/useAudioEngine';

interface DrumPadProps {
  sound: DrumSound;
  onPlay: (sound: DrumSound) => void;
  isActive: boolean;
}

export const DrumPad = ({ sound, onPlay, isActive }: DrumPadProps) => {
  return (
    <button
      onClick={() => onPlay(sound)}
      className={`relative h-24 rounded-lg font-bold text-white transition-all duration-150 transform active:scale-95 ${
        isActive ? 'scale-105 shadow-2xl' : 'shadow-lg hover:scale-102'
      }`}
      style={{
        backgroundColor: sound.color,
        boxShadow: isActive ? `0 0 30px ${sound.color}` : undefined,
      }}
    >
      <div className="flex flex-col items-center justify-center h-full">
        <span className="text-lg">{sound.name}</span>
      </div>
    </button>
  );
};
