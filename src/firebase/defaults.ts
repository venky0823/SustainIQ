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
 * Built-in SVG data URIs used only as clean sample slides when Firestore has 0 uploaded images yet.
 */
function makePixelSceneSvg(bgTop: string, bgBottom: string, accent: string, label: string): string {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 180' shape-rendering='crispEdges'>
    <rect width='320' height='130' fill='${bgTop}'/>
    <rect y='130' width='320' height='14' fill='#5DA130'/>
    <rect y='144' width='320' height='36' fill='#8B5A2B'/>
    <rect x='24' y='20' width='48' height='14' fill='#ffffff' opacity='0.85'/>
    <rect x='36' y='12' width='24' height='8' fill='#ffffff' opacity='0.85'/>
    <rect x='220' y='28' width='58' height='14' fill='#ffffff' opacity='0.75'/>
    <rect x='118' y='74' width='84' height='56' fill='${bgBottom}'/>
    <rect x='132' y='88' width='22' height='22' fill='${accent}'/>
    <rect x='166' y='88' width='22' height='22' fill='${accent}'/>
    <rect x='148' y='108' width='24' height='22' fill='#4f3014'/>
    <rect x='64' y='92' width='14' height='38' fill='#6b421c'/>
    <rect x='48' y='64' width='46' height='32' fill='#3b6b1c'/>
    <rect x='254' y='96' width='12' height='34' fill='#6b421c'/>
    <rect x='240' y='70' width='40' height='28' fill='#5da130'/>
    <text x='160' y='168' font-family='monospace' font-size='11' font-weight='bold' fill='#fef08a' text-anchor='middle'>${label}</text>
  </svg>`
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

export const DEMO_SHOWCASE_IMAGES: ShowcaseImage[] = [
  {
    id: 'demo-1',
    url: makePixelSceneSvg('#4ea6ff', '#7f7f7f', '#2dd4d4', 'SPAWN CITADEL • DEMO SLIDE 1'),
    storagePath: '',
    caption: 'Welcome to CraftSite! Upload your own screenshots from /admin to replace demo slides.',
    alt: 'Pixel art spawn citadel under blue sky',
    order: 0,
    createdAt: 1,
  },
  {
    id: 'demo-2',
    url: makePixelSceneSvg('#1e293b', '#4a3525', '#fcdb05', 'TORCHLIT OUTPOST • DEMO SLIDE 2'),
    storagePath: '',
    caption: 'Live 24-hour redstone timer and book-and-quill itinerary sync in real time.',
    alt: 'Pixel art torchlit outpost under night sky',
    order: 1,
    createdAt: 2,
  },
  {
    id: 'demo-3',
    url: makePixelSceneSvg('#38bdf8', '#5da130', '#ff6b2b', 'REDSTONE ARENA • DEMO SLIDE 3'),
    storagePath: '',
    caption: 'Click any showcase image to inspect it in full-screen guild preview!',
    alt: 'Pixel art redstone arena in daylight',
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
