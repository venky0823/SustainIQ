import React from 'react';
import { PixelSprite } from '../assets/pixelSprites';
import { PixelButton } from './PixelButton';
import { StatusBars } from './StatusBars';

interface HeroSectionProps {
  isNight: boolean;
  xp: number;
  craftedCount: number;
  savedCount: number;
  onJumpTo: (sectionId: string) => void;
  onToggleDayNight: () => void;
  onClickSound: () => void;
}

const STARS = [
  { top: '12%', left: '8%', delay: '0s', size: 'w-1.5 h-1.5' },
  { top: '20%', left: '22%', delay: '0.7s', size: 'w-2 h-2' },
  { top: '9%', left: '41%', delay: '1.2s', size: 'w-1.5 h-1.5' },
  { top: '26%', left: '58%', delay: '0.4s', size: 'w-2 h-2' },
  { top: '14%', left: '74%', delay: '1.6s', size: 'w-1.5 h-1.5' },
  { top: '30%', left: '88%', delay: '0.9s', size: 'w-2 h-2' },
  { top: '38%', left: '14%', delay: '1.4s', size: 'w-1.5 h-1.5' },
  { top: '35%', left: '66%', delay: '0.2s', size: 'w-1.5 h-1.5' },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  isNight,
  xp,
  craftedCount,
  savedCount,
  onJumpTo,
  onToggleDayNight,
  onClickSound,
}) => {
  return (
    <section
      id="hero"
      className={`relative overflow-hidden transition-colors duration-500 ${
        isNight ? 'sky-night' : 'sky-day'
      }`}
    >
      {/* Celestial Body (Sun or Moon) */}
      <div
        aria-hidden="true"
        className={`absolute top-8 right-8 sm:right-16 w-16 h-16 sm:w-20 sm:h-20 border-4 border-[#1A1A1A] shadow-pixel transition-all duration-500 ${
          isNight ? 'bg-zinc-200' : 'bg-gold'
        }`}
      >
        {isNight ? (
          <>
            <span className="block w-4 h-4 bg-zinc-400 m-2" />
            <span className="block w-3 h-3 bg-zinc-300 ml-8 mt-1" />
          </>
        ) : (
          <span className="block w-8 h-8 bg-yellow-200 m-2" />
        )}
      </div>

      {/* Night Stars */}
      {isNight ? (
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          {STARS.map((star, idx) => (
            <span
              key={idx}
              className={`absolute ${star.size} bg-white animate-twinkle`}
              style={{
                top: star.top,
                left: star.left,
                animationDelay: star.delay,
              }}
            />
          ))}
        </div>
      ) : null}

      {/* Moving Pixel Clouds */}
      <div aria-hidden="true" className="absolute inset-x-0 top-6 pointer-events-none">
        <div className="animate-cloud-slow w-36 h-10 bg-white/85 border-4 border-white/40 shadow-pixel-sm ml-4 opacity-85" />
        <div className="animate-cloud-med w-48 h-12 bg-white/75 border-4 border-white/30 shadow-pixel-sm mt-8 opacity-75" />
      </div>

      {/* Floating Decorative Voxels */}
      <div
        aria-hidden="true"
        className="hidden md:flex absolute left-10 bottom-20 animate-pixel-float pixel-panel p-2"
      >
        <PixelSprite id="diamond" className="w-10 h-10" />
      </div>
      <div
        aria-hidden="true"
        className="hidden md:flex absolute right-12 bottom-24 animate-pixel-float-delayed pixel-panel p-2"
      >
        <PixelSprite id="crown" className="w-10 h-10" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pt-14 pb-16 sm:pt-20 sm:pb-24 text-center">
        <div className="inline-block pixel-panel-dark px-3 py-1.5 mb-6">
          <span className="font-pixel text-[10px] sm:text-xs text-diamond">
            BLOCKY CRAFTING &amp; SEED STUDIO
          </span>
        </div>

        <h1 className="font-pixel text-2xl sm:text-4xl md:text-5xl text-white leading-tight drop-shadow-[4px_4px_0px_#1A1A1A] mb-5">
          BUILD WORLDS.
          <span className="block text-gold mt-3">FORGE GEAR.</span>
        </h1>

        <p
          className={`max-w-2xl mx-auto font-vt text-2xl sm:text-3xl leading-snug mb-8 ${
            isNight ? 'text-zinc-200' : 'text-zinc-900 bg-white/70 px-4 py-2 border-4 border-[#1A1A1A] shadow-pixel-sm'
          }`}
        >
          Experiment on an interactive 3×3 crafting bench, switch between pixel
          day and starlit night skies, and roll deterministic voxel world seeds.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
          <PixelButton
            variant="grass"
            size="lg"
            onClick={() => {
              onClickSound();
              onJumpTo('crafting');
            }}
          >
            Open Crafting Bench
          </PixelButton>
          <PixelButton
            variant="diamond"
            size="lg"
            onClick={() => {
              onClickSound();
              onJumpTo('seeds');
            }}
          >
            Roll World Seed
          </PixelButton>
          <PixelButton
            variant="stone"
            size="lg"
            onClick={() => {
              onClickSound();
              onToggleDayNight();
            }}
          >
            {isNight ? 'Rise Sun' : 'Summon Night'}
          </PixelButton>
        </div>

        {/* Player HUD Status */}
        <StatusBars xp={xp} craftedCount={craftedCount} savedCount={savedCount} />
      </div>

      {/* Grass & Dirt Pixel Ground Strip */}
      <div aria-hidden="true">
        <div className="terrain-grass-top" />
        <div className="terrain-dirt-ground h-8 border-b-4 border-[#1A1A1A]" />
      </div>
    </section>
  );
};
