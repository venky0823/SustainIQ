import type {
  ItineraryItem,
  ShowcaseImage,
  SiteSettings,
  TimerState,
} from '../types/craftsite'

export const DEFAULT_DURATION_MS = 24 * 60 * 60 * 1000

export const DEFAULT_TIMER_STATE: TimerState = {
  status: 'idle',
  endTimestamp: null,
  totalDurationMs: DEFAULT_DURATION_MS,
  remainingMsWhenPaused: DEFAULT_DURATION_MS,
  updatedAt: Date.now(),
}

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  title: 'CRAFTSITE',
  subtitle: 'LIVE EVENT HUB • REAL-TIME SYNC',
  transitionMode: 'block-dissolve',
  autoPlayMs: 5000,
}

/**
 * High-detail 16-bit voxel landscape SVGs used as built-in demo slides
 * when Firestore has no uploaded images yet.
 */
function buildCitadelSceneSvg(): string {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 360' shape-rendering='crispEdges'>
    <defs>
      <linearGradient id='sky1' x1='0' y1='0' x2='0' y2='1'>
        <stop offset='0%' stop-color='#2563eb'/>
        <stop offset='55%' stop-color='#60a5fa'/>
        <stop offset='100%' stop-color='#bae6fd'/>
      </linearGradient>
      <linearGradient id='beam1' x1='0' y1='0' x2='0' y2='1'>
        <stop offset='0%' stop-color='#a5f3fc' stop-opacity='0.15'/>
        <stop offset='100%' stop-color='#22d3ee' stop-opacity='0.85'/>
      </linearGradient>
    </defs>

    <!-- Atmospheric Sky -->
    <rect width='640' height='360' fill='url(#sky1)'/>

    <!-- Radiant Pixel Sun -->
    <rect x='500' y='24' width='64' height='64' fill='#fef08a' opacity='0.28'/>
    <rect x='512' y='36' width='40' height='40' fill='#fde047'/>
    <rect x='518' y='42' width='28' height='28' fill='#fef9c3'/>

    <!-- Volumetric Stepped Pixel Clouds -->
    <g>
      <rect x='48' y='44' width='112' height='20' fill='#cbd5e1'/>
      <rect x='48' y='36' width='112' height='20' fill='#f8fafc'/>
      <rect x='72' y='20' width='64' height='20' fill='#ffffff'/>
      <rect x='248' y='68' width='88' height='14' fill='#cbd5e1'/>
      <rect x='248' y='60' width='88' height='16' fill='#f8fafc'/>
      <rect x='268' y='48' width='44' height='16' fill='#ffffff'/>
    </g>

    <!-- Distant Voxel Mountain Range -->
    <polygon points='0,250 0,180 48,144 96,176 152,124 220,176 280,152 340,192 420,136 492,184 568,140 640,188 640,250' fill='#64748b'/>
    <polygon points='152,124 128,144 176,144' fill='#f1f5f9'/>
    <polygon points='420,136 398,154 442,154' fill='#f1f5f9'/>
    <polygon points='568,140 548,156 588,156' fill='#e2e8f0'/>

    <!-- Midground Forested Hills -->
    <rect x='0' y='224' width='640' height='48' fill='#3f6212'/>
    <rect x='0' y='216' width='140' height='16' fill='#4d7c0f'/>
    <rect x='480' y='212' width='160' height='20' fill='#4d7c0f'/>

    <!-- Beacon Sky Beam -->
    <rect x='308' y='0' width='24' height='170' fill='url(#beam1)'/>
    <rect x='314' y='0' width='12' height='170' fill='#ecfeff' opacity='0.65'/>

    <!-- Grand Stone Citadel -->
    <!-- Left Tower -->
    <rect x='176' y='128' width='64' height='144' fill='#64748b'/>
    <rect x='176' y='128' width='12' height='144' fill='#94a3b8'/>
    <rect x='228' y='128' width='12' height='144' fill='#475569'/>
    <rect x='172' y='112' width='72' height='16' fill='#475569'/>
    <rect x='172' y='100' width='16' height='12' fill='#64748b'/>
    <rect x='200' y='100' width='16' height='12' fill='#64748b'/>
    <rect x='228' y='100' width='16' height='12' fill='#64748b'/>
    <!-- Right Tower -->
    <rect x='400' y='128' width='64' height='144' fill='#64748b'/>
    <rect x='400' y='128' width='12' height='144' fill='#94a3b8'/>
    <rect x='452' y='128' width='12' height='144' fill='#475569'/>
    <rect x='396' y='112' width='72' height='16' fill='#475569'/>
    <rect x='396' y='100' width='16' height='12' fill='#64748b'/>
    <rect x='424' y='100' width='16' height='12' fill='#64748b'/>
    <rect x='452' y='100' width='16' height='12' fill='#64748b'/>

    <!-- Center Keep & Battlements -->
    <rect x='240' y='152' width='160' height='120' fill='#78716c'/>
    <rect x='240' y='152' width='160' height='10' fill='#a8a29e'/>
    <rect x='248' y='138' width='20' height='14' fill='#78716c'/>
    <rect x='284' y='138' width='20' height='14' fill='#78716c'/>
    <rect x='336' y='138' width='20' height='14' fill='#78716c'/>
    <rect x='372' y='138' width='20' height='14' fill='#78716c'/>

    <!-- Mossy Stone Bricks & Glowing Windows -->
    <rect x='196' y='156' width='24' height='36' fill='#1e293b'/>
    <rect x='200' y='160' width='16' height='28' fill='#fbbf24'/>
    <rect x='420' y='156' width='24' height='36' fill='#1e293b'/>
    <rect x='424' y='160' width='16' height='28' fill='#fbbf24'/>
    <rect x='264' y='180' width='28' height='32' fill='#22d3ee'/>
    <rect x='348' y='180' width='28' height='32' fill='#22d3ee'/>
    <rect x='304' y='156' width='32' height='20' fill='#2dd4d4'/>

    <!-- Oak Arch Gatehouse -->
    <rect x='292' y='212' width='56' height='60' fill='#292524'/>
    <rect x='300' y='220' width='40' height='52' fill='#78350f'/>
    <rect x='318' y='220' width='4' height='52' fill='#451a03'/>

    <!-- Warm Wall Torches -->
    <rect x='254' y='214' width='6' height='16' fill='#78350f'/>
    <rect x='253' y='206' width='8' height='8' fill='#f97316'/>
    <rect x='255' y='204' width='4' height='6' fill='#fef08a'/>
    <rect x='380' y='214' width='6' height='16' fill='#78350f'/>
    <rect x='379' y='206' width='8' height='8' fill='#f97316'/>
    <rect x='381' y='204' width='4' height='6' fill='#fef08a'/>

    <!-- Multi-Shaded Voxel Oak Trees -->
    <g>
      <rect x='84' y='196' width='22' height='76' fill='#78350f'/>
      <rect x='90' y='196' width='8' height='76' fill='#92400e'/>
      <rect x='44' y='140' width='102' height='62' fill='#15803d'/>
      <rect x='56' y='124' width='78' height='52' fill='#22c55e'/>
      <rect x='68' y='132' width='26' height='18' fill='#4ade80'/>
    </g>
    <g>
      <rect x='528' y='204' width='20' height='68' fill='#78350f'/>
      <rect x='492' y='150' width='92' height='58' fill='#166534'/>
      <rect x='504' y='134' width='68' height='46' fill='#16a34a'/>
      <rect x='516' y='142' width='24' height='16' fill='#4ade80'/>
    </g>

    <!-- Shimmering River + Grass & Cobble Foreground -->
    <rect x='0' y='272' width='640' height='16' fill='#5da130'/>
    <rect x='0' y='284' width='640' height='8' fill='#3f7a1c'/>
    <rect x='0' y='292' width='640' height='68' fill='#7c4d25'/>
    <rect x='272' y='272' width='96' height='88' fill='#0284c7'/>
    <rect x='284' y='282' width='24' height='4' fill='#7dd3fc'/>
    <rect x='324' y='306' width='28' height='4' fill='#7dd3fc'/>
    <rect x='280' y='268' width='80' height='14' fill='#94a3b8'/>

    <!-- Wildflowers & Grass Tufts -->
    <rect x='36' y='262' width='6' height='10' fill='#4ade80'/>
    <rect x='42' y='258' width='6' height='6' fill='#ef4444'/>
    <rect x='146' y='260' width='6' height='12' fill='#4ade80'/>
    <rect x='152' y='256' width='6' height='6' fill='#facc15'/>
    <rect x='584' y='262' width='6' height='10' fill='#4ade80'/>
    <rect x='590' y='258' width='6' height='6' fill='#38bdf8'/>

    <!-- Ore Blocks Embedded Underground -->
    <rect x='72' y='316' width='24' height='24' fill='#64748b'/>
    <rect x='78' y='322' width='6' height='6' fill='#22d3ee'/>
    <rect x='86' y='330' width='6' height='6' fill='#22d3ee'/>
    <rect x='496' y='312' width='24' height='24' fill='#64748b'/>
    <rect x='502' y='318' width='6' height='6' fill='#10b981'/>
    <rect x='510' y='324' width='6' height='6' fill='#10b981'/>
  </svg>`
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

function buildNightOutpostSceneSvg(): string {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 360' shape-rendering='crispEdges'>
    <defs>
      <linearGradient id='sky2' x1='0' y1='0' x2='0' y2='1'>
        <stop offset='0%' stop-color='#060916'/>
        <stop offset='60%' stop-color='#111b3a'/>
        <stop offset='100%' stop-color='#1e293b'/>
      </linearGradient>
    </defs>

    <rect width='640' height='360' fill='url(#sky2)'/>

    <!-- Aurora Ribbon & Starfield -->
    <rect x='40' y='32' width='260' height='18' fill='#10b981' opacity='0.14'/>
    <rect x='120' y='48' width='220' height='16' fill='#22d3ee' opacity='0.12'/>
    <g fill='#fef08a'>
      <rect x='48' y='28' width='4' height='4'/>
      <rect x='112' y='64' width='6' height='6'/>
      <rect x='196' y='24' width='4' height='4'/>
      <rect x='268' y='52' width='4' height='4'/>
      <rect x='344' y='36' width='6' height='6'/>
      <rect x='418' y='74' width='4' height='4'/>
      <rect x='584' y='44' width='4' height='4'/>
      <rect x='84' y='112' width='4' height='4'/>
    </g>

    <!-- Cratered Pixel Moon -->
    <rect x='496' y='28' width='60' height='60' fill='#e2e8f0' opacity='0.18'/>
    <rect x='506' y='38' width='40' height='40' fill='#f1f5f9'/>
    <rect x='512' y='44' width='10' height='10' fill='#cbd5e1'/>
    <rect x='530' y='58' width='10' height='10' fill='#cbd5e1'/>
    <rect x='518' y='62' width='6' height='6' fill='#94a3b8'/>

    <!-- Snowy Pine Peaks -->
    <polygon points='0,256 80,148 168,220 264,126 364,218 468,144 560,214 640,164 640,256' fill='#1e293b'/>
    <polygon points='264,126 236,154 292,154' fill='#cbd5e1'/>
    <polygon points='80,148 58,170 102,170' fill='#94a3b8'/>

    <!-- Timber & Cobble Mountain Tavern -->
    <rect x='204' y='168' width='216' height='104' fill='#57534e'/>
    <polygon points='184,172 312,102 440,172' fill='#7c2d12'/>
    <polygon points='196,172 312,110 428,172' fill='#9a3412'/>
    <!-- Chimney & Pixel Smoke -->
    <rect x='364' y='98' width='22' height='44' fill='#44403c'/>
    <rect x='368' y='76' width='14' height='14' fill='#94a3b8' opacity='0.55'/>
    <rect x='376' y='54' width='16' height='14' fill='#cbd5e1' opacity='0.35'/>

    <!-- Warm Glowing Lantern Windows -->
    <rect x='228' y='192' width='44' height='36' fill='#292524'/>
    <rect x='234' y='198' width='32' height='24' fill='#f59e0b'/>
    <rect x='240' y='204' width='16' height='12' fill='#fef08a'/>
    <rect x='348' y='192' width='44' height='36' fill='#292524'/>
    <rect x='354' y='198' width='32' height='24' fill='#f59e0b'/>
    <rect x='360' y='204' width='16' height='12' fill='#fef08a'/>

    <!-- Tavern Door -->
    <rect x='294' y='208' width='36' height='64' fill='#451a03'/>
    <rect x='320' y='238' width='4' height='6' fill='#facc15'/>

    <!-- Campfire & Glowing Sparks -->
    <rect x='118' y='262' width='36' height='10' fill='#451a03'/>
    <rect x='124' y='244' width='24' height='18' fill='#f97316'/>
    <rect x='130' y='236' width='12' height='18' fill='#fef08a'/>
    <rect x='128' y='214' width='4' height='4' fill='#facc15'/>
    <rect x='142' y='204' width='4' height='4' fill='#fb923c'/>

    <!-- Dark Spruce Trees -->
    <polygon points='44,256 76,162 108,256' fill='#064e3b'/>
    <polygon points='508,256 548,144 588,256' fill='#064e3b'/>
    <polygon points='556,256 592,168 628,256' fill='#065f46'/>

    <!-- Night Grass & Exposed Diamond Cliff -->
    <rect x='0' y='272' width='640' height='16' fill='#2e6b24'/>
    <rect x='0' y='288' width='640' height='72' fill='#3f2b1d'/>
    <rect x='440' y='296' width='180' height='64' fill='#334155'/>
    <rect x='468' y='314' width='10' height='10' fill='#22d3ee'/>
    <rect x='484' y='324' width='8' height='8' fill='#67e8f9'/>
    <rect x='552' y='310' width='10' height='10' fill='#22d3ee'/>
  </svg>`
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

function buildPortalArenaSceneSvg(): string {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 360' shape-rendering='crispEdges'>
    <defs>
      <linearGradient id='sky3' x1='0' y1='0' x2='0' y2='1'>
        <stop offset='0%' stop-color='#311042'/>
        <stop offset='60%' stop-color='#581c87'/>
        <stop offset='100%' stop-color='#9a3412'/>
      </linearGradient>
    </defs>

    <rect width='640' height='360' fill='url(#sky3)'/>

    <!-- Floating Nether Glowstone & Crystal Blocks -->
    <rect x='96' y='64' width='32' height='32' fill='#f59e0b'/>
    <rect x='102' y='70' width='20' height='20' fill='#fef08a'/>
    <rect x='512' y='72' width='32' height='32' fill='#f59e0b'/>
    <rect x='518' y='78' width='20' height='20' fill='#fef08a'/>

    <!-- Obsidian Pillars with Gold Trim -->
    <rect x='144' y='112' width='36' height='164' fill='#1e1b2e'/>
    <rect x='144' y='112' width='36' height='12' fill='#facc15'/>
    <rect x='460' y='112' width='36' height='164' fill='#1e1b2e'/>
    <rect x='460' y='112' width='36' height='12' fill='#facc15'/>

    <!-- Grand Obsidian Nether Portal -->
    <rect x='236' y='76' width='168' height='200' fill='#0f0a1a'/>
    <rect x='244' y='84' width='152' height='184' fill='#3b0764'/>
    <rect x='260' y='100' width='120' height='168' fill='#7e22ce'/>
    <rect x='272' y='112' width='96' height='144' fill='#a855f7'/>
    <rect x='288' y='128' width='28' height='32' fill='#e9d5ff' opacity='0.7'/>
    <rect x='324' y='172' width='24' height='38' fill='#f3e8ff' opacity='0.65'/>
    <rect x='294' y='210' width='18' height='24' fill='#d8b4fe' opacity='0.75'/>

    <!-- Lava Channels & Redstone Lamps -->
    <rect x='0' y='276' width='640' height='84' fill='#292524'/>
    <rect x='0' y='276' width='640' height='12' fill='#44403c'/>
    <rect x='44' y='288' width='120' height='72' fill='#ea580c'/>
    <rect x='56' y='296' width='40' height='12' fill='#fde047'/>
    <rect x='476' y='288' width='120' height='72' fill='#ea580c'/>
    <rect x='512' y='300' width='44' height='12' fill='#fde047'/>

    <!-- Redstone Arena Lamps -->
    <rect x='204' y='244' width='24' height='24' fill='#ef4444'/>
    <rect x='208' y='248' width='16' height='16' fill='#fca5a5'/>
    <rect x='412' y='244' width='24' height='24' fill='#ef4444'/>
    <rect x='416' y='248' width='16' height='16' fill='#fca5a5'/>
  </svg>`
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

export const DEMO_SHOWCASE_IMAGES: ShowcaseImage[] = [
  {
    id: 'demo-1',
    url: buildCitadelSceneSvg(),
    storagePath: '',
    caption: 'Grand Spawn Citadel — Upload your own builds from /admin to replace demo slides.',
    alt: 'Detailed pixel art Minecraft stone citadel with beacon beam, oak trees, and river',
    order: 0,
    createdAt: 1,
  },
  {
    id: 'demo-2',
    url: buildNightOutpostSceneSvg(),
    storagePath: '',
    caption: 'Moonlit Tavern Outpost — Real-time countdown & Book-and-Quill schedule sync live.',
    alt: 'Detailed pixel art mountain tavern under a starry night sky with campfire and diamond cliff',
    order: 1,
    createdAt: 2,
  },
  {
    id: 'demo-3',
    url: buildPortalArenaSceneSvg(),
    storagePath: '',
    caption: 'Nether Portal Arena — Click any slide to open full-screen inspection.',
    alt: 'Detailed pixel art obsidian Nether portal framed by gold-trimmed pillars and lava',
    order: 2,
    createdAt: 3,
  },
]

export const DEMO_ITINERARY_ITEMS: ItineraryItem[] = [
  {
    id: 'demo-sched-1',
    time: '09:00',
    title: 'Server Gates Open',
    description: 'Spawn plaza check-in and starter kit pickup.',
    icon: 'compass',
    statusOverride: 'completed',
    order: 0,
  },
  {
    id: 'demo-sched-2',
    time: '12:00',
    title: 'Resource Rush & Mining',
    description: 'Gather diamonds, iron, and redstone in the main cavern.',
    icon: 'pickaxe',
    statusOverride: 'current',
    order: 1,
  },
  {
    id: 'demo-sched-3',
    time: '15:30',
    title: 'Feast & Cake Break',
    description: 'Recharge hearts at the tavern hall.',
    icon: 'cake',
    statusOverride: 'upcoming',
    order: 2,
  },
  {
    id: 'demo-sched-4',
    time: '18:00',
    title: 'Boss Raid & Arena',
    description: 'Equip enchanted gear and defend the beacon.',
    icon: 'sword',
    statusOverride: 'upcoming',
    order: 3,
  },
  {
    id: 'demo-sched-5',
    time: '21:00',
    title: 'Diamond Trophy Ceremony',
    description: 'Final build showcase and awards.',
    icon: 'diamond',
    statusOverride: 'upcoming',
    order: 4,
  },
]
