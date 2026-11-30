import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { ParticleContext } from '../hooks/useParticles'

interface BlockParticle {
  id: number
  x: number
  y: number
  vx: number
  vy: number
  size: number
  color: string
  life: number
}

const DEFAULT_PALETTE = ['#5da130', '#8b5a2b', '#7f7f7f', '#a3a3a3', '#fcdb05']

export function ParticleProvider({ children }: { children: ReactNode }) {
  const [particles, setParticles] = useState<BlockParticle[]>([])
  const idRef = useRef(0)

  const spawnBurst = useCallback(
    (clientX: number, clientY: number, palette: string[] = DEFAULT_PALETTE) => {
      if (
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        return
      }
      const next: BlockParticle[] = Array.from({ length: 10 }, (_, idx) => {
        const angle = (Math.PI * 2 * idx) / 10 + (Math.random() - 0.5) * 0.45
        const speed = 2.2 + Math.random() * 3.4
        return {
          id: ++idRef.current,
          x: clientX,
          y: clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 2.4,
          size: 5 + Math.floor(Math.random() * 4),
          color: palette[idx % palette.length],
          life: 1,
        }
      })
      setParticles((prev) => [...prev.slice(-40), ...next])
    },
    [],
  )

  useEffect(() => {
    if (particles.length === 0) return
    let rafId = 0

    const tick = () => {
      setParticles((prev) =>
        prev
          .map((p) => ({
            ...p,
            x: p.x + p.vx,
            y: p.y + p.vy,
            vy: p.vy + 0.32,
            life: p.life - 0.055,
          }))
          .filter((p) => p.life > 0),
      )
      rafId = window.requestAnimationFrame(tick)
    }

    rafId = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(rafId)
  }, [particles.length])

  return (
    <ParticleContext.Provider value={{ spawnBurst }}>
      {children}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[100] overflow-hidden"
      >
        {particles.map((p) => (
          <span
            key={p.id}
            className="absolute block border border-[#181818]"
            style={{
              left: `${p.x}px`,
              top: `${p.y}px`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: p.color,
              opacity: Math.max(0, p.life),
              transform: 'translate(-50%, -50%)',
            }}
          />
        ))}
      </div>
    </ParticleContext.Provider>
  )
}
