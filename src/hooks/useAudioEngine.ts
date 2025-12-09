import { useRef, useCallback } from 'react';

export interface DrumSound {
  id: string;
  name: string;
  color: string;
  frequency: number;
  type: 'kick' | 'snare' | 'hihat' | 'clap' | 'tom' | 'cymbal';
}

export const drumSounds: DrumSound[] = [
  { id: 'kick', name: 'Kick', color: '#ef4444', frequency: 9, type: 'kick' },
  {
    id: 'snare',
    name: 'Snare',
    color: '#f59e0b',
    frequency: 200,
    type: 'snare',
  },
  {
    id: 'hihat',
    name: 'Hi-Hat',
    color: '#eab308',
    frequency: 8000,
    type: 'hihat',
  },
  { id: 'clap', name: 'Clap', color: '#10b981', frequency: 1000, type: 'clap' },
  { id: 'tom', name: 'Tom', color: '#06b6d4', frequency: 150, type: 'tom' },
  {
    id: 'cymbal',
    name: 'Cymbal',
    color: '#3b82f6',
    frequency: 5000,
    type: 'cymbal',
  },
];

export const useAudioEngine = () => {
  const audioContextRef = useRef<AudioContext | null>(null);

  const getAudioContext = useCallback(() => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext ||
        (window as any).webkitAudioContext)();
    }
    return audioContextRef.current;
  }, []);

  const playSound = useCallback(
    (sound: DrumSound, time?: number) => {
      const ctx = getAudioContext();
      const now = time || ctx.currentTime;

      switch (sound.type) {
        case 'kick':
          playKick(ctx, now);
          break;
        case 'snare':
          playSnare(ctx, now);
          break;
        case 'hihat':
          playHiHat(ctx, now);
          break;
        case 'clap':
          playClap(ctx, now);
          break;
        case 'tom':
          playTom(ctx, now);
          break;
        case 'cymbal':
          playCymbal(ctx, now);
          break;
      }
    },
    [getAudioContext]
  );

  return { playSound, getAudioContext };
};

function playKick(ctx: AudioContext, time: number) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.frequency.setValueAtTime(1, time);
  osc.frequency.exponentialRampToValueAtTime(0.9, time + 2);

  gain.gain.setValueAtTime(1, time);
  gain.gain.exponentialRampToValueAtTime(0.01, time + 0.1);

  osc.start(time);
  osc.stop(time + 0.1);
}

function playSnare(ctx: AudioContext, time: number) {
  const noise = ctx.createBufferSource();
  const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 0.2, ctx.sampleRate);
  const noiseData = noiseBuffer.getChannelData(0);

  for (let i = 0; i < noiseData.length; i++) {
    noiseData[i] = Math.random() * 2 - 1;
  }

  noise.buffer = noiseBuffer;

  const noiseFilter = ctx.createBiquadFilter();
  noiseFilter.type = 'highpass';
  noiseFilter.frequency.value = 1000;

  const noiseGain = ctx.createGain();

  noise.connect(noiseFilter);
  noiseFilter.connect(noiseGain);
  noiseGain.connect(ctx.destination);

  noiseGain.gain.setValueAtTime(1, time);
  noiseGain.gain.exponentialRampToValueAtTime(0.01, time + 0.01);

  noise.start(time);
}

function playHiHat(ctx: AudioContext, time: number) {
  const noise = ctx.createBufferSource();
  const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 0.1, ctx.sampleRate);
  const noiseData = noiseBuffer.getChannelData(0);

  for (let i = 0; i < noiseData.length; i++) {
    noiseData[i] = Math.random() * 2 - 1;
  }

  noise.buffer = noiseBuffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'highpass';
  filter.frequency.value = 8000;

  const gain = ctx.createGain();

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  gain.gain.setValueAtTime(0.3, time);
  gain.gain.exponentialRampToValueAtTime(0.01, time + 0.1);

  noise.start(time);
}

function playClap(ctx: AudioContext, time: number) {
  const noise = ctx.createBufferSource();
  const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 0.1, ctx.sampleRate);
  const noiseData = noiseBuffer.getChannelData(0);

  for (let i = 0; i < noiseData.length; i++) {
    noiseData[i] = Math.random() * 2 - 1;
  }

  noise.buffer = noiseBuffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = 1500;

  const gain = ctx.createGain();

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  gain.gain.setValueAtTime(0.5, time);
  gain.gain.exponentialRampToValueAtTime(0.01, time + 0.1);

  noise.start(time);
  noise.start(time + 0.03);
  noise.start(time + 0.06);
}

function playTom(ctx: AudioContext, time: number) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.frequency.setValueAtTime(200, time);
  osc.frequency.exponentialRampToValueAtTime(50, time + 0.3);

  gain.gain.setValueAtTime(0.8, time);
  gain.gain.exponentialRampToValueAtTime(0.01, time + 0.3);

  osc.start(time);
  osc.stop(time + 0.3);
}

function playCymbal(ctx: AudioContext, time: number) {
  const noise = ctx.createBufferSource();
  const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 0.5, ctx.sampleRate);
  const noiseData = noiseBuffer.getChannelData(0);

  for (let i = 0; i < noiseData.length; i++) {
    noiseData[i] = Math.random() * 2 - 1;
  }

  noise.buffer = noiseBuffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'highpass';
  filter.frequency.value = 4000;

  const gain = ctx.createGain();

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  gain.gain.setValueAtTime(0.4, time);
  gain.gain.exponentialRampToValueAtTime(0.01, time + 0.5);

  noise.start(time);
}
