import { lazy, Suspense, useEffect, useState } from 'react'
import { Hotbar, type NavTarget } from './components/Hotbar'
import { NotFoundVoid } from './components/NotFoundVoid'
import { PixelButton } from './components/PixelButton'
import { SkyBackdrop } from './components/SkyBackdrop'
import { StatusBars } from './components/StatusBars'
import { VoxelIcon } from './components/VoxelIcon'
import { XPBar } from './components/XPBar'
import { useDayNight } from './hooks/useDayNight'
import { useLocalStorage } from './hooks/useLocalStorage'
import { useSoundEffects } from './hooks/useSoundEffects'

const CraftingGrid = lazy(() => import('./components/CraftingGrid'))
const SeedGenerator = lazy(() => import('./components/SeedGenerator'))

function isRootRoute(): boolean {
  const base = import.meta.env.BASE_URL || '/'
  const path = window.location.pathname
  const normalizedBase = base.endsWith('/') ? base.slice(0, -1) : base
  return path === '/' || path === base || path === `${normalizedBase}/` || path === normalizedBase
}

function PanelSkeleton({ label }: { label: string }) {
  return (
    <div className="inv-panel p-8 text-center">
      <p className="font-pixel text-xs text-[#3C3C3C] animate-pulse">LOADING {label}...</p>
    </div>
  )
}

export function App() {
  const { isNight, toggleDayNight } = useDayNight()
  const { isMuted, toggleMute, playClick, playPlace, playCraft, playLevelUp } = useSoundEffects()
  const [xp, setXp] = useLocalStorage<number>('blockforge:xp', 35)
  const [activeSection, setActiveSection] = useState<NavTarget>('hero')
  const [isVoidPage, setIsVoidPage] = useState<boolean>(() => !isRootRoute())

  const awardXp = (amount: number, isCraft = false) => {
    const prevLevel = Math.floor(xp / 100)
    const nextXp = xp + amount
    const nextLevel = Math.floor(nextXp / 100)
    setXp(nextXp)
    if (nextLevel > prevLevel) {
      playLevelUp()
    } else if (isCraft) {
      playCraft()
    }
  }

  const handleNavigate = (target: NavTarget) => {
    setActiveSection(target)
    if (target === 'void') {
      setIsVoidPage(true)
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    if (isVoidPage) {
      setIsVoidPage(false)
      const base = import.meta.env.BASE_URL || '/'
      window.history.replaceState(null, '', base)
    }
    if (target === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      setTimeout(() => {
        document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 40)
    }
  }

  // Hotbar keyboard shortcuts (1-4)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return
      if (e.key === '1') handleNavigate('hero')
      if (e.key === '2') handleNavigate('crafting')
      if (e.key === '3') handleNavigate('seeds')
      if (e.key === '4') handleNavigate('void')
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  })

  return (
    <div id="top" className="min-h-screen flex flex-col relative pb-24">
      <SkyBackdrop isNight={isNight} />

      <Hotbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        isNight={isNight}
        onToggleNight={toggleDayNight}
        isMuted={isMuted}
        onToggleMute={toggleMute}
        onSoundClick={playClick}
      />

      {isVoidPage ? (
        <NotFoundVoid
          onSoundClick={playClick}
          onRespawn={() => handleNavigate('hero')}
        />
      ) : (
        <main className="flex-1 w-full max-w-5xl mx-auto px-4 pt-8 sm:pt-12 flex flex-col gap-10">
          {/* Hero Section */}
          <section
            aria-labelledby="hero-title"
            className="inv-panel-dark p-6 sm:p-10 relative overflow-hidden"
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-8 space-y-5">
                <div className="inline-block bg-[#5DA130] border-2 border-[#141414] px-3 py-1 font-pixel text-[10px] text-white">
                  VOXEL SANDBOX STUDIO • 100% ORIGINAL
                </div>

                <h1
                  id="hero-title"
                  className="font-pixel text-xl sm:text-3xl leading-relaxed text-[#FCDB05] drop-shadow-[4px_4px_0_#141414]"
                >
                  FORGE BLOCKS.
                  <br />
                  ROLL NEW WORLDS.
                </h1>

                <p className="font-vt text-2xl sm:text-3xl text-zinc-200 max-w-2xl leading-snug">
                  An original pixel-crafted web playground with an interactive 3x3 crafting bench,
                  day/night sky cycle, XP progression, and deterministic world seed generator.
                </p>

                <div className="flex flex-wrap gap-3 pt-1">
                  <PixelButton
                    variant="grass"
                    onSoundClick={playClick}
                    onClick={() => handleNavigate('crafting')}
                  >
                    ⚒ OPEN CRAFTING BENCH
                  </PixelButton>
                  <PixelButton
                    variant="diamond"
                    onSoundClick={playClick}
                    onClick={() => handleNavigate('seeds')}
                  >
                    ❖ GENERATE SEED
                  </PixelButton>
                </div>
              </div>

              {/* Floating Original Pixel Blocks */}
              <div
                className="md:col-span-4 flex items-center justify-center gap-4 py-4"
                aria-hidden="true"
              >
                <div className="inv-slot p-3 animate-float-block">
                  <VoxelIcon id="crystal_pickaxe" size={48} />
                </div>
                <div
                  className="inv-slot p-3 animate-float-block"
                  style={{ animationDelay: '0.8s' }}
                >
                  <VoxelIcon id="prism_beacon" size={48} />
                </div>
                <div
                  className="inv-slot p-3 animate-float-block"
                  style={{ animationDelay: '1.6s' }}
                >
                  <VoxelIcon id="solar_crown" size={48} />
                </div>
              </div>
            </div>

            {/* Player HUD: Hearts, Hunger & XP Bar */}
            <div className="mt-8 pt-6 border-t-4 border-[#181818] space-y-3">
              <StatusBars hearts={10} hunger={9} />
              <XPBar xp={xp} />
            </div>
          </section>

          {/* Lazy-loaded Interactive Crafting Grid */}
          <Suspense fallback={<PanelSkeleton label="CRAFTING BENCH" />}>
            <CraftingGrid
              onCraftSuccess={(gained) => awardXp(gained, true)}
              onPlaceSound={playPlace}
              onClickSound={playClick}
            />
          </Suspense>

          {/* Lazy-loaded World Seed Generator */}
          <Suspense fallback={<PanelSkeleton label="SEED GENERATOR" />}>
            <SeedGenerator
              onClickSound={playClick}
              onGenerateXp={(gained) => awardXp(gained, false)}
            />
          </Suspense>
        </main>
      )}

      <footer className="max-w-5xl w-full mx-auto px-4 mt-12">
        <div className="inv-panel-dark px-5 py-4 flex flex-wrap items-center justify-between gap-3 text-zinc-300">
          <p className="font-vt text-xl">
            BlockForge • Original pixel-art assets &amp; Web Audio SFX • Ready for static deploy
          </p>
          <button
            type="button"
            onClick={() => {
              playClick()
              handleNavigate('void')
            }}
            className="font-pixel text-[10px] text-[#ef4444] hover:text-[#FCDB05] underline cursor-pointer"
          >
            VISIT 404 VOID
          </button>
        </div>
      </footer>
    </div>
  )
}

export default App
