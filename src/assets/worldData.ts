import { SpriteId } from './pixelSprites';

export interface ItemDef {
  id: SpriteId;
  name: string;
  rarity: 'Common' | 'Uncommon' | 'Rare' | 'Mythic';
  rarityColor: string;
  description: string;
}

export const ITEMS: Record<SpriteId, ItemDef> = {
  oak_log: {
    id: 'oak_log',
    name: 'Timber Log',
    rarity: 'Common',
    rarityColor: '#E5E7EB',
    description: 'Freshly felled blocky timber. Place 1 in grid to saw into Planks.',
  },
  planks: {
    id: 'planks',
    name: 'Timber Planks',
    rarity: 'Common',
    rarityColor: '#E5E7EB',
    description: 'Smooth milled boards for crates, rods, and shelter.',
  },
  stick: {
    id: 'stick',
    name: 'Wooden Rod',
    rarity: 'Common',
    rarityColor: '#E5E7EB',
    description: 'Sturdy handle used for torches and mining tools.',
  },
  cobble: {
    id: 'cobble',
    name: 'Rough Stone',
    rarity: 'Common',
    rarityColor: '#E5E7EB',
    description: 'Chiseled gray rock mined from shallow caves.',
  },
  coal: {
    id: 'coal',
    name: 'Charcoal Chunk',
    rarity: 'Common',
    rarityColor: '#E5E7EB',
    description: 'Dense fuel chunk. Combine over a Rod to ignite a Torch.',
  },
  iron: {
    id: 'iron',
    name: 'Steel Bar',
    rarity: 'Uncommon',
    rarityColor: '#5DA130',
    description: 'Refined alloy bar forged for blades and navigation.',
  },
  gold: {
    id: 'gold',
    name: 'Sun Gold Bar',
    rarity: 'Rare',
    rarityColor: '#FCDB05',
    description: 'Gleaming precious metal for crowns and chrono dials.',
  },
  diamond: {
    id: 'diamond',
    name: 'Azure Crystal',
    rarity: 'Mythic',
    rarityColor: '#2DD4D4',
    description: 'Deep-cavern crystal prized for high-tier tools.',
  },
  redstone: {
    id: 'redstone',
    name: 'Ruby Dust',
    rarity: 'Rare',
    rarityColor: '#EF4444',
    description: 'Conductive crimson mineral powering lamps and dials.',
  },
  torch: {
    id: 'torch',
    name: 'Glow Torch',
    rarity: 'Common',
    rarityColor: '#FCDB05',
    description: 'Lights dark caverns and keeps night creatures away.',
  },
  pickaxe_stone: {
    id: 'pickaxe_stone',
    name: 'Stone Pick',
    rarity: 'Uncommon',
    rarityColor: '#E5E7EB',
    description: 'Reliable excavation tool for deeper ore veins.',
  },
  pickaxe_diamond: {
    id: 'pickaxe_diamond',
    name: 'Crystal Pick',
    rarity: 'Mythic',
    rarityColor: '#2DD4D4',
    description: 'Cuts through obsidian and deepslate with ease.',
  },
  sword_iron: {
    id: 'sword_iron',
    name: 'Steel Blade',
    rarity: 'Uncommon',
    rarityColor: '#5DA130',
    description: 'Balanced defender sword for midnight expeditions.',
  },
  compass: {
    id: 'compass',
    name: 'Wayfinder',
    rarity: 'Rare',
    rarityColor: '#2DD4D4',
    description: 'Magnetic needle pointing straight toward world spawn.',
  },
  lamp: {
    id: 'lamp',
    name: 'Ruby Lamp',
    rarity: 'Rare',
    rarityColor: '#EF4444',
    description: 'Warm signal lantern energized by Ruby Dust.',
  },
  crown: {
    id: 'crown',
    name: 'Sun Crown',
    rarity: 'Mythic',
    rarityColor: '#FCDB05',
    description: 'Regal golden circlet inlaid with an Azure Crystal.',
  },
  chest: {
    id: 'chest',
    name: 'Supply Crate',
    rarity: 'Common',
    rarityColor: '#E5E7EB',
    description: 'Spacious storage chest built from 8 Timber Planks.',
  },
  clock: {
    id: 'clock',
    name: 'Chrono Dial',
    rarity: 'Rare',
    rarityColor: '#FCDB05',
    description: 'Tracks solar and lunar cycles underground.',
  },
};

export const PALETTE_IDS: SpriteId[] = [
  'oak_log',
  'planks',
  'stick',
  'cobble',
  'coal',
  'iron',
  'gold',
  'diamond',
  'redstone',
];

export interface RecipeDef {
  id: string;
  output: SpriteId;
  count: number;
  xp: number;
  pattern: (SpriteId | null)[][];
}

export const RECIPES: RecipeDef[] = [
  {
    id: 'planks_from_log',
    output: 'planks',
    count: 4,
    xp: 15,
    pattern: [['oak_log']],
  },
  {
    id: 'sticks_from_planks',
    output: 'stick',
    count: 4,
    xp: 15,
    pattern: [['planks'], ['planks']],
  },
  {
    id: 'torch_recipe',
    output: 'torch',
    count: 4,
    xp: 20,
    pattern: [['coal'], ['stick']],
  },
  {
    id: 'chest_recipe',
    output: 'chest',
    count: 1,
    xp: 35,
    pattern: [
      ['planks', 'planks', 'planks'],
      ['planks', null, 'planks'],
      ['planks', 'planks', 'planks'],
    ],
  },
  {
    id: 'stone_pick_recipe',
    output: 'pickaxe_stone',
    count: 1,
    xp: 30,
    pattern: [
      ['cobble', 'cobble', 'cobble'],
      [null, 'stick', null],
      [null, 'stick', null],
    ],
  },
  {
    id: 'diamond_pick_recipe',
    output: 'pickaxe_diamond',
    count: 1,
    xp: 60,
    pattern: [
      ['diamond', 'diamond', 'diamond'],
      [null, 'stick', null],
      [null, 'stick', null],
    ],
  },
  {
    id: 'steel_blade_recipe',
    output: 'sword_iron',
    count: 1,
    xp: 35,
    pattern: [['iron'], ['iron'], ['stick']],
  },
  {
    id: 'wayfinder_recipe',
    output: 'compass',
    count: 1,
    xp: 45,
    pattern: [
      [null, 'iron', null],
      ['iron', 'redstone', 'iron'],
      [null, 'iron', null],
    ],
  },
  {
    id: 'ruby_lamp_recipe',
    output: 'lamp',
    count: 1,
    xp: 45,
    pattern: [
      [null, 'redstone', null],
      ['redstone', 'planks', 'redstone'],
      [null, 'redstone', null],
    ],
  },
  {
    id: 'chrono_dial_recipe',
    output: 'clock',
    count: 1,
    xp: 50,
    pattern: [
      [null, 'gold', null],
      ['gold', 'redstone', 'gold'],
      [null, 'gold', null],
    ],
  },
  {
    id: 'sun_crown_recipe',
    output: 'crown',
    count: 1,
    xp: 75,
    pattern: [
      ['gold', 'diamond', 'gold'],
      ['gold', 'gold', 'gold'],
    ],
  },
];

/**
 * Matches a 3x3 crafting grid against normalized recipe bounding boxes,
 * so smaller recipes (1x1, 1x2, 1x3, 2x3) work in any valid grid position.
 */
export function matchRecipe(grid: (SpriteId | null)[]): RecipeDef | null {
  let minR = 3;
  let maxR = -1;
  let minC = 3;
  let maxC = -1;

  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      if (grid[r * 3 + c] !== null) {
        if (r < minR) minR = r;
        if (r > maxR) maxR = r;
        if (c < minC) minC = c;
        if (c > maxC) maxC = c;
      }
    }
  }

  if (maxR === -1) return null;

  const height = maxR - minR + 1;
  const width = maxC - minC + 1;

  for (const recipe of RECIPES) {
    const rHeight = recipe.pattern.length;
    const rWidth = recipe.pattern[0].length;
    if (rHeight !== height || rWidth !== width) continue;

    let matches = true;
    for (let r = 0; r < height; r++) {
      for (let c = 0; c < width; c++) {
        if (grid[(minR + r) * 3 + (minC + c)] !== recipe.pattern[r][c]) {
          matches = false;
          break;
        }
      }
      if (!matches) break;
    }

    if (matches) return recipe;
  }

  return null;
}

export interface BiomeDef {
  id: string;
  name: string;
  color: string;
  climate: string;
  feature: string;
}

export const BIOMES: BiomeDef[] = [
  {
    id: 'meadow',
    name: 'Emerald Meadows',
    color: '#5DA130',
    climate: 'Temperate',
    feature: 'Oak Groves & Village Outpost',
  },
  {
    id: 'peaks',
    name: 'Frostspire Peaks',
    color: '#A5F3FC',
    climate: 'Alpine',
    feature: 'Crystal Cavern & Ice Ridge',
  },
  {
    id: 'dunes',
    name: 'Amber Dunes',
    color: '#FCDB05',
    climate: 'Arid',
    feature: 'Buried Sandstone Vault',
  },
  {
    id: 'archipelago',
    name: 'Azure Archipelago',
    color: '#2DD4D4',
    climate: 'Oceanic',
    feature: 'Sunken Coral Spire',
  },
  {
    id: 'basalt',
    name: 'Deepslate Rift',
    color: '#52525B',
    climate: 'Volcanic',
    feature: 'Ruby Vein & Lava Cascade',
  },
  {
    id: 'grove',
    name: 'Blossom Highlands',
    color: '#F472B6',
    climate: 'Mild',
    feature: 'Terraced Timber Sanctuary',
  },
];

export interface GeneratedWorld {
  seedText: string;
  numericSeed: number;
  worldName: string;
  spawn: { x: number; y: number; z: number };
  primaryBiome: BiomeDef;
  biomeShares: { biome: BiomeDef; pct: number }[];
  landmarks: string[];
  tiles: string[];
  oreRichness: number;
}

function hashSeed(input: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function createPrng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const WORLD_PREFIXES = [
  'Cobalt',
  'Emerald',
  'Ironwood',
  'Starlight',
  'Obsidian',
  'Suncrest',
  'Timber',
  'Glacier',
];

const WORLD_SUFFIXES = [
  'Basin',
  'Reach',
  'Frontier',
  'Hollow',
  'Citadel',
  'Valley',
  'Archipelago',
  'Horizon',
];

const LANDMARK_POOL = [
  'Ancient Timber Watchtower',
  'Exposed Azure Crystal Geode',
  'Mossy Cobble Ravine Bridge',
  'Redstone Observatory Ruins',
  'Twin Waterfall Canyon',
  'Deepslate Quarry Shaft',
  'Sunlit Meadow Settlement',
  'Frozen Spire Overlook',
];

export function generateWorldFromSeed(rawSeed: string): GeneratedWorld {
  const cleanSeed = rawSeed.trim() || 'VOXEL-404';
  const numericSeed = hashSeed(cleanSeed);
  const rand = createPrng(numericSeed);

  const prefix = WORLD_PREFIXES[Math.floor(rand() * WORLD_PREFIXES.length)];
  const suffix = WORLD_SUFFIXES[Math.floor(rand() * WORLD_SUFFIXES.length)];

  const spawn = {
    x: Math.floor((rand() - 0.5) * 400),
    y: Math.floor(64 + rand() * 36),
    z: Math.floor((rand() - 0.5) * 400),
  };

  // Pick 3 biomes and normalize shares to 100%
  const shuffledBiomes = [...BIOMES].sort(() => rand() - 0.5);
  const chosen = shuffledBiomes.slice(0, 3);
  const w1 = 40 + Math.floor(rand() * 30);
  const w2 = 15 + Math.floor(rand() * 25);
  const w3 = 100 - w1 - w2;

  const biomeShares = [
    { biome: chosen[0], pct: w1 },
    { biome: chosen[1], pct: w2 },
    { biome: chosen[2], pct: w3 },
  ];

  // Generate 64 deterministic 8x8 pixel terrain map colors
  const tiles: string[] = [];
  for (let i = 0; i < 64; i++) {
    const roll = rand() * 100;
    if (roll < w1) {
      tiles.push(chosen[0].color);
    } else if (roll < w1 + w2) {
      tiles.push(chosen[1].color);
    } else {
      tiles.push(chosen[2].color);
    }
  }

  const landmarks = [...LANDMARK_POOL]
    .sort(() => rand() - 0.5)
    .slice(0, 3);

  const oreRichness = Math.floor(45 + rand() * 55);

  return {
    seedText: cleanSeed,
    numericSeed,
    worldName: `${prefix} ${suffix}`,
    spawn,
    primaryBiome: chosen[0],
    biomeShares,
    landmarks,
    tiles,
    oreRichness,
  };
}
