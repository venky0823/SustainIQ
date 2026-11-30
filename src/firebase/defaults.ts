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
  title: 'SUSTAIN-IQ',
  subtitle: 'MINE IDEAS, CRAFT THE FUTURE.',
  transitionMode: 'block-dissolve',
  autoPlayMs: 5000,
}

const base = import.meta.env.BASE_URL || '/'

export const DEMO_SHOWCASE_IMAGES: ShowcaseImage[] = [
  {
    id: 'demo-1',
    url: `${base}art/sustain-iq-hero.jpg`,
    storagePath: '',
    caption: 'SUSTAIN-IQ — Mine Ideas, Craft the Future. Upload custom slides anytime in /admin.',
    alt: 'SUSTAIN-IQ Minecraft voxel key art featuring eco-village, castle waterfall, and arched bridge',
    order: 0,
    createdAt: 1,
  },
  {
    id: 'demo-2',
    url: `${base}art/eco-city.jpg`,
    storagePath: '',
    caption: 'Eco-Village & Crystal Beacon — Wind turbines, solar cottages, and sunlit wheat terraces.',
    alt: '3D shader-lit Minecraft eco-village with wind turbines, solar roofs, and glowing cyan beacon',
    order: 1,
    createdAt: 2,
  },
  {
    id: 'demo-3',
    url: `${base}art/redstone-citadel.jpg`,
    storagePath: '',
    caption: 'Redstone & Beacon Citadel — Real-time countdown & Book-and-Quill schedule sync live.',
    alt: '3D shader-lit Minecraft stone citadel with redstone lamps, waterfalls, and cyan sky beacon',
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
