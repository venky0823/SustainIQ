import { PixelButton } from './PixelButton'

interface NotFoundVoidProps {
  onRespawn: () => void
  onSoundClick: () => void
}

export function NotFoundVoid({ onRespawn, onSoundClick }: NotFoundVoidProps) {
  return (
    <main className="min-h-[calc(100vh-88px)] flex items-center justify-center px-4 py-12">
      <div className="max-w-lg w-full bg-[#120918]/95 border-4 border-[#B91C1C] shadow-[8px_8px_0_#000] p-6 sm:p-10 text-center">
        <div className="inline-block bg-[#B91C1C] text-white font-pixel text-xs px-3 py-1 mb-4 border-2 border-black">
          ERROR 404 • Y = -64
        </div>
        <h1 className="font-pixel text-xl sm:text-2xl text-[#ef4444] leading-relaxed mb-4 drop-shadow-[3px_3px_0_#000]">
          You fell into the void!
        </h1>
        <p className="font-vt text-2xl text-zinc-300 mb-8">
          This chunk doesn&apos;t exist in the current world seed. Respawn at the surface to keep
          crafting and exploring.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <PixelButton variant="grass" onSoundClick={onSoundClick} onClick={onRespawn}>
            RESPAWN AT SPAWN
          </PixelButton>
        </div>
      </div>
    </main>
  )
}
