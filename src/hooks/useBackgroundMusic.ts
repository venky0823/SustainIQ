import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Provides optional toggleable ambient pixel music (synthesized via Web Audio API,
 * no external MP3 required) plus crisp block-click and TNT sound effects.
 */
export function useBackgroundMusic() {
  const [isMusicPlaying, setIsMusicPlaying] = useState(false)
  const audioCtxRef = useRef<AudioContext | null>(null)
  const loopTimerRef = useRef<number | null>(null)
  const stepRef = useRef(0)

  const ensureContext = useCallback(() => {
    if (typeof window === 'undefined') return null
    if (!audioCtxRef.current) {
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
  }, [])

  const playNote = useCallback(
    (freq: number, duration: number, type: OscillatorType, volume: number, delay = 0) => {
      const ctx = ensureContext()
      if (!ctx) return

      const start = ctx.currentTime + delay
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()

      osc.type = type
      osc.frequency.setValueAtTime(freq, start)

      gain.gain.setValueAtTime(0.0001, start)
      gain.gain.linearRampToValueAtTime(volume, start + 0.04)
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration)

      osc.connect(gain)
      gain.connect(ctx.destination)

      osc.start(start)
      osc.stop(start + duration + 0.05)
    },
    [ensureContext],
  )

  // Gentle ambient pentatonic melody reminiscent of calm sandbox background music
  useEffect(() => {
    if (!isMusicPlaying) {
      if (loopTimerRef.current !== null) {
        window.clearInterval(loopTimerRef.current)
        loopTimerRef.current = null
      }
      return
    }

    const melody = [
      261.63, // C4
      329.63, // E4
      392.0, // G4
      493.88, // B4
      392.0, // G4
      329.63, // E4
      293.66, // D4
      349.23, // F4
      440.0, // A4
      392.0, // G4
      261.63, // C4
      0, // Rest
    ]

    const playStep = () => {
      const freq = melody[stepRef.current % melody.length]
      stepRef.current += 1
      if (freq > 0) {
        playNote(freq, 1.35, 'triangle', 0.045)
        if (stepRef.current % 4 === 1) {
          playNote(freq / 2, 1.8, 'sine', 0.03)
        }
      }
    }

    playStep()
    loopTimerRef.current = window.setInterval(playStep, 950)

    return () => {
      if (loopTimerRef.current !== null) {
        window.clearInterval(loopTimerRef.current)
        loopTimerRef.current = null
      }
    }
  }, [isMusicPlaying, playNote])

  const toggleMusic = useCallback(() => {
    setIsMusicPlaying((prev) => !prev)
  }, [])

  const playClickSfx = useCallback(() => {
    if (!isMusicPlaying) return
    playNote(520, 0.055, 'square', 0.04)
  }, [isMusicPlaying, playNote])

  const playAchievementSfx = useCallback(() => {
    if (!isMusicPlaying) return
    const notes = [523.25, 659.25, 783.99, 1046.5]
    notes.forEach((n, idx) => {
      playNote(n, 0.14, 'square', 0.045, idx * 0.07)
    })
  }, [isMusicPlaying, playNote])

  return {
    isMusicPlaying,
    toggleMusic,
    playClickSfx,
    playAchievementSfx,
  }
}
