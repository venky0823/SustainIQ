export type ItineraryIconId =
  | 'sword'
  | 'pickaxe'
  | 'cake'
  | 'diamond'
  | 'torch'
  | 'compass'
  | 'book'
  | 'chest'
  | 'tnt'
  | 'apple'
  | 'emerald'
  | 'potion'
  | 'clock'
  | 'beacon'
  | 'creeper'

export type ItineraryStatusOverride = 'auto' | 'current' | 'completed' | 'upcoming'

export type ComputedItineraryStatus = 'completed' | 'current' | 'upcoming'

export interface ItineraryItem {
  id: string
  /** 24-hour time string e.g. "09:30" or display time */
  time: string
  title: string
  description?: string
  icon: ItineraryIconId
  statusOverride: ItineraryStatusOverride
  order: number
}

export interface ShowcaseImage {
  id: string
  url: string
  storagePath: string
  caption: string
  alt: string
  order: number
  createdAt: number
}

export type TimerStatus = 'idle' | 'running' | 'paused'

export interface TimerState {
  status: TimerStatus
  /** Epoch milliseconds when timer reaches 0 (used while running) */
  endTimestamp: number | null
  /** Total configured duration in milliseconds (for XP progress bar ratio) */
  totalDurationMs: number
  /** Snapshot of remaining ms when paused or idle */
  remainingMsWhenPaused: number
  updatedAt: number
}

export type TransitionMode = 'block-dissolve' | 'fade'

export interface SiteSettings {
  title: string
  subtitle: string
  transitionMode: TransitionMode
  autoPlayMs: number
}

export interface AchievementToastData {
  id: string
  title: string
  message: string
  icon: ItineraryIconId
}
