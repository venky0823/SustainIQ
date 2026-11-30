import { useRef, useCallback } from 'react'
import { useLocalStorage } from './useLocalStorage'

export function useSoundEffects() {
  // Muted by default as requested
  const [isMuted, setIsMuted] = useLocalStorage<boolean>('blockforge:sound-muted', true)
  const audioCtxRef = useRef<AudioContext | null>(null)

  const getContext = useCallback(() => {
    if (isMuted) return null
    if (!audioCtxRef.current && typeof window !== 'undefined') {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      if (AudioCtx) {
        audioCtxRef.current = new AudioCtx()
      }
    }
    if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {})
    }
    return audioCtxRef.current
  }, [isMuted])

  const playTone = useCallback(
    (freq: number, duration: number, type: OscillatorType = 'square', gainPeak = 0.08, delay = 0) => {
      const ctx = getContext()
      if (!ctx) return

      const now = ctx.currentTime + delay
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()

      osc.type = type
      osc.frequency.setValueAtTime(freq, now)

      gain.gain.setValueAtTime(0.0001, now)
      gain.gain.linearRampToValueAtTime(gainPeak, now + 0.01)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)

      osc.connect(gain)
      gain.connect(ctx.destination)

      osc.start(now)
      osc.stop(now + duration + 0.02)
    },
    [getContext],
  )

  const playClick = useCallback(() => {
    playTone(520, 0.055, 'square', 0.06)
  }, [playTone])

  const playPlace = useCallback(() => {
    playTone(220, 0.07, 'triangle', 0.09)
    playTone(330, 0.05, 'square', 0.04, 0.025)
  }, [playTone])

  const playCraft = useCallback(() => {
    playTone(440, 0.08, 'square', 0.07, 0)
    playTone(554.37, 0.08, 'square', 0.07, 0.07)
    playTone(659.25, 0.14, 'square', 0.08, 0.14)
  }, [playTone])

  const playLevelUp = useCallback(() => {
    const notes = [523.25, 659.25, 783.99, 1046.5]
    notes.forEach((n, idx) => {
      playTone(n, 0.12, 'square', 0.07, idx * 0.08)
    })
  }, [playTone])

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev)
  }, [setIsMuted])

  return {
    isMuted,
    toggleMute,
    playClick,
    playPlace,
    playCraft,
    playLevelUp,
  }
}
