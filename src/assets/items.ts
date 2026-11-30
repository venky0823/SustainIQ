export type ItemId =
  | 'timber'
  | 'rod'
  | 'cobble'
  | 'steel'
  | 'crystal'
  | 'sun_gold'
  | 'ruby_dust'
  | 'ember'
  | 'crystal_pickaxe'
  | 'azure_blade'
  | 'ember_torch'
  | 'ruby_compass'
  | 'solar_crown'
  | 'storage_crate'
  | 'prism_beacon'

export interface VoxelItem {
  id: ItemId
  name: string
  category: 'Material' | 'Tool' | 'Gear' | 'Utility' | 'Relic'
  rarity: 'Common' | 'Uncommon' | 'Rare' | 'Epic'
  lore: string
  xpReward: number
}

export const ITEMS: Record<ItemId, VoxelItem> = {
  timber: {
    id: 'timber',
    name: 'Timber Plank',
    category: 'Material',
    rarity: 'Common',
    lore: 'Warm milled oak planks for crates and frames.',
    xpReward: 5,
  },
  rod: {
    id: 'rod',
    name: 'Oak Rod',
    category: 'Material',
    rarity: 'Common',
    lore: 'Sturdy handle for tools, blades, and torches.',
    xpReward: 5,
  },
  cobble: {
    id: 'cobble',
    name: 'Cobble Block',
    category: 'Material',
    rarity: 'Common',
    lore: 'Quarried stone from deep hillside ridges.',
    xpReward: 5,
  },
  steel: {
    id: 'steel',
    name: 'Steel Ingot',
    category: 'Material',
    rarity: 'Uncommon',
    lore: 'Refined alloy forged in a high-heat kiln.',
    xpReward: 10,
  },
  crystal: {
    id: 'crystal',
    name: 'Azure Crystal',
    category: 'Material',
    rarity: 'Rare',
    lore: 'Luminous cyan gem humming with kinetic energy.',
    xpReward: 15,
  },
  sun_gold: {
    id: 'sun_gold',
    name: 'Sun Ingot',
    category: 'Material',
    rarity: 'Rare',
    lore: 'Radiant gilded bar prized by sky architects.',
    xpReward: 15,
  },
  ruby_dust: {
    id: 'ruby_dust',
    name: 'Ruby Dust',
    category: 'Material',
    rarity: 'Uncommon',
    lore: 'Conductive crimson powder for logic & beacons.',
    xpReward: 10,
  },
  ember: {
    id: 'ember',
    name: 'Ember Lump',
    category: 'Material',
    rarity: 'Common',
    lore: 'Slow-burning fuel chunk from volcanic seams.',
    xpReward: 5,
  },
  crystal_pickaxe: {
    id: 'crystal_pickaxe',
    name: 'Crystal Pickaxe',
    category: 'Tool',
    rarity: 'Rare',
    lore: 'Cleaves deepslate and ore veins with ease.',
    xpReward: 40,
  },
  azure_blade: {
    id: 'azure_blade',
    name: 'Azure Blade',
    category: 'Gear',
    rarity: 'Rare',
    lore: 'Sharp crystalline edge forged for night expeditions.',
    xpReward: 35,
  },
  ember_torch: {
    id: 'ember_torch',
    name: 'Ember Torch',
    category: 'Utility',
    rarity: 'Common',
    lore: 'Casts warm pixel light across dark caverns.',
    xpReward: 15,
  },
  ruby_compass: {
    id: 'ruby_compass',
    name: 'Ruby Compass',
    category: 'Utility',
    rarity: 'Uncommon',
    lore: 'Always points back to your world origin.',
    xpReward: 30,
  },
  solar_crown: {
    id: 'solar_crown',
    name: 'Solar Crown',
    category: 'Gear',
    rarity: 'Epic',
    lore: 'Ceremonial helm crowned with an azure gem.',
    xpReward: 50,
  },
  storage_crate: {
    id: 'storage_crate',
    name: 'Storage Crate',
    category: 'Utility',
    rarity: 'Common',
    lore: 'Reinforced wooden chest with 27 inventory slots.',
    xpReward: 20,
  },
  prism_beacon: {
    id: 'prism_beacon',
    name: 'Prism Beacon',
    category: 'Relic',
    rarity: 'Epic',
    lore: 'Projects a skyward beam powered by ruby dust.',
    xpReward: 75,
  },
}

export const MATERIAL_IDS: ItemId[] = [
  'timber',
  'rod',
  'cobble',
  'steel',
  'crystal',
  'sun_gold',
  'ruby_dust',
  'ember',
]

export interface CraftingRecipe {
  result: ItemId
  count: number
  pattern: (ItemId | null)[][] // trimmed bounding box rows
}

export const RECIPES: CraftingRecipe[] = [
  {
    result: 'crystal_pickaxe',
    count: 1,
    pattern: [
      ['crystal', 'crystal', 'crystal'],
      [null, 'rod', null],
      [null, 'rod', null],
    ],
  },
  {
    result: 'azure_blade',
    count: 1,
    pattern: [['crystal'], ['crystal'], ['rod']],
  },
  {
    result: 'ember_torch',
    count: 4,
    pattern: [['ember'], ['rod']],
  },
  {
    result: 'ruby_compass',
    count: 1,
    pattern: [
      [null, 'steel', null],
      ['steel', 'ruby_dust', 'steel'],
      [null, 'steel', null],
    ],
  },
  {
    result: 'solar_crown',
    count: 1,
    pattern: [
      ['sun_gold', 'crystal', 'sun_gold'],
      ['sun_gold', 'sun_gold', 'sun_gold'],
    ],
  },
  {
    result: 'storage_crate',
    count: 1,
    pattern: [
      ['timber', 'timber', 'timber'],
      ['timber', null, 'timber'],
      ['timber', 'timber', 'timber'],
    ],
  },
  {
    result: 'prism_beacon',
    count: 1,
    pattern: [
      ['crystal', 'crystal', 'crystal'],
      ['crystal', 'ruby_dust', 'crystal'],
      ['cobble', 'cobble', 'cobble'],
    ],
  },
]

function trimGrid(grid: (ItemId | null)[]): (ItemId | null)[][] {
  const rows: (ItemId | null)[][] = [
    grid.slice(0, 3),
    grid.slice(3, 6),
    grid.slice(6, 9),
  ]

  let minR = 3
  let maxR = -1
  let minC = 3
  let maxC = -1

  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      if (rows[r][c] !== null) {
        minR = Math.min(minR, r)
        maxR = Math.max(maxR, r)
        minC = Math.min(minC, c)
        maxC = Math.max(maxC, c)
      }
    }
  }

  if (maxR === -1) return []

  const trimmed: (ItemId | null)[][] = []
  for (let r = minR; r <= maxR; r++) {
    trimmed.push(rows[r].slice(minC, maxC + 1))
  }
  return trimmed
}

export function matchRecipe(grid: (ItemId | null)[]): CraftingRecipe | null {
  const trimmed = trimGrid(grid)
  if (trimmed.length === 0) return null

  for (const recipe of RECIPES) {
    if (trimmed.length !== recipe.pattern.length) continue
    if (trimmed[0].length !== recipe.pattern[0].length) continue

    let matches = true
    for (let r = 0; r < trimmed.length; r++) {
      for (let c = 0; c < trimmed[0].length; c++) {
        if (trimmed[r][c] !== recipe.pattern[r][c]) {
          matches = false
          break
        }
      }
      if (!matches) break
    }
    if (matches) return recipe
  }

  return null
}

/** Expand a trimmed recipe pattern into a 9-cell 3x3 array centered nicely */
export function expandRecipeToGrid(recipe: CraftingRecipe): (ItemId | null)[] {
  const grid: (ItemId | null)[] = Array(9).fill(null)
  const h = recipe.pattern.length
  const w = recipe.pattern[0].length
  const startR = h < 3 ? Math.floor((3 - h) / 2) : 0
  const startC = w < 3 ? Math.floor((3 - w) / 2) : 0

  for (let r = 0; r < h; r++) {
    for (let c = 0; c < w; c++) {
      grid[(startR + r) * 3 + (startC + c)] = recipe.pattern[r][c]
    }
  }
  return grid
}
