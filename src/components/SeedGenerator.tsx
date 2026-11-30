import { useState, useMemo } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { PixelButton } from './PixelButton'

interface SeedGeneratorProps {
  onClickSound: () => void
  onGenerateXp: (xp: number) => void
}

interface SavedWorld {
  seed: string
  biome: string
  savedAt: string
}

const BIOMES = [
  { name: 'Emerald Meadow', color: '#5DA130', accent: '#86efac' },
  { name: 'Azure Peaks', color: '#2DD4D4', accent: '#cffafe' },
  { name: 'Sunlit Savanna', color: '#FCDB05', accent: '#8B5A2B' },
  { name: 'Crimson Basalt', color: '#B91C1C', accent: '#3C3C3C' },
  { name: 'Granite Highlands', color: '#7F7F7F', accent: '#d4d4d8' },
]

const STRUCTURES = [
  'Crystal Cavern',
  'Sky Citadel',
  'Timber Outpost',
  'Ruby Shrine',
  'Sunken Vault',
  'Obsidian Spire',
]

function hashString(input: string): number {
  let h = 2166136261
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

function generateTerrainTiles(seedStr: string) {
  const baseHash = hashString(seedStr || '0')
  const tiles: string[] = []
  // 16x10 pixel terrain preview
  for (let y = 0; y < 10; y++) {
    for (let x = 0; x < 16; x++) {
      const n = hashString(`${baseHash}:${x}:${y}`) % 100
      if (y < 2) {
        tiles.push(n < 15 ? '#2DD4D4' : '#7F7F7F') // snow/peak/sky-ridge
      } else if (n < 18) {
        tiles.push('#2DD4D4') // water/crystal lake
      } else if (n < 58) {
        tiles.push('#5DA130') // grass
      } else if (n < 78) {
        tiles.push('#8B5A2B') // dirt/forest
      } else if (n < 94) {
        tiles.push('#7F7F7F') // stone
      } else {
        tiles.push('#FCDB05') // gold/structure marker
      }
    }
  }
  return tiles
}

function randomSeedString(): string {
  const part1 = Math.floor(100000000 + Math.random() * 900000000)
  const part2 = Math.floor(100000000 + Math.random() * 900000000)
  return `${part1}${part2}`
}

export default function SeedGenerator({ onClickSound, onGenerateXp }: SeedGeneratorProps) {
  const [seedInput, setSeedInput] = useState<string>('4829104739201')
  const [copied, setCopied] = useState(false)
  const [savedWorlds, setSavedWorlds] = useLocalStorage<SavedWorld[]>('blockforge:saved-seeds', [
    { seed: '4829104739201', biome: 'Azure Peaks', savedAt: 'Starter World' },
  ])

  const worldData = useMemo(() => {
    const clean = seedInput.trim() || '0'
    const h = hashString(clean)
    const biome = BIOMES[h % BIOMES.length]
    const structure = STRUCTURES[(h >>> 4) % STRUCTURES.length]
    const spawnX = ((h >>> 8) % 400) - 200
    const spawnZ = ((h >>> 16) % 400) - 200
    const elevation = 64 + ((h >>> 20) % 72)
    const tiles = generateTerrainTiles(clean)
    return { clean, biome, structure, spawnX, spawnZ, elevation, tiles }
  }, [seedInput])

  const handleRollSeed = () => {
    onClickSound()
    setSeedInput(randomSeedString())
    onGenerateXp(10)
  }

  const handleCopy = async () => {
    onClickSound()
    try {
      await navigator.clipboard.writeText(worldData.clean)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Fallback ignored if clipboard unavailable
    }
  }

  const handleSave = () => {
    onClickSound()
    if (savedWorlds.some((w) => w.seed === worldData.clean)) return
    setSavedWorlds((prev) => [
      {
        seed: worldData.clean,
        biome: worldData.biome.name,
        savedAt: new Date().toLocaleDateString(),
      },
      ...prev.slice(0, 5),
    ])
    onGenerateXp(15)
  }

  const handleRemoveSaved = (seedToRemove: string) => {
    onClickSound()
    setSavedWorlds((prev) => prev.filter((w) => w.seed !== seedToRemove))
  }

  return (
    <section
      id="seeds"
      aria-labelledby="seeds-heading"
      className="inv-panel p-5 sm:p-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5 border-b-4 border-[#8b8b8b] pb-3">
        <div>
          <h2 id="seeds-heading" className="font-pixel text-base sm:text-lg text-[#181818]">
            WORLD SEED GENERATOR
          </h2>
          <p className="font-vt text-xl text-[#3C3C3C]">
            Enter any text or number to deterministically preview terrain, biome, and spawn coords.
          </p>
        </div>
        <PixelButton variant="diamond" onClick={handleRollSeed}>
          🎲 ROLL NEW SEED
        </PixelButton>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Controls & Biome Readout */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row gap-2">
            <label htmlFor="seed-input" className="sr-only">
              World Seed Input
            </label>
            <input
              id="seed-input"
              type="text"
              value={seedInput}
              onChange={(e) => setSeedInput(e.target.value)}
              placeholder="Enter seed or world name..."
              maxLength={40}
              className="flex-1 bg-[#181818] text-[#2DD4D4] font-pixel text-xs sm:text-sm px-4 py-3 border-4 border-[#3C3C3C] focus:border-[#FCDB05] outline-none"
            />
            <PixelButton variant="stone" onClick={handleCopy}>
              {copied ? 'COPIED!' : 'COPY'}
            </PixelButton>
            <PixelButton variant="gold" onClick={handleSave}>
              SAVE
            </PixelButton>
          </div>

          {/* World Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="inv-panel-dark p-3">
              <p className="font-pixel text-[9px] text-zinc-400">PRIMARY BIOME</p>
              <p className="font-vt text-xl text-[#5DA130] leading-tight mt-1">
                {worldData.biome.name}
              </p>
            </div>
            <div className="inv-panel-dark p-3">
              <p className="font-pixel text-[9px] text-zinc-400">NEAREST RELIC</p>
              <p className="font-vt text-xl text-[#FCDB05] leading-tight mt-1">
                {worldData.structure}
              </p>
            </div>
            <div className="inv-panel-dark p-3">
              <p className="font-pixel text-[9px] text-zinc-400">SPAWN COORDS</p>
              <p className="font-vt text-xl text-[#2DD4D4] leading-tight mt-1">
                X:{worldData.spawnX} Z:{worldData.spawnZ}
              </p>
            </div>
            <div className="inv-panel-dark p-3">
              <p className="font-pixel text-[9px] text-zinc-400">PEAK HEIGHT</p>
              <p className="font-vt text-xl text-white leading-tight mt-1">
                Y = {worldData.elevation}
              </p>
            </div>
          </div>

          {/* Saved Seeds */}
          <div className="inv-panel-dark p-4">
            <h3 className="font-pixel text-xs text-[#FCDB05] mb-2">SAVED SEEDS (LOCALSTORAGE)</h3>
            {savedWorlds.length === 0 ? (
              <p className="font-vt text-lg text-zinc-400">No saved seeds yet.</p>
            ) : (
              <ul className="space-y-2">
                {savedWorlds.map((w) => (
                  <li
                    key={w.seed}
                    className="flex items-center justify-between gap-2 bg-[#262626] border-2 border-[#141414] px-3 py-2"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        onClickSound()
                        setSeedInput(w.seed)
                      }}
                      className="text-left cursor-pointer flex-1 min-w-0"
                    >
                      <span className="font-pixel text-[10px] text-[#2DD4D4] block truncate">
                        {w.seed}
                      </span>
                      <span className="font-vt text-base text-zinc-300">
                        {w.biome} • {w.savedAt}
                      </span>
                    </button>
                    <button
                      type="button"
                      aria-label={`Delete saved seed ${w.seed}`}
                      onClick={() => handleRemoveSaved(w.seed)}
                      className="font-pixel text-[10px] text-[#ef4444] hover:text-white px-2 py-1 cursor-pointer"
                    >
                      ✕
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Pixel-Art Terrain Chunk Map Preview */}
        <div className="lg:col-span-5 inv-panel-dark p-4 flex flex-col items-center">
          <div className="w-full flex items-center justify-between mb-3">
            <span className="font-pixel text-[10px] text-zinc-200">CHUNK MAP PREVIEW</span>
            <span className="font-vt text-base text-[#2DD4D4]">16x10 SECTORS</span>
          </div>
          <div
            className="grid grid-cols-16 w-full aspect-[16/10] border-4 border-[#141414] bg-[#141414]"
            role="img"
            aria-label={`Pixel terrain preview for seed ${worldData.clean} showing ${worldData.biome.name}`}
          >
            {worldData.tiles.map((color, idx) => (
              <div
                key={idx}
                style={{ backgroundColor: color }}
                className="border border-black/10"
              />
            ))}
          </div>
          <div className="flex flex-wrap gap-3 mt-3 font-vt text-base text-zinc-300">
            <span className="inline-flex items-center gap-1">
              <span className="w-3 h-3 bg-[#5DA130] inline-block border border-black" /> Meadow
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-3 h-3 bg-[#2DD4D4] inline-block border border-black" /> Crystal Water
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-3 h-3 bg-[#7F7F7F] inline-block border border-black" /> Stone
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-3 h-3 bg-[#FCDB05] inline-block border border-black" /> Relic
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
