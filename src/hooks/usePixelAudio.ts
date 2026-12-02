import { useCallback, useRef } from 'react';
import { useLocalStorage } from './useLocalStorage';

/**
 * Optional retro Web Audio API sound synthesizer.
 * Muted by default per spec; toggles cleanly via HUD button.
 */
export function usePixelAudio() {
  const [muted, setMuted] = useLocalStorage<boolean>('vf_sound_muted', true);
  const ctxRef = useRef<AudioContext | null>(null);

  const getContext = useCallback((): AudioContext | null => {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;
    if (!ctxRef.current) {
      ctxRef.current = new AudioCtx();
    }
    if (ctxRef.current.state === 'suspended') {
      void ctxRef.current.resume();
    }
    return ctxRef.current;
  }, []);

  const playTone = useCallback(
    (freq: number, duration: number, type: OscillatorType = 'square', gainPeak = 0.06, delay = 0) => {
      if (muted) return;
      const ctx = getContext();
      if (!ctx) return;

      const startTime = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, startTime);

      gain.gain.setValueAtTime(0.001, startTime);
      gain.gain.exponentialRampToValueAtTime(gainPeak, startTime + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + duration + 0.02);
    },
    [getContext, muted],
  );

  const playClick = useCallback(() => {
    playTone(520, 0.055, 'square', 0.045);
  }, [playTone]);

  const playPlace = useCallback(() => {
    playTone(320, 0.06, 'triangle', 0.07);
    playTone(440, 0.05, 'square', 0.03, 0.025);
  }, [playTone]);

  const playCraft = useCallback(() => {
    playTone(523.25, 0.07, 'square', 0.05, 0);
    playTone(659.25, 0.07, 'square', 0.05, 0.06);
    playTone(783.99, 0.11, 'square', 0.055, 0.12);
  }, [playTone]);

  const playLevelUp = useCallback(() => {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      playTone(n, 0.11, 'square', 0.055, idx * 0.08);
    });
  }, [playTone]);

  const toggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      if (!next) {
        // Play a soft confirmation chime immediately when unmuting
        const ctx = getContext();
        if (ctx) {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'square';
          osc.frequency.setValueAtTime(660, ctx.currentTime);
          gain.gain.setValueAtTime(0.04, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.09);
        }
      }
      return next;
    });
  }, [getContext, setMuted]);

  return {
    muted,
    toggleMute,
    playClick,
    playPlace,
    playCraft,
    playLevelUp,
  };
}
