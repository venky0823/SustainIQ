import type {
  ComputedItineraryStatus,
  ItineraryIconId,
  ItineraryItem,
} from '../types/craftsite'

export const ITINERARY_ICON_OPTIONS: { id: ItineraryIconId; label: string }[] = [
  { id: 'sword', label: 'Diamond Sword' },
  { id: 'pickaxe', label: 'Pickaxe' },
  { id: 'cake', label: 'Cake' },
  { id: 'diamond', label: 'Diamond' },
  { id: 'torch', label: 'Torch' },
  { id: 'compass', label: 'Compass' },
  { id: 'book', label: 'Book & Quill' },
  { id: 'chest', label: 'Chest' },
  { id: 'tnt', label: 'TNT' },
  { id: 'apple', label: 'Golden Apple' },
  { id: 'emerald', label: 'Emerald' },
  { id: 'potion', label: 'Potion' },
  { id: 'clock', label: 'Clock' },
  { id: 'beacon', label: 'Beacon' },
  { id: 'creeper', label: 'Creeper' },
]

function parseMinutesSinceMidnight(timeStr: string): number | null {
  const trimmed = timeStr.trim()
  const match24 = trimmed.match(/^(\d{1,2}):(\d{2})$/)
  if (match24) {
    const h = Number(match24[1])
    const m = Number(match24[2])
    if (h >= 0 && h <= 23 && m >= 0 && m <= 59) return h * 60 + m
  }
  const match12 = trimmed.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i)
  if (match12) {
    let h = Number(match12[1])
    const m = Number(match12[2])
    const ampm = match12[3].toUpperCase()
    if (h === 12) h = 0
    if (ampm === 'PM') h += 12
    if (h >= 0 && h <= 23 && m >= 0 && m <= 59) return h * 60 + m
  }
  return null
}

export function formatDisplayTime(timeStr: string): string {
  const mins = parseMinutesSinceMidnight(timeStr)
  if (mins === null) return timeStr
  const h24 = Math.floor(mins / 60)
  const m = mins % 60
  const period = h24 >= 12 ? 'PM' : 'AM'
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12
  return `${h12}:${String(m).padStart(2, '0')} ${period}`
}

export function computeItemStatuses(
  items: ItineraryItem[],
  now: Date,
): Map<string, ComputedItineraryStatus> {
  const result = new Map<string, ComputedItineraryStatus>()
  const nowMinutes = now.getHours() * 60 + now.getMinutes()

  let latestAutoStartedIdx = -1
  items.forEach((item, idx) => {
    if (item.statusOverride !== 'auto') {
      result.set(item.id, item.statusOverride)
      return
    }
    const itemMins = parseMinutesSinceMidnight(item.time)
    if (itemMins !== null && itemMins <= nowMinutes) {
      latestAutoStartedIdx = idx
    }
  })

  items.forEach((item, idx) => {
    if (item.statusOverride !== 'auto') return
    if (latestAutoStartedIdx === -1) {
      result.set(item.id, 'upcoming')
    } else if (idx < latestAutoStartedIdx) {
      result.set(item.id, 'completed')
    } else if (idx === latestAutoStartedIdx) {
      result.set(item.id, 'current')
    } else {
      result.set(item.id, 'upcoming')
    }
  })

  return result
}
