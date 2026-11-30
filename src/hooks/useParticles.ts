import { createContext, useContext } from 'react'

export interface ParticleContextValue {
  spawnBurst: (clientX: number, clientY: number, palette?: string[]) => void
}

export const ParticleContext = createContext<ParticleContextValue>({
  spawnBurst: () => {},
})

export function useParticles() {
  return useContext(ParticleContext)
}
