import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { RecipeDef } from './assets/worldData';
import { HeroSection } from './components/HeroSection';
import { ActiveRoute, HotbarNav } from './components/HotbarNav';
import { NotFoundVoid } from './components/NotFoundVoid';
import { useLocalStorage } from './hooks/useLocalStorage';
import { usePixelAudio } from './hooks/usePixelAudio';

const CraftingGrid = lazy(() =>
  import('./components/CraftingGrid').then((m) => ({ default: m.CraftingGrid })),
);
const SeedGenerator = lazy(() =>
  import('./components/SeedGenerator').then((m) => ({ default: m.SeedGenerator })),
);

function resolveInitialRoute(): ActiveRoute {
  if (typeof window === 'undefined') return 'home';
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const rawPath = window.location.pathname;
  const relative = rawPath.startsWith(base) ? rawPath.slice(base.length) : rawPath;
  const normalized = relative.replace(/\/+$/, '') || '/';
  return normalized === '/' || normalized === '/index.html' ? 'home' : 'void';
}

const SectionFallback: React.FC<{ label: string }> = ({ label }) => (
  <div className="max-w-6xl mx-auto px-4 py-12">
    <div className="pixel-panel-dark p-6 text-center font-pixel text-xs text-zinc-300">
      Loading {label}...
    </div>
  </div>
);

export function App() {
  const [route, setRoute] = useState<ActiveRoute>(resolveInitialRoute);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [isNight, setIsNight] = useLocalStorage<boolean>('vf_night_mode', false);
  const [xp, setXp] = useLocalStorage<number>('vf_xp', 40);
  const [craftedCount, setCraftedCount] = useLocalStorage<number>('vf_crafted_count', 0);
  const [discoveredIds, setDiscoveredIds] = useLocalStorage<string[]>('vf_discovered', []);
  const [savedSeeds, setSavedSeeds] = useLocalStorage<string[]>('vf_saved_seeds', [
    'EMERALD-PEAK-2026',
  ]);
  const [toast, setToast] = useState<string | null>(null);

  const { muted, toggleMute, playClick, playPlace, playCraft, playLevelUp } =
    usePixelAudio();

  useEffect(() => {
    const onPopState = () => {
      setRoute(resolveInitialRoute());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 2600);
  }, []);

  const gainXp = useCallback(
    (amount: number, sourceLabel?: string) => {
      const prevLevel = Math.floor(xp / 100) + 1;
      const nextXp = xp + amount;
      const nextLevel = Math.floor(nextXp / 100) + 1;
      setXp(nextXp);
      if (nextLevel > prevLevel) {
        playLevelUp();
        showToast(`LEVEL UP! Reached Level ${nextLevel}!`);
      } else if (sourceLabel) {
        showToast(`${sourceLabel} (+${amount} XP)`);
      }
    },
    [playLevelUp, setXp, showToast, xp],
  );

  const handleNavigateSection = useCallback((sectionId: string) => {
    const base = import.meta.env.BASE_URL;
    if (window.location.pathname !== base) {
      window.history.pushState({}, '', base);
    }
    setRoute('home');
    setActiveSection(sectionId);
    window.requestAnimationFrame(() => {
      const el = document.getElementById(sectionId);
      el?.scrollIntoView({ behavior: 'smooth' });
    });
  }, []);

  const handleOpenVoid = useCallback(() => {
    const base = import.meta.env.BASE_URL.replace(/\/$/, '');
    window.history.pushState({}, '', `${base}/404`);
    setRoute('void');
    window.scrollTo({ top: 0 });
  }, []);

  const handleRespawn = useCallback(() => {
    handleNavigateSection('hero');
  }, [handleNavigateSection]);

  const handleCraftSuccess = useCallback(
    (recipe: RecipeDef, isFirstDiscovery: boolean) => {
      playCraft();
      setCraftedCount((c) => c + 1);
      if (isFirstDiscovery) {
        setDiscoveredIds((prev) =>
          prev.includes(recipe.id) ? prev : [...prev, recipe.id],
        );
      }
      gainXp(recipe.xp);
    },
    [gainXp, playCraft, setCraftedCount, setDiscoveredIds],
  );

  const handleSaveSeed = useCallback(
    (seed: string) => {
      if (savedSeeds.includes(seed)) return;
      setSavedSeeds((prev) => [seed, ...prev]);
      gainXp(20, 'World seed bookmarked');
    },
    [gainXp, savedSeeds, setSavedSeeds],
  );

  const handleRemoveSeed = useCallback(
    (seed: string) => {
      setSavedSeeds((prev) => prev.filter((s) => s !== seed));
    },
    [setSavedSeeds],
  );

  return (
    <div className="min-h-screen flex flex-col deepslate-texture text-zinc-100">
      <HotbarNav
        activeSection={activeSection}
        route={route}
        isNight={isNight}
        muted={muted}
        onToggleDayNight={() => setIsNight((prev) => !prev)}
        onToggleMute={toggleMute}
        onNavigateSection={handleNavigateSection}
        onOpenVoid={handleOpenVoid}
        onClickSound={playClick}
      />

      {/* Live Toast */}
      {toast ? (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 pixel-tooltip px-4 py-3"
        >
          <p className="font-pixel text-[10px] text-gold">{toast}</p>
        </div>
      ) : null}

      {route === 'void' ? (
        <NotFoundVoid onRespawn={handleRespawn} onPlayClick={playClick} />
      ) : (
        <main className="flex-1">
          <HeroSection
            isNight={isNight}
            xp={xp}
            craftedCount={craftedCount}
            savedCount={savedSeeds.length}
            onJumpTo={handleNavigateSection}
            onToggleDayNight={() => setIsNight((prev) => !prev)}
            onClickSound={playClick}
          />

          <Suspense fallback={<SectionFallback label="Crafting Grid" />}>
            <CraftingGrid
              discoveredIds={discoveredIds}
              onCraftSuccess={handleCraftSuccess}
              onPlayPlace={playPlace}
              onPlayClick={playClick}
            />
          </Suspense>

          <div className="max-w-6xl mx-auto px-4 sm:px-6" aria-hidden="true">
            <div className="h-2 bg-[#1A1A1A] border-y-2 border-[#4F4F4F]" />
          </div>

          <Suspense fallback={<SectionFallback label="Seed Generator" />}>
            <SeedGenerator
              savedSeeds={savedSeeds}
              onSaveSeed={handleSaveSeed}
              onRemoveSeed={handleRemoveSeed}
              onPlayClick={playClick}
            />
          </Suspense>
        </main>
      )}

      {/* Terrain Footer */}
      <footer className="mt-10">
        <div className="terrain-grass-top" aria-hidden="true" />
        <div className="terrain-dirt-ground border-t-4 border-[#1A1A1A] py-6 px-4 text-center">
          <div className="max-w-4xl mx-auto pixel-panel-dark px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="font-vt text-xl text-zinc-200">
              VoxelForge — Original Blocky Web Studio. Press keys{' '}
              <kbd className="bg-zinc-800 px-1.5 border border-zinc-600">1</kbd>–
              <kbd className="bg-zinc-800 px-1.5 border border-zinc-600">4</kbd>{' '}
              to switch hotbar slots.
            </p>
            <button
              type="button"
              onClick={() => {
                playClick();
                handleOpenVoid();
              }}
              className="pixel-focus font-pixel text-[10px] text-diamond underline hover:text-gold"
            >
              Visit 404 Void
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
