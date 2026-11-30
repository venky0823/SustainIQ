import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ShowcaseImage, TransitionMode } from '../types/craftsite'
import { MinecraftItemIcon } from './MinecraftIcons'
import { PixelButton } from './PixelButton'

interface ImageShowcaseProps {
  images: ShowcaseImage[]
  loading?: boolean
  transitionMode?: TransitionMode
  autoPlayMs?: number
  onClickSfx?: () => void
}

const DISSOLVE_TILES = Array.from({ length: 40 }, (_, i) => ({
  id: i,
  delayMs: ((i * 37) % 10) * 18,
  shade: i % 3 === 0 ? '#2f2f35' : i % 2 === 0 ? '#44444c' : '#1f1f24',
}))

export function ImageShowcase({
  images,
  loading = false,
  transitionMode = 'block-dissolve',
  autoPlayMs = 5000,
  onClickSfx,
}: ImageShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [transitionKey, setTransitionKey] = useState(0)
  const [isDissolving, setIsDissolving] = useState(false)
  const [lightboxOpen, setLightboxOpen] = useState(false)

  const safeIndex = images.length > 0 ? activeIndex % images.length : 0
  const currentImage = images[safeIndex]

  const goTo = useCallback(
    (nextIdx: number) => {
      if (images.length === 0) return
      const normalized = (nextIdx + images.length) % images.length
      setActiveIndex(normalized)
      setTransitionKey((k) => k + 1)
      setIsDissolving(true)
    },
    [images.length],
  )

  useEffect(() => {
    if (!isDissolving) return
    const timer = window.setTimeout(() => setIsDissolving(false), 540)
    return () => window.clearTimeout(timer)
  }, [isDissolving, transitionKey])

  const goNext = useCallback(() => goTo(safeIndex + 1), [goTo, safeIndex])
  const goPrev = useCallback(() => goTo(safeIndex - 1), [goTo, safeIndex])

  // Auto-playing carousel
  useEffect(() => {
    if (images.length <= 1 || isPaused || lightboxOpen) return
    const timer = window.setInterval(() => {
      goNext()
    }, Math.max(2500, autoPlayMs))
    return () => window.clearInterval(timer)
  }, [images.length, isPaused, lightboxOpen, autoPlayMs, goNext])

  // Keyboard support inside full-screen lightbox
  useEffect(() => {
    if (!lightboxOpen) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false)
      if (e.key === 'ArrowRight') goNext()
      if (e.key === 'ArrowLeft') goPrev()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [lightboxOpen, goNext, goPrev])

  const dissolveOverlay = useMemo(() => {
    if (transitionMode !== 'block-dissolve' || !isDissolving || transitionKey === 0) return null
    return (
      <div
        key={transitionKey}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 grid grid-cols-8 grid-rows-5"
      >
        {DISSOLVE_TILES.map((tile) => (
          <div
            key={tile.id}
            className="animate-block-dissolve"
            style={{
              backgroundColor: tile.shade,
              animationDelay: `${tile.delayMs}ms`,
            }}
          />
        ))}
      </div>
    )
  }, [transitionMode, isDissolving, transitionKey])

  return (
    <section
      aria-labelledby="showcase-heading"
      className="mc-gui-window p-3 sm:p-4 flex flex-col gap-3"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Panel Header */}
      <div className="flex items-center justify-between gap-2 border-b-4 border-[#555555] pb-2">
        <div className="flex items-center gap-2">
          <MinecraftItemIcon id="beacon" size={22} />
          <h2
            id="showcase-heading"
            className="font-pixel text-xs sm:text-sm text-[#1f1f1f] tracking-wide"
          >
            WORLD SHOWCASE
          </h2>
        </div>
        <span className="font-pixel text-[10px] text-[#454545]">
          {images.length > 0 ? `${safeIndex + 1} / ${images.length}` : '0 / 0'}
        </span>
      </div>

      {/* Main Viewport */}
      <div className="mc-gui-inset relative w-full aspect-[16/9] min-h-[220px] sm:min-h-[300px] overflow-hidden group">
        {loading ? (
          <div className="absolute inset-0 flex items-center justify-center bg-[#18181b]">
            <p className="font-pixel text-xs text-zinc-300 animate-pulse">LOADING GALLERY...</p>
          </div>
        ) : !currentImage ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center bg-[#1c1c20]">
            <MinecraftItemIcon id="chest" size={44} />
            <p className="font-pixel text-xs text-[#FCDB05]">CHEST IS EMPTY</p>
            <p className="font-vt text-xl text-zinc-300 max-w-md">
              No showcase images uploaded yet. Sign in at /admin to drag-and-drop screenshots!
            </p>
          </div>
        ) : (
          <>
            <button
              type="button"
              onClick={() => {
                onClickSfx?.()
                setLightboxOpen(true)
              }}
              className="w-full h-full block cursor-zoom-in relative focus:outline-none"
              aria-label={`Open full-screen preview: ${currentImage.alt || currentImage.caption}`}
            >
              <img
                key={currentImage.id}
                src={currentImage.url}
                alt={currentImage.alt || currentImage.caption || 'Showcase screenshot'}
                className={`w-full h-full object-cover transition-opacity duration-500 ${
                  transitionMode === 'fade' ? 'opacity-100' : ''
                }`}
              />
              {/* Preload next image lazily */}
              {images.length > 1 && (
                <img
                  src={images[(safeIndex + 1) % images.length].url}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="hidden"
                />
              )}

              {/* Hover zoom hint */}
              <span className="absolute top-3 right-3 z-20 bg-[#181818]/85 border-2 border-[#55555a] px-2.5 py-1 font-pixel text-[9px] text-[#FCDB05] opacity-0 group-hover:opacity-100 transition-opacity">
                ⛶ FULLSCREEN
              </span>
            </button>

            {dissolveOverlay}

            {/* Pixel Prev / Next Arrows */}
            {images.length > 1 && (
              <>
                <PixelButton
                  onClick={goPrev}
                  onSoundClick={onClickSfx}
                  aria-label="Previous image"
                  className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 z-20 px-2.5 py-2 text-xs opacity-90 hover:opacity-100"
                >
                  ◀
                </PixelButton>
                <PixelButton
                  onClick={goNext}
                  onSoundClick={onClickSfx}
                  aria-label="Next image"
                  className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 z-20 px-2.5 py-2 text-xs opacity-90 hover:opacity-100"
                >
                  ▶
                </PixelButton>
              </>
            )}
          </>
        )}
      </div>

      {/* Caption & Dot Indicators */}
      {currentImage && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[#232327] border-3 border-[#181818] px-3 py-2 shadow-[inset_2px_2px_0_#111114]">
          <p className="font-vt text-xl sm:text-2xl text-[#fef08a] leading-snug">
            {currentImage.caption || 'Untitled build screenshot'}
          </p>

          {images.length > 1 && (
            <div className="flex items-center gap-1.5 shrink-0" role="tablist" aria-label="Slide indicators">
              {images.map((img, idx) => {
                const isActive = idx === safeIndex
                return (
                  <button
                    key={img.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`View slide ${idx + 1}`}
                    onClick={() => {
                      onClickSfx?.()
                      goTo(idx)
                    }}
                    className={`w-3.5 h-3.5 border-2 border-[#111111] cursor-pointer transition-transform ${
                      isActive
                        ? 'bg-[#75c63e] scale-110 shadow-[0_0_6px_rgba(117,198,62,0.8)]'
                        : 'bg-[#6b6b73] hover:bg-[#9c9ca6]'
                    }`}
                  />
                )
              })}
            </div>
          )}
        </div>
      )}

      {/* Full-Screen Lightbox Modal */}
      {lightboxOpen && currentImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Full-screen image preview"
          className="fixed inset-0 z-[150] bg-black/90 flex items-center justify-center p-3 sm:p-6"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="mc-gui-window-dark max-w-6xl w-full p-3 sm:p-4 flex flex-col gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3">
              <p className="font-pixel text-[10px] sm:text-xs text-[#FCDB05] truncate">
                {currentImage.caption || `SLIDE ${safeIndex + 1}`}
              </p>
              <PixelButton
                variant="redstone"
                onClick={() => setLightboxOpen(false)}
                onSoundClick={onClickSfx}
                aria-label="Close full-screen preview"
                className="px-3 py-1.5 text-[10px]"
              >
                ✕ CLOSE
              </PixelButton>
            </div>

            <div className="relative bg-black border-4 border-[#141414] flex items-center justify-center max-h-[75vh] overflow-hidden">
              <img
                src={currentImage.url}
                alt={currentImage.alt || currentImage.caption || 'Full-screen preview'}
                className="max-h-[73vh] w-auto object-contain"
              />
              {images.length > 1 && (
                <>
                  <PixelButton
                    onClick={goPrev}
                    onSoundClick={onClickSfx}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 px-3 py-2"
                  >
                    ◀
                  </PixelButton>
                  <PixelButton
                    onClick={goNext}
                    onSoundClick={onClickSfx}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 px-3 py-2"
                  >
                    ▶
                  </PixelButton>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
