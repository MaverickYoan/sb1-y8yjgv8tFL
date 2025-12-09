import { DrumSound } from '../hooks/useAudioEngine';

interface StepSequencerProps {
  sounds: DrumSound[];
  steps: number;
  pattern: boolean[][];
  currentStep: number;
  onToggleStep: (soundIndex: number, stepIndex: number) => void;
}

export const StepSequencer = ({
  sounds,
  steps,
  pattern,
  currentStep,
  onToggleStep,
}: StepSequencerProps) => {
  return (
    <div className="space-y-2">
      {sounds.map((sound, soundIndex) => (
        <div key={sound.id} className="flex items-center gap-2">
          <div
            className="w-20 px-3 py-2 rounded text-sm font-medium text-white text-center"
            style={{ backgroundColor: sound.color }}
          >
            {sound.name}
          </div>
          <div className="flex gap-1 flex-1">
            {Array.from({ length: steps }).map((_, stepIndex) => {
              const isActive = pattern[soundIndex]?.[stepIndex];
              const isCurrent = stepIndex === currentStep;
              const isMajorBeat = stepIndex % 4 === 0;

              return (
                <button
                  key={stepIndex}
                  onClick={() => onToggleStep(soundIndex, stepIndex)}
                  className={`flex-1 h-10 rounded transition-all ${
                    isMajorBeat ? 'border-2 border-gray-600' : 'border border-gray-700'
                  } ${
                    isActive
                      ? 'shadow-lg'
                      : 'bg-gray-800 hover:bg-gray-700'
                  } ${isCurrent ? 'ring-2 ring-blue-400' : ''}`}
                  style={{
                    backgroundColor: isActive ? sound.color : undefined,
                    transform: isCurrent && isActive ? 'scale(1.1)' : undefined,
                  }}
                />
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};
