import { useEffect, useMemo, useState } from 'react'
import type { ItineraryItem } from '../types/craftsite'
import { computeItemStatuses, formatDisplayTime } from '../utils/schedule'
import { MinecraftItemIcon } from './MinecraftIcons'

interface ItineraryTimelineProps {
  items: ItineraryItem[]
  isNight: boolean
  loading?: boolean
}

export function ItineraryTimeline({
  items,
  isNight,
  loading = false,
}: ItineraryTimelineProps) {
  const [now, setNow] = useState(() => new Date())

  // Re-evaluate live item highlight every 15 seconds
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 15000)
    return () => window.clearInterval(id)
  }, [])

  const statusMap = useMemo(() => computeItemStatuses(items, now), [items, now])

  return (
    <aside
      aria-labelledby="itinerary-heading"
      className="mc-gui-window p-3 sm:p-4 flex flex-col gap-3 h-full"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-2 border-b-4 border-[#555555] pb-2">
        <div className="flex items-center gap-2">
          <MinecraftItemIcon id="book" size={22} />
          <h2
            id="itinerary-heading"
            className="font-pixel text-xs sm:text-sm text-[#1f1f1f]"
          >
            QUEST SCHEDULE
          </h2>
        </div>
        <span className="font-pixel text-[9px] text-[#454545]">
          {items.length} {items.length === 1 ? 'ITEM' : 'ITEMS'}
        </span>
      </div>

      {/* Book & Quill Parchment Body */}
      <div
        className={`relative flex-1 p-3 sm:p-4 overflow-y-auto ${
          isNight ? 'mc-book-page-night' : 'mc-book-page'
        }`}
      >
        {/* Decorative Red Bookmark Ribbon */}
        <div
          aria-hidden="true"
          className="absolute top-0 right-5 w-4 h-6 bg-[#b91c1c] border-x-2 border-b-2 border-[#450a0a]"
        />
        {loading ? (
          <div className="py-10 text-center">
            <p className="font-pixel text-xs opacity-70 animate-pulse">
              OPENING BOOK &amp; QUILL...
            </p>
          </div>
        ) : items.length === 0 ? (
          <div className="py-10 text-center space-y-2">
            <div className="flex justify-center">
              <MinecraftItemIcon id="book" size={36} />
            </div>
            <p className="font-pixel text-[11px] opacity-80">NO QUESTS LISTED</p>
            <p className="font-vt text-xl opacity-75">
              Schedule items added by the admin will appear here live.
            </p>
          </div>
        ) : (
          <ol className="relative space-y-3 pl-5 border-l-4 border-[#8a6434]">
            {items.map((item) => {
              const status = statusMap.get(item.id) ?? 'upcoming'
              const isCurrent = status === 'current'
              const isCompleted = status === 'completed'

              return (
                <li
                  key={item.id}
                  className={`relative p-3 border-3 transition-all ${
                    isCurrent
                      ? isNight
                        ? 'bg-[#362e20] border-[#fcdb05] itinerary-current-glow'
                        : 'bg-[#fff7d1] border-[#d97706] itinerary-current-glow'
                      : isCompleted
                        ? isNight
                          ? 'bg-[#1e1a16]/75 border-[#3f372e] opacity-60'
                          : 'bg-[#e6d5a3]/75 border-[#b39762] opacity-65'
                        : isNight
                          ? 'bg-[#2f2922] border-[#4e4337]'
                          : 'bg-[#faefd0] border-[#a8824c]'
                  }`}
                >
                  {/* Timeline Node Marker */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[26px] top-4 w-4 h-4 border-2 border-[#181818] flex items-center justify-center font-pixel text-[8px] ${
                      isCurrent
                        ? 'bg-[#75c63e] text-[#181818]'
                        : isCompleted
                          ? 'bg-[#5da130] text-white'
                          : 'bg-[#c6c6c6] text-[#181818]'
                    }`}
                  >
                    {isCompleted ? '✓' : ''}
                  </span>

                  <div className="flex items-start gap-2.5">
                    <div
                      className={`p-1.5 border-2 border-[#181818] shrink-0 ${
                        isNight ? 'bg-[#1a1714]' : 'bg-[#d9c48c]'
                      }`}
                    >
                      <MinecraftItemIcon id={item.icon} size={24} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <time
                          className={`font-pixel text-[10px] ${
                            isCurrent
                              ? isNight
                                ? 'text-[#fcdb05]'
                                : 'text-[#b45309]'
                              : isNight
                                ? 'text-amber-300/90'
                                : 'text-[#6b421c]'
                          }`}
                        >
                          {formatDisplayTime(item.time)}
                        </time>

                        {isCurrent && (
                          <span className="font-pixel text-[8px] px-1.5 py-0.5 bg-[#5da130] text-white border-2 border-[#181818]">
                            ★ NOW
                          </span>
                        )}
                        {isCompleted && (
                          <span className="font-pixel text-[8px] px-1.5 py-0.5 bg-[#4f7a28] text-white border-2 border-[#181818]">
                            ✓ DONE
                          </span>
                        )}
                      </div>

                      <h3
                        className={`font-pixel text-[11px] sm:text-xs mt-1 leading-snug ${
                          isCompleted ? 'line-through' : ''
                        }`}
                      >
                        {item.title}
                      </h3>

                      {item.description && (
                        <p
                          className={`font-vt text-lg sm:text-xl mt-1 leading-snug ${
                            isNight ? 'text-zinc-300' : 'text-[#4a351e]'
                          }`}
                        >
                          {item.description}
                        </p>
                      )}
                    </div>
                  </div>
                </li>
              )
            })}
          </ol>
        )}
      </div>
    </aside>
  )
}
