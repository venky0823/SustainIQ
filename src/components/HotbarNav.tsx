import React, { useEffect } from 'react';

export type ActiveRoute = 'home' | 'void';

interface HotbarNavProps {
  activeSection: string;
  route: ActiveRoute;
  isNight: boolean;
  muted: boolean;
  onToggleDayNight: () => void;
  onToggleMute: () => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenVoid: () => void;
  onClickSound: () => void;
}

const NavIcon: React.FC<{ kind: 'spawn' | 'craft' | 'seed' | 'void' | 'sky' | 'sound'; active?: boolean }> = ({
  kind,
  active,
}) => {
  switch (kind) {
    case 'spawn':
      return (
        <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className="w-6 h-6 pixelated" aria-hidden="true">
          <rect x="2" y="2" width="12" height="4" fill="#5DA130" />
          <rect x="2" y="6" width="12" height="8" fill="#8B5A2B" />
        </svg>
      );
    case 'craft':
      return (
        <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className="w-6 h-6 pixelated" aria-hidden="true">
          <rect x="2" y="2" width="12" height="12" fill="#A06B38" />
          <rect x="3" y="3" width="4" height="4" fill="#5E3B1A" />
          <rect x="9" y="3" width="4" height="4" fill="#5E3B1A" />
          <rect x="3" y="9" width="4" height="4" fill="#5E3B1A" />
          <rect x="9" y="9" width="4" height="4" fill="#5E3B1A" />
        </svg>
      );
    case 'seed':
      return (
        <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className="w-6 h-6 pixelated" aria-hidden="true">
          <rect x="3" y="3" width="10" height="10" fill="#2DD4D4" />
          <rect x="5" y="4" width="4" height="4" fill="#5DA130" />
          <rect x="8" y="7" width="4" height="4" fill="#FCDB05" />
        </svg>
      );
    case 'void':
      return (
        <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className="w-6 h-6 pixelated" aria-hidden="true">
          <rect x="2" y="2" width="12" height="12" fill="#18181B" />
          <rect x="5" y="5" width="6" height="6" fill="#7E22CE" />
          <rect x="7" y="7" width="2" height="2" fill="#E879F9" />
        </svg>
      );
    case 'sky':
      return active ? (
        <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className="w-6 h-6 pixelated" aria-hidden="true">
          <rect x="4" y="3" width="8" height="10" fill="#E5E7EB" />
          <rect x="8" y="4" width="4" height="8" fill="#1E293B" />
          <rect x="3" y="5" width="1" height="1" fill="#FCDB05" />
        </svg>
      ) : (
        <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className="w-6 h-6 pixelated" aria-hidden="true">
          <rect x="4" y="4" width="8" height="8" fill="#FCDB05" />
          <rect x="7" y="1" width="2" height="2" fill="#FDE047" />
          <rect x="7" y="13" width="2" height="2" fill="#FDE047" />
          <rect x="1" y="7" width="2" height="2" fill="#FDE047" />
          <rect x="13" y="7" width="2" height="2" fill="#FDE047" />
        </svg>
      );
    case 'sound':
      return active ? (
        <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className="w-6 h-6 pixelated" aria-hidden="true">
          <rect x="2" y="6" width="3" height="4" fill="#9CA3AF" />
          <rect x="5" y="4" width="3" height="8" fill="#D1D5DB" />
          <rect x="10" y="5" width="2" height="2" fill="#B91C1C" />
          <rect x="12" y="7" width="2" height="2" fill="#B91C1C" />
          <rect x="10" y="9" width="2" height="2" fill="#B91C1C" />
          <rect x="12" y="5" width="2" height="2" fill="#B91C1C" />
          <rect x="12" y="9" width="2" height="2" fill="#B91C1C" />
        </svg>
      ) : (
        <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className="w-6 h-6 pixelated" aria-hidden="true">
          <rect x="2" y="6" width="3" height="4" fill="#9CA3AF" />
          <rect x="5" y="4" width="3" height="8" fill="#E5E7EB" />
          <rect x="10" y="6" width="1" height="4" fill="#5DA130" />
          <rect x="12" y="4" width="1" height="8" fill="#2DD4D4" />
        </svg>
      );
  }
};

export const HotbarNav: React.FC<HotbarNavProps> = ({
  activeSection,
  route,
  isNight,
  muted,
  onToggleDayNight,
  onToggleMute,
  onNavigateSection,
  onOpenVoid,
  onClickSound,
}) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === '1') {
        onClickSound();
        onNavigateSection('hero');
      } else if (e.key === '2') {
        onClickSound();
        onNavigateSection('crafting');
      } else if (e.key === '3') {
        onClickSound();
        onNavigateSection('seeds');
      } else if (e.key === '4') {
        onClickSound();
        onOpenVoid();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClickSound, onNavigateSection, onOpenVoid]);

  const slots = [
    {
      id: 'hero',
      keyNum: '1',
      label: 'Spawn',
      kind: 'spawn' as const,
      active: route === 'home' && activeSection === 'hero',
      onClick: () => {
        onClickSound();
        onNavigateSection('hero');
      },
    },
    {
      id: 'crafting',
      keyNum: '2',
      label: 'Craft',
      kind: 'craft' as const,
      active: route === 'home' && activeSection === 'crafting',
      onClick: () => {
        onClickSound();
        onNavigateSection('crafting');
      },
    },
    {
      id: 'seeds',
      keyNum: '3',
      label: 'Seeds',
      kind: 'seed' as const,
      active: route === 'home' && activeSection === 'seeds',
      onClick: () => {
        onClickSound();
        onNavigateSection('seeds');
      },
    },
    {
      id: 'void',
      keyNum: '4',
      label: 'Void',
      kind: 'void' as const,
      active: route === 'void',
      onClick: () => {
        onClickSound();
        onOpenVoid();
      },
    },
  ];

  return (
    <header className="sticky top-0 z-50 bg-deepslate-dark/95 border-b-4 border-[#111111] shadow-pixel">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
        {/* Brand */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            onClickSound();
            onNavigateSection('hero');
          }}
          className="pixel-focus flex items-center gap-2.5 text-white no-underline"
        >
          <span className="w-8 h-8 border-2 border-[#111] bg-grass flex items-center justify-center shadow-pixel-sm">
            <span className="w-3.5 h-3.5 bg-diamond block" />
          </span>
          <span className="font-pixel text-xs sm:text-sm tracking-wide text-gold drop-shadow-[2px_2px_0px_#111]">
            VOXELFORGE
          </span>
        </a>

        {/* Hotbar Navigation */}
        <nav aria-label="Hotbar Navigation" className="flex items-center gap-1.5 sm:gap-2">
          {slots.map((slot) => (
            <button
              key={slot.id}
              type="button"
              onClick={slot.onClick}
              aria-current={slot.active ? 'page' : undefined}
              className={`pixel-focus relative flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 transition-colors ${
                slot.active ? 'pixel-slot-active text-deepslate-dark' : 'pixel-slot text-white'
              }`}
            >
              <span className="hidden md:inline font-pixel text-[8px] opacity-75">
                {slot.keyNum}
              </span>
              <NavIcon kind={slot.kind} />
              <span className="font-pixel text-[9px] sm:text-[10px]">
                {slot.label}
              </span>
            </button>
          ))}

          <div className="w-1 h-7 bg-[#111] mx-0.5 hidden sm:block" aria-hidden="true" />

          {/* Day/Night Toggle */}
          <button
            type="button"
            onClick={() => {
              onClickSound();
              onToggleDayNight();
            }}
            aria-label={isNight ? 'Switch to Day sky' : 'Switch to Night sky'}
            aria-pressed={isNight}
            title={isNight ? 'Night Mode (click for Day)' : 'Day Mode (click for Night)'}
            className="pixel-slot pixel-focus flex items-center gap-1.5 px-2.5 py-1.5 text-white"
          >
            <NavIcon kind="sky" active={isNight} />
            <span className="hidden lg:inline font-pixel text-[9px]">
              {isNight ? 'Night' : 'Day'}
            </span>
          </button>

          {/* Audio Mute/Unmute Toggle */}
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? 'Unmute pixel sound effects' : 'Mute pixel sound effects'}
            aria-pressed={!muted}
            title={muted ? 'Sound Muted (click to enable)' : 'Sound On (click to mute)'}
            className="pixel-slot pixel-focus flex items-center gap-1.5 px-2.5 py-1.5 text-white"
          >
            <NavIcon kind="sound" active={muted} />
            <span className="hidden lg:inline font-pixel text-[9px]">
              {muted ? 'Muted' : 'SFX'}
            </span>
          </button>
        </nav>
      </div>
    </header>
  );
};
