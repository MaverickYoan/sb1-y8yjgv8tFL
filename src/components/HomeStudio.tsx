import { useState, useEffect, useRef, useCallback } from 'react';
import { useAudioEngine, drumSounds, DrumSound } from '../hooks/useAudioEngine';
import { DrumPad } from './DrumPad';
import { StepSequencer } from './StepSequencer';
import { TransportControls } from './TransportControls';
import { Music } from 'lucide-react';

const STEPS = 16;

export const HomeStudio = () => {
  const [pattern, setPattern] = useState<boolean[][]>(
    Array(drumSounds.length)
      .fill(null)
      .map(() => Array(STEPS).fill(false))
  );
  const [currentStep, setCurrentStep] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [tempo, setTempo] = useState(120);
  const [activePads, setActivePads] = useState<Set<string>>(new Set());

  const { playSound, getAudioContext } = useAudioEngine();
  const intervalRef = useRef<number>();
  const nextStepTimeRef = useRef<number>(0);

  const toggleStep = useCallback((soundIndex: number, stepIndex: number) => {
    setPattern((prev) => {
      const newPattern = prev.map((row) => [...row]);
      newPattern[soundIndex][stepIndex] = !newPattern[soundIndex][stepIndex];
      return newPattern;
    });
  }, []);

  const handlePlayPause = useCallback(() => {
    if (!isPlaying) {
      const ctx = getAudioContext();
      if (ctx.state === 'suspended') {
        ctx.resume();
      }
      nextStepTimeRef.current = ctx.currentTime;
      setIsPlaying(true);
    } else {
      setIsPlaying(false);
    }
  }, [isPlaying, getAudioContext]);

  const handleStop = useCallback(() => {
    setIsPlaying(false);
    setCurrentStep(-1);
  }, []);

  const handleClear = useCallback(() => {
    setPattern(
      Array(drumSounds.length)
        .fill(null)
        .map(() => Array(STEPS).fill(false))
    );
    setIsPlaying(false);
    setCurrentStep(-1);
  }, []);

  const handlePadPlay = useCallback(
    (sound: DrumSound) => {
      playSound(sound);
      setActivePads((prev) => new Set(prev).add(sound.id));
      setTimeout(() => {
        setActivePads((prev) => {
          const newSet = new Set(prev);
          newSet.delete(sound.id);
          return newSet;
        });
      }, 150);
    },
    [playSound]
  );

  useEffect(() => {
    if (!isPlaying) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      return;
    }

    const stepDuration = 60 / tempo / 4;

    intervalRef.current = window.setInterval(() => {
      const ctx = getAudioContext();
      const currentTime = ctx.currentTime;

      if (currentTime >= nextStepTimeRef.current - 0.1) {
        setCurrentStep((prevStep) => {
          const nextStep = (prevStep + 1) % STEPS;

          pattern.forEach((soundPattern, soundIndex) => {
            if (soundPattern[nextStep]) {
              playSound(drumSounds[soundIndex], nextStepTimeRef.current);
            }
          });

          nextStepTimeRef.current += stepDuration;
          return nextStep;
        });
      }
    }, 25);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPlaying, tempo, pattern, playSound, getAudioContext]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <header className="flex items-center gap-4 mb-8">
          <div className="p-3 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl shadow-lg">
            <Music size={32} />
          </div>
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
              HomeStudio
            </h1>
            <p className="text-gray-400 text-sm">Drum Machine & Step Sequencer</p>
          </div>
        </header>

        <TransportControls
          isPlaying={isPlaying}
          onPlayPause={handlePlayPause}
          onStop={handleStop}
          onClear={handleClear}
          tempo={tempo}
          onTempoChange={setTempo}
        />

        <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
          <h2 className="text-xl font-bold mb-4 text-orange-400">Drum Pads</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {drumSounds.map((sound) => (
              <DrumPad
                key={sound.id}
                sound={sound}
                onPlay={handlePadPlay}
                isActive={activePads.has(sound.id)}
              />
            ))}
          </div>
        </div>

        <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
          <h2 className="text-xl font-bold mb-4 text-orange-400">Step Sequencer</h2>
          <StepSequencer
            sounds={drumSounds}
            steps={STEPS}
            pattern={pattern}
            currentStep={currentStep}
            onToggleStep={toggleStep}
          />
        </div>

        <div className="text-center text-gray-500 text-sm space-y-1">
          <p>Click pads to play sounds instantly</p>
          <p>Click grid cells to program your beat</p>
          <p>Press Play to start the sequencer</p>
        </div>
      </div>
    </div>
  );
};
