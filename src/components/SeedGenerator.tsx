import React, { useMemo, useState } from 'react';
import { GeneratedWorld, generateWorldFromSeed } from '../assets/worldData';
import { PixelButton } from './PixelButton';

interface SeedGeneratorProps {
  savedSeeds: string[];
  onSaveSeed: (seed: string) => void;
  onRemoveSeed: (seed: string) => void;
  onPlayClick: () => void;
}

const RANDOM_WORDS = [
  'EMERALD-PEAK',
  'DIAMOND-CAVERN',
  'REDSTONE-FORGE',
  'FROST-CITADEL',
  'STARLIGHT-BAY',
  'TIMBER-VALLEY',
  'OBSIDIAN-GATE',
  'SUNCREST-777',
];

export const SeedGenerator: React.FC<SeedGeneratorProps> = ({
  savedSeeds,
  onSaveSeed,
  onRemoveSeed,
  onPlayClick,
}) => {
  const [seedInput, setSeedInput] = useState<string>('EMERALD-PEAK-2026');
  const [copied, setCopied] = useState<boolean>(false);

  const world: GeneratedWorld = useMemo(
    () => generateWorldFromSeed(seedInput),
    [seedInput],
  );

  const isSaved = savedSeeds.includes(world.seedText);

  const handleRandomize = () => {
    onPlayClick();
    const word = RANDOM_WORDS[Math.floor(Math.random() * RANDOM_WORDS.length)];
    const num = Math.floor(100 + Math.random() * 8999);
    setSeedInput(`${word}-${num}`);
    setCopied(false);
  };

  const handleCopy = async () => {
    onPlayClick();
    try {
      await navigator.clipboard.writeText(world.seedText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="seeds"
      className="py-14 px-4 sm:px-6 max-w-6xl mx-auto"
      aria-labelledby="seeds-heading"
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-pixel text-[10px] text-gold mb-2">
            PROCEDURAL BIOME ROLLER
          </p>
          <h2
            id="seeds-heading"
            className="font-pixel text-xl sm:text-2xl text-white drop-shadow-[3px_3px_0px_#111]"
          >
            World Seed Generator
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Generator Controls & Terrain Preview */}
        <div className="lg:col-span-8 pixel-panel p-5 sm:p-6 text-deepslate-dark">
          {/* Input Row */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleRandomize();
            }}
            className="flex flex-col sm:flex-row gap-3 mb-6"
          >
            <label htmlFor="world-seed-input" className="sr-only">
              World Seed Text or Number
            </label>
            <input
              id="world-seed-input"
              type="text"
              value={seedInput}
              maxLength={40}
              onChange={(e) => setSeedInput(e.target.value)}
              placeholder="Enter custom seed..."
              className="pixel-focus flex-1 bg-[#1A1A1A] text-diamond font-vt text-2xl px-4 py-2 border-4 border-[#373737] placeholder:text-zinc-500"
            />
            <PixelButton type="submit" variant="gold" size="md">
              Roll Random
            </PixelButton>
            <PixelButton variant="stone" size="md" onClick={handleCopy}>
              {copied ? 'Copied!' : 'Copy'}
            </PixelButton>
          </form>

          {/* World Summary + 8x8 Pixel Biome Map */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            {/* 8x8 Deterministic Biome Grid */}
            <div className="md:col-span-5 flex flex-col items-center">
              <div
                className="grid grid-cols-8 gap-0.5 bg-[#111] p-2 border-4 border-[#373737] shadow-pixel-sm w-48 h-48 sm:w-52 sm:h-52"
                role="img"
                aria-label={`Pixel terrain preview for ${world.worldName}`}
              >
                {world.tiles.map((color, idx) => (
                  <div
                    key={idx}
                    className="w-full h-full"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
              <p className="mt-2 font-vt text-lg text-zinc-800">
                Hash: #{world.numericSeed}
              </p>
            </div>

            {/* World Specs */}
            <div className="md:col-span-7 space-y-4">
              <div className="pixel-panel-dark p-4 text-white">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <h3 className="font-pixel text-sm text-gold">
                    {world.worldName}
                  </h3>
                  <span className="font-pixel text-[9px] bg-grass px-2 py-1 border-2 border-[#111]">
                    {world.primaryBiome.climate}
                  </span>
                </div>
                <p className="font-vt text-xl text-zinc-300">
                  Spawn: X {world.spawn.x} / Y {world.spawn.y} / Z {world.spawn.z}
                </p>
                <p className="font-vt text-xl text-diamond">
                  Ore Richness: {world.oreRichness}% • Primary: {world.primaryBiome.name}
                </p>
              </div>

              {/* Biome Mix Progress Bars */}
              <div className="space-y-2">
                {world.biomeShares.map(({ biome, pct }) => (
                  <div key={biome.id}>
                    <div className="flex justify-between font-vt text-xl text-zinc-900">
                      <span>{biome.name}</span>
                      <span>{pct}%</span>
                    </div>
                    <div className="h-3.5 bg-[#222] border-2 border-[#111]">
                      <div
                        className="h-full transition-all duration-300"
                        style={{
                          width: `${pct}%`,
                          backgroundColor: biome.color,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Landmarks & Save */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="flex flex-wrap gap-1.5">
                  {world.landmarks.map((lm) => (
                    <span
                      key={lm}
                      className="bg-[#3C3C3C] text-white font-vt text-lg px-2.5 py-0.5 border-2 border-[#111]"
                    >
                      {lm}
                    </span>
                  ))}
                </div>

                <PixelButton
                  variant={isSaved ? 'stone' : 'diamond'}
                  size="sm"
                  disabled={isSaved}
                  onClick={() => {
                    onPlayClick();
                    onSaveSeed(world.seedText);
                  }}
                >
                  {isSaved ? 'Saved' : 'Save Seed (+20 XP)'}
                </PixelButton>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Saved Worlds Drawer */}
        <aside
          className="lg:col-span-4 pixel-panel-dark p-5 text-white"
          aria-label="Saved World Seeds"
        >
          <h3 className="font-pixel text-xs text-diamond border-b-2 border-zinc-700 pb-3 mb-4">
            SAVED WORLDS ({savedSeeds.length})
          </h3>

          {savedSeeds.length === 0 ? (
            <p className="font-vt text-xl text-zinc-400">
              No seeds bookmarked yet. Roll a seed you like and hit Save Seed!
            </p>
          ) : (
            <ul className="space-y-2.5 max-h-[340px] overflow-y-auto pr-1">
              {savedSeeds.map((saved) => {
                const preview = generateWorldFromSeed(saved);
                return (
                  <li
                    key={saved}
                    className="bg-[#1E1E1E] border-2 border-[#111] p-3 flex items-center justify-between gap-2"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        onPlayClick();
                        setSeedInput(saved);
                      }}
                      className="pixel-focus text-left min-w-0 flex-1"
                    >
                      <p className="font-pixel text-[10px] text-gold truncate">
                        {preview.worldName}
                      </p>
                      <p className="font-vt text-lg text-zinc-400 truncate">
                        Seed: {saved}
                      </p>
                    </button>

                    <PixelButton
                      variant="redstone"
                      size="sm"
                      aria-label={`Delete saved seed ${saved}`}
                      onClick={() => {
                        onPlayClick();
                        onRemoveSeed(saved);
                      }}
                    >
                      ×
                    </PixelButton>
                  </li>
                );
              })}
            </ul>
          )}
        </aside>
      </div>
    </section>
  );
};
