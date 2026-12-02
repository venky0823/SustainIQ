import React, { useMemo, useState } from 'react';
import { PixelSprite, SpriteId } from '../assets/pixelSprites';
import {
  ITEMS,
  PALETTE_IDS,
  RECIPES,
  RecipeDef,
  matchRecipe,
} from '../assets/worldData';
import { PixelButton } from './PixelButton';
import { SlotCard } from './SlotCard';

interface CraftingGridProps {
  discoveredIds: string[];
  onCraftSuccess: (recipe: RecipeDef, isFirstDiscovery: boolean) => void;
  onPlayPlace: () => void;
  onPlayClick: () => void;
}

export const CraftingGrid: React.FC<CraftingGridProps> = ({
  discoveredIds,
  onCraftSuccess,
  onPlayPlace,
  onPlayClick,
}) => {
  const [selectedMaterial, setSelectedMaterial] = useState<SpriteId>('oak_log');
  const [grid, setGrid] = useState<(SpriteId | null)[]>(() =>
    Array<SpriteId | null>(9).fill(null),
  );
  const [recentCraft, setRecentCraft] = useState<string | null>(null);
  const [showBook, setShowBook] = useState<boolean>(true);

  const matchedRecipe = useMemo(() => matchRecipe(grid), [grid]);

  const handleCellClick = (index: number) => {
    onPlayPlace();
    setGrid((prev) => {
      const next = [...prev];
      next[index] = next[index] === selectedMaterial ? null : selectedMaterial;
      return next;
    });
  };

  const handleCellRightClick = (
    e: React.MouseEvent<HTMLButtonElement>,
    index: number,
  ) => {
    e.preventDefault();
    if (grid[index] !== null) {
      onPlayClick();
      setGrid((prev) => {
        const next = [...prev];
        next[index] = null;
        return next;
      });
    }
  };

  const handleClear = () => {
    onPlayClick();
    setGrid(Array<SpriteId | null>(9).fill(null));
    setRecentCraft(null);
  };

  const handleCraft = () => {
    if (!matchedRecipe) return;
    const isNew = !discoveredIds.includes(matchedRecipe.id);
    onCraftSuccess(matchedRecipe, isNew);
    const outItem = ITEMS[matchedRecipe.output];
    setRecentCraft(
      `Crafted ${matchedRecipe.count}× ${outItem.name}! (+${matchedRecipe.xp} XP${
        isNew ? ' • NEW DISCOVERY' : ''
      })`,
    );
    setGrid(Array<SpriteId | null>(9).fill(null));
  };

  const loadRecipePreset = (recipe: RecipeDef) => {
    onPlayPlace();
    const next = Array<SpriteId | null>(9).fill(null);
    for (let r = 0; r < recipe.pattern.length; r++) {
      for (let c = 0; c < recipe.pattern[r].length; c++) {
        next[r * 3 + c] = recipe.pattern[r][c];
      }
    }
    setGrid(next);
    setRecentCraft(null);
  };

  return (
    <section
      id="crafting"
      className="py-14 px-4 sm:px-6 max-w-6xl mx-auto"
      aria-labelledby="crafting-heading"
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-pixel text-[10px] text-diamond mb-2">
            INTERACTIVE WORKBENCH
          </p>
          <h2
            id="crafting-heading"
            className="font-pixel text-xl sm:text-2xl text-white drop-shadow-[3px_3px_0px_#111]"
          >
            3×3 Crafting Grid
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          <PixelButton
            variant="stone"
            size="sm"
            onClick={() => {
              onPlayClick();
              setShowBook((prev) => !prev);
            }}
          >
            {showBook ? 'Hide Recipe Book' : 'Show Recipe Book'}
          </PixelButton>
          <PixelButton variant="redstone" size="sm" onClick={handleClear}>
            Clear Grid
          </PixelButton>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Workbench Main Panel */}
        <div
          className={`${
            showBook ? 'lg:col-span-7' : 'lg:col-span-12'
          } pixel-panel p-5 sm:p-6 text-deepslate-dark`}
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* 3x3 Grid */}
            <div>
              <p className="font-pixel text-[10px] text-zinc-800 mb-3 text-center md:text-left">
                CRAFTING BENCH (LEFT CLICK PLACE • RIGHT CLICK CLEAR)
              </p>
              <div
                className="grid grid-cols-3 gap-2 bg-[#A6A6A6] p-3 border-4 border-[#373737]"
                role="grid"
                aria-label="3 by 3 crafting grid"
              >
                {grid.map((cell, idx) => (
                  <SlotCard
                    key={idx}
                    itemId={cell}
                    size="md"
                    ariaLabel={
                      cell
                        ? `Grid slot ${idx + 1}: ${ITEMS[cell].name}. Click to toggle.`
                        : `Empty grid slot ${idx + 1}. Click to place ${ITEMS[selectedMaterial].name}.`
                    }
                    onClick={() => handleCellClick(idx)}
                    onContextMenu={(e) => handleCellRightClick(e, idx)}
                  />
                ))}
              </div>
            </div>

            {/* Crafting Arrow */}
            <div className="flex flex-col items-center gap-2" aria-hidden="true">
              <svg
                viewBox="0 0 24 16"
                shapeRendering="crispEdges"
                className="w-12 h-8 pixelated rotate-90 md:rotate-0"
              >
                <rect x="0" y="6" width="14" height="4" fill="#555555" />
                <rect x="14" y="2" width="4" height="12" fill="#555555" />
                <rect x="18" y="4" width="3" height="8" fill="#555555" />
                <rect x="21" y="6" width="3" height="4" fill="#555555" />
              </svg>
            </div>

            {/* Output Slot */}
            <div className="flex flex-col items-center gap-3">
              <p className="font-pixel text-[10px] text-zinc-800">RESULT</p>
              <div className={matchedRecipe ? 'animate-item-pulse' : ''}>
                <SlotCard
                  itemId={matchedRecipe ? matchedRecipe.output : null}
                  count={matchedRecipe ? matchedRecipe.count : undefined}
                  size="lg"
                  selected={Boolean(matchedRecipe)}
                  disabled={!matchedRecipe}
                  ariaLabel={
                    matchedRecipe
                      ? `Craft ${matchedRecipe.count} ${ITEMS[matchedRecipe.output].name}`
                      : 'No matching recipe yet'
                  }
                  onClick={handleCraft}
                />
              </div>

              <PixelButton
                variant={matchedRecipe ? 'grass' : 'stone'}
                size="sm"
                disabled={!matchedRecipe}
                onClick={handleCraft}
              >
                {matchedRecipe ? `Craft (+${matchedRecipe.xp} XP)` : 'Need Recipe'}
              </PixelButton>
            </div>
          </div>

          {/* Feedback banner */}
          <div
            aria-live="polite"
            className="mt-5 min-h-[2.5rem] pixel-panel-dark px-3 py-2 flex items-center justify-between gap-3 text-white"
          >
            <span className="font-vt text-xl text-lime-300">
              {recentCraft
                ? recentCraft
                : matchedRecipe
                  ? `Ready to craft ${matchedRecipe.count}× ${ITEMS[matchedRecipe.output].name}! Click Result or Craft.`
                  : `Selected material: ${ITEMS[selectedMaterial].name}. Click grid squares to place.`}
            </span>
          </div>

          {/* Material Palette */}
          <div className="mt-6">
            <p className="font-pixel text-[10px] text-zinc-800 mb-3">
              RAW MATERIALS (SELECT TO PLACE)
            </p>
            <div className="flex flex-wrap gap-2">
              {PALETTE_IDS.map((matId) => (
                <SlotCard
                  key={matId}
                  itemId={matId}
                  size="sm"
                  selected={selectedMaterial === matId}
                  ariaLabel={`Select ${ITEMS[matId].name}`}
                  onClick={() => {
                    onPlayClick();
                    setSelectedMaterial(matId);
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Collapsible Recipe Book */}
        {showBook ? (
          <aside
            className="lg:col-span-5 pixel-panel-dark p-5 text-white"
            aria-label="Crafting Recipe Book"
          >
            <div className="flex items-center justify-between border-b-2 border-zinc-700 pb-3 mb-4">
              <h3 className="font-pixel text-xs text-gold">
                RECIPE BOOK ({discoveredIds.length}/{RECIPES.length})
              </h3>
              <span className="font-vt text-lg text-zinc-300">
                1-Click Load
              </span>
            </div>

            <div className="space-y-2.5 max-h-[410px] overflow-y-auto pr-1">
              {RECIPES.map((recipe) => {
                const output = ITEMS[recipe.output];
                const discovered = discoveredIds.includes(recipe.id);
                return (
                  <div
                    key={recipe.id}
                    className="flex items-center justify-between gap-3 bg-[#1E1E1E] border-2 border-[#111] p-2.5"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="pixel-slot w-11 h-11 flex items-center justify-center shrink-0">
                        <PixelSprite id={recipe.output} className="w-7 h-7" />
                      </div>
                      <div className="min-w-0">
                        <p
                          className="font-pixel text-[10px] truncate"
                          style={{ color: output.rarityColor }}
                        >
                          {output.name}
                          {recipe.count > 1 ? ` ×${recipe.count}` : ''}
                        </p>
                        <p className="font-vt text-lg text-zinc-400 leading-none mt-1">
                          {discovered ? 'Unlocked' : 'Undiscovered'} • +{recipe.xp} XP
                        </p>
                      </div>
                    </div>

                    <PixelButton
                      variant={discovered ? 'grass' : 'stone'}
                      size="sm"
                      onClick={() => loadRecipePreset(recipe)}
                    >
                      Load
                    </PixelButton>
                  </div>
                );
              })}
            </div>
          </aside>
        ) : null}
      </div>
    </section>
  );
};
