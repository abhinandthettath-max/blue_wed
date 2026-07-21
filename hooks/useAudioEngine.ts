"use client";

import { useCallback, useRef, useState } from "react";

type WebAudioWindow = Window &
  typeof globalThis & {
    webkitAudioContext?: typeof AudioContext;
  };

type AmbientGraph = {
  oscillators: OscillatorNode[];
  filter: BiquadFilterNode;
};

export function useAudioEngine() {
  const [enabled, setEnabled] = useState(true);
  const enabledRef = useRef(true);
  const contextRef = useRef<AudioContext | null>(null);
  const masterRef = useRef<GainNode | null>(null);
  const ambientRef = useRef<AmbientGraph | null>(null);

  const getContext = useCallback(async () => {
    if (!contextRef.current) {
      const win = window as WebAudioWindow;
      const AudioContextCtor = win.AudioContext ?? win.webkitAudioContext;
      if (!AudioContextCtor) {
        return null;
      }

      const context = new AudioContextCtor();
      const master = context.createGain();
      master.gain.value = 0;
      master.connect(context.destination);

      contextRef.current = context;
      masterRef.current = master;
    }

    if (contextRef.current.state === "suspended") {
      await contextRef.current.resume();
    }

    return contextRef.current;
  }, []);

  const startAmbient = useCallback(async () => {
    if (!enabledRef.current) {
      return;
    }

    const context = await getContext();
    const master = masterRef.current;
    if (!context || !master) {
      return;
    }

    if (!ambientRef.current) {
      const filter = context.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 850;
      filter.Q.value = 0.6;
      filter.connect(master);

      const oscillators = [146.83, 220, 293.66, 369.99].map((frequency, index) => {
        const oscillator = context.createOscillator();
        const gain = context.createGain();

        oscillator.type = index % 2 === 0 ? "sine" : "triangle";
        oscillator.frequency.value = frequency;
        gain.gain.value = index === 0 ? 0.024 : 0.014;
        oscillator.connect(gain);
        gain.connect(filter);
        oscillator.start();

        return oscillator;
      });

      ambientRef.current = { oscillators, filter };
    }

    master.gain.cancelScheduledValues(context.currentTime);
    master.gain.setTargetAtTime(0.22, context.currentTime, 0.28);
  }, [getContext]);

  const fadeAmbient = useCallback(async (target: number) => {
    const context = await getContext();
    const master = masterRef.current;
    if (!context || !master) {
      return;
    }

    master.gain.cancelScheduledValues(context.currentTime);
    master.gain.setTargetAtTime(target, context.currentTime, 0.45);
  }, [getContext]);

  const playPaper = useCallback(async () => {
    if (!enabledRef.current) {
      return;
    }

    const context = await getContext();
    const master = masterRef.current;
    if (!context || !master) {
      return;
    }

    const duration = 0.52;
    const buffer = context.createBuffer(1, Math.floor(context.sampleRate * duration), context.sampleRate);
    const data = buffer.getChannelData(0);

    for (let index = 0; index < data.length; index += 1) {
      const progress = index / data.length;
      data[index] = (Math.random() * 2 - 1) * (1 - progress) ** 2.4;
    }

    const noise = context.createBufferSource();
    const filter = context.createBiquadFilter();
    const gain = context.createGain();

    filter.type = "highpass";
    filter.frequency.value = 780;
    gain.gain.setValueAtTime(0.0001, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.14, context.currentTime + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + duration);

    noise.buffer = buffer;
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(master);
    noise.start();
  }, [getContext]);

  const playSeal = useCallback(async () => {
    if (!enabledRef.current) {
      return;
    }

    const context = await getContext();
    const master = masterRef.current;
    if (!context || !master) {
      return;
    }

    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const filter = context.createBiquadFilter();

    oscillator.type = "triangle";
    oscillator.frequency.setValueAtTime(130, context.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(72, context.currentTime + 0.16);
    filter.type = "lowpass";
    filter.frequency.value = 420;
    gain.gain.setValueAtTime(0.001, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.08, context.currentTime + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.2);

    oscillator.connect(filter);
    filter.connect(gain);
    gain.connect(master);
    oscillator.start();
    oscillator.stop(context.currentTime + 0.22);
  }, [getContext]);

  const toggle = useCallback(() => {
    setEnabled((current) => {
      const next = !current;
      enabledRef.current = next;
      void fadeAmbient(next ? 0.22 : 0);
      return next;
    });
  }, [fadeAmbient]);

  return {
    enabled,
    toggle,
    startAmbient,
    playPaper,
    playSeal,
  };
}
