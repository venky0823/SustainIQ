import { useState, useMemo } from 'react'
import {
  ITEMS,
  MATERIAL_IDS,
  RECIPES,
  matchRecipe,
  expandRecipeToGrid,
  type ItemId,
} from '../assets/items'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { PixelButton } from './PixelButton'
import { SlotCard } from './SlotCard'
import { Tooltip } from './Tooltip'
import { VoxelIcon } from './VoxelIcon'

interface CraftingGridProps {
  onCraftSuccess: (xpGained: number) => void
  onPlaceSound: () => void
  onClickSound: () => void
}

export default function CraftingGrid({
  onCraftSuccess,
  onPlaceSound,
  onClickSound,
}: CraftingGridProps) {
  const [selectedMaterial, setSelectedMaterial] = useState<ItemId>('crystal')
  const [grid, setGrid] = useState<(ItemId | null)[]>(() => Array(9).fill(null))
  const [craftedBag, setCraftedBag] = useLocalStorage<Partial<Record<ItemId, number>>>(
    'blockforge:crafted-bag',
    {},
  )
  const [lastCrafted, setLastCrafted] = useState<string | null>(null)

  const matchedRecipe = useMemo(() => matchRecipe(grid), [grid])
  const outputItem = matchedRecipe ? ITEMS[matchedRecipe.result] : null

  const handleCellClick = (index: number) => {
    onPlaceSound()
    setGrid((prev) => {
      const next = [...prev]
      next[index] = next[index] === selectedMaterial ? null : selectedMaterial
      return next
    })
  }

  const handleCellClear = (e: React.MouseEvent, index: number) => {
    e.preventDefault()
    if (grid[index] !== null) {
      onPlaceSound()
      setGrid((prev) => {
        const next = [...prev]
        next[index] = null
        return next
      })
    }
  }

  const handleCraft = () => {
    if (!matchedRecipe || !outputItem) return
    setCraftedBag((prev) => ({
      ...prev,
      [matchedRecipe.result]: (prev[matchedRecipe.result] || 0) + matchedRecipe.count,
    }))
    setLastCrafted(`${matchedRecipe.count}x ${outputItem.name} (+${outputItem.xpReward} XP)`)
    onCraftSuccess(outputItem.xpReward)
    setGrid(Array(9).fill(null))
  }

  const handleClearGrid = () => {
    onClickSound()
    setGrid(Array(9).fill(null))
  }

  const handleLoadRecipe = (recipeIndex: number) => {
    onPlaceSound()
    setGrid(expandRecipeToGrid(RECIPES[recipeIndex]))
  }

  const bagEntries = Object.entries(craftedBag).filter(([, count]) => (count ?? 0) > 0) as [
    ItemId,
    number,
  ][]

  return (
    <section
      id="crafting"
      aria-labelledby="crafting-heading"
      className="inv-panel p-5 sm:p-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5 border-b-4 border-[#8b8b8b] pb-3">
        <div>
          <h2 id="crafting-heading" className="font-pixel text-base sm:text-lg text-[#181818]">
            3x3 CRAFTING BENCH
          </h2>
          <p className="font-vt text-xl text-[#3C3C3C]">
            Pick a material below, click slots to place (right-click to clear), or load a recipe.
          </p>
        </div>
        <PixelButton variant="redstone" onClick={handleClearGrid}>
          CLEAR GRID
        </PixelButton>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Material Palette + 3x3 Matrix + Output */}
        <div className="lg:col-span-7 flex flex-col gap-5">
          {/* Material Palette */}
          <div>
            <p className="font-pixel text-[10px] text-[#3C3C3C] mb-2 uppercase">
              1. Select Material ({ITEMS[selectedMaterial].name})
            </p>
            <div className="flex flex-wrap gap-2">
              {MATERIAL_IDS.map((matId) => {
                const item = ITEMS[matId]
                return (
                  <Tooltip
                    key={matId}
                    title={item.name}
                    subtitle={item.lore}
                    rarity={item.rarity}
                  >
                    <SlotCard
                      label={`Select ${item.name}`}
                      selected={selectedMaterial === matId}
                      onClick={() => {
                        onClickSound()
                        setSelectedMaterial(matId)
                      }}
                    >
                      <VoxelIcon id={matId} size={34} />
                    </SlotCard>
                  </Tooltip>
                )
              })}
            </div>
          </div>

          {/* Crafting Matrix & Output */}
          <div className="flex flex-col sm:flex-row items-center gap-5 bg-[#b0b0b0] border-4 border-[#181818] p-4 shadow-[inset_3px_3px_0_#7f7f7f]">
            <div>
              <p className="font-pixel text-[10px] text-[#181818] mb-2">2. CRAFTING MATRIX</p>
              <div className="grid grid-cols-3 gap-1.5" role="grid" aria-label="3 by 3 crafting grid">
                {grid.map((cellItem, idx) => {
                  const item = cellItem ? ITEMS[cellItem] : null
                  return (
                    <SlotCard
                      key={idx}
                      label={
                        item
                          ? `Slot ${idx + 1}: ${item.name}. Click to toggle, right-click to clear.`
                          : `Empty crafting slot ${idx + 1}. Click to place ${ITEMS[selectedMaterial].name}.`
                      }
                      onClick={() => handleCellClick(idx)}
                      onContextMenu={(e) => handleCellClear(e, idx)}
                    >
                      {cellItem && <VoxelIcon id={cellItem} size={36} />}
                    </SlotCard>
                  )
                })}
              </div>
            </div>

            {/* Arrow */}
            <div className="font-pixel text-2xl text-[#3C3C3C] select-none" aria-hidden="true">
              <span className="hidden sm:inline">➔</span>
              <span className="sm:hidden">⬇</span>
            </div>

            {/* Output Slot */}
            <div className="flex flex-col items-center gap-2">
              <p className="font-pixel text-[10px] text-[#181818]">3. OUTPUT</p>
              {outputItem && matchedRecipe ? (
                <Tooltip
                  title={`${matchedRecipe.count}x ${outputItem.name}`}
                  subtitle={`${outputItem.lore} (+${outputItem.xpReward} XP)`}
                  rarity={outputItem.rarity}
                >
                  <SlotCard
                    label={`Craft ${matchedRecipe.count} ${outputItem.name}`}
                    count={matchedRecipe.count}
                    selected
                    sizeClass="w-20 h-20"
                    onClick={handleCraft}
                  >
                    <VoxelIcon
                      id={matchedRecipe.result}
                      size={44}
                      className="animate-pulse-item"
                    />
                  </SlotCard>
                </Tooltip>
              ) : (
                <SlotCard label="Empty output slot" sizeClass="w-20 h-20" />
              )}

              <PixelButton
                variant={outputItem ? 'grass' : 'stone'}
                disabled={!outputItem}
                onClick={handleCraft}
                className="w-full"
              >
                {outputItem ? 'CRAFT!' : 'NO MATCH'}
              </PixelButton>
            </div>
          </div>

          {lastCrafted && (
            <div
              role="status"
              className="bg-[#181818] text-[#80ff20] border-4 border-[#5DA130] px-4 py-2 font-pixel text-[10px] sm:text-xs"
            >
              ★ CRAFTED: {lastCrafted}
            </div>
          )}
        </div>

        {/* Right: Recipe Book & Crafted Bag */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          <div className="inv-panel-dark p-4">
            <h3 className="font-pixel text-xs text-[#FCDB05] mb-3">RECIPE BOOK (CLICK TO FILL)</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2 max-h-64 overflow-y-auto pr-1">
              {RECIPES.map((recipe, idx) => {
                const resItem = ITEMS[recipe.result]
                return (
                  <button
                    key={recipe.result}
                    type="button"
                    onClick={() => handleLoadRecipe(idx)}
                    className="flex items-center gap-3 p-2 bg-[#2b2b2b] hover:bg-[#4a4a4a] border-2 border-[#141414] text-left cursor-pointer transition-colors"
                  >
                    <div className="inv-slot w-10 h-10 flex items-center justify-center shrink-0">
                      <VoxelIcon id={recipe.result} size={28} />
                    </div>
                    <div className="min-w-0">
                      <p className="font-pixel text-[10px] text-white truncate">
                        {recipe.count > 1 ? `${recipe.count}x ` : ''}
                        {resItem.name}
                      </p>
                      <p className="font-vt text-base text-zinc-300 leading-tight truncate">
                        +{resItem.xpReward} XP • {resItem.rarity}
                      </p>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="inv-panel-dark p-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-pixel text-xs text-[#2DD4D4]">CRAFTED STASH</h3>
              {bagEntries.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    onClickSound()
                    setCraftedBag({})
                  }}
                  className="font-vt text-base text-zinc-400 hover:text-white underline cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
            {bagEntries.length === 0 ? (
              <p className="font-vt text-lg text-zinc-400">
                Craft an item to store it in your local inventory.
              </p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {bagEntries.map(([id, count]) => (
                  <Tooltip
                    key={id}
                    title={ITEMS[id].name}
                    subtitle={ITEMS[id].lore}
                    rarity={ITEMS[id].rarity}
                  >
                    <SlotCard
                      label={`${count} ${ITEMS[id].name} in stash`}
                      count={count}
                      sizeClass="w-12 h-12"
                    >
                      <VoxelIcon id={id} size={28} />
                    </SlotCard>
                  </Tooltip>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
