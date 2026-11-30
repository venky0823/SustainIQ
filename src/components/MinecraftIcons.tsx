import type { ItineraryIconId } from '../types/craftsite'

interface MinecraftItemIconProps {
  id: ItineraryIconId
  size?: number
  className?: string
}

/**
 * Crisp 16x16 pixel-art SVG icons for schedule items and achievement toasts.
 */
export function MinecraftItemIcon({ id, size = 28, className = '' }: MinecraftItemIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={`select-none shrink-0 ${className}`}
      aria-hidden="true"
    >
      {renderItem(id)}
    </svg>
  )
}

function renderItem(id: ItineraryIconId) {
  switch (id) {
    case 'sword':
      return (
        <>
          <rect x="11" y="2" width="3" height="3" fill="#67e8f9" />
          <rect x="9" y="4" width="3" height="3" fill="#2dd4d4" />
          <rect x="7" y="6" width="3" height="3" fill="#06b6d4" />
          <rect x="4" y="8" width="4" height="2" fill="#fcdb05" />
          <rect x="6" y="10" width="2" height="2" fill="#ca8a04" />
          <rect x="3" y="11" width="2" height="2" fill="#8b5a2b" />
          <rect x="2" y="12" width="2" height="2" fill="#6b421c" />
        </>
      )
    case 'pickaxe':
      return (
        <>
          <rect x="4" y="2" width="7" height="2" fill="#2dd4d4" />
          <rect x="10" y="4" width="3" height="2" fill="#06b6d4" />
          <rect x="12" y="6" width="2" height="3" fill="#0891b2" />
          <rect x="6" y="3" width="3" height="1" fill="#cffafe" />
          <rect x="8" y="4" width="2" height="2" fill="#a87038" />
          <rect x="6" y="6" width="2" height="2" fill="#8b5a2b" />
          <rect x="4" y="8" width="2" height="2" fill="#a87038" />
          <rect x="2" y="10" width="2" height="2" fill="#8b5a2b" />
          <rect x="1" y="12" width="2" height="2" fill="#6b421c" />
        </>
      )
    case 'cake':
      return (
        <>
          <rect x="2" y="8" width="12" height="6" fill="#d99a5b" />
          <rect x="2" y="12" width="12" height="2" fill="#9c6430" />
          <rect x="2" y="5" width="12" height="3" fill="#f8fafc" />
          <rect x="4" y="8" width="2" height="2" fill="#f8fafc" />
          <rect x="9" y="8" width="2" height="2" fill="#f8fafc" />
          <rect x="4" y="6" width="2" height="1" fill="#ef4444" />
          <rect x="10" y="6" width="2" height="1" fill="#ef4444" />
          <rect x="7" y="5" width="2" height="2" fill="#ef4444" />
          <rect x="7" y="2" width="2" height="3" fill="#f59e0b" />
          <rect x="7" y="1" width="2" height="1" fill="#fef08a" />
        </>
      )
    case 'diamond':
      return (
        <>
          <rect x="6" y="2" width="4" height="2" fill="#a5f3fc" />
          <rect x="4" y="4" width="8" height="3" fill="#2dd4d4" />
          <rect x="3" y="7" width="10" height="3" fill="#06b6d4" />
          <rect x="5" y="10" width="6" height="3" fill="#0891b2" />
          <rect x="7" y="13" width="2" height="1" fill="#0e7490" />
          <rect x="6" y="5" width="2" height="2" fill="#ecfeff" />
        </>
      )
    case 'torch':
      return (
        <>
          <rect x="7" y="1" width="2" height="2" fill="#fef08a" />
          <rect x="6" y="3" width="4" height="2" fill="#fcdb05" />
          <rect x="6" y="5" width="4" height="2" fill="#f97316" />
          <rect x="7" y="7" width="2" height="7" fill="#8b5a2b" />
          <rect x="7" y="12" width="2" height="2" fill="#5c3a1a" />
        </>
      )
    case 'compass':
      return (
        <>
          <rect x="5" y="2" width="6" height="2" fill="#d4d4d8" />
          <rect x="3" y="4" width="2" height="8" fill="#a1a1aa" />
          <rect x="11" y="4" width="2" height="8" fill="#71717a" />
          <rect x="5" y="12" width="6" height="2" fill="#71717a" />
          <rect x="5" y="4" width="6" height="8" fill="#27272a" />
          <rect x="7" y="5" width="2" height="3" fill="#ef4444" />
          <rect x="7" y="8" width="2" height="3" fill="#e4e4e7" />
        </>
      )
    case 'book':
      return (
        <>
          <rect x="3" y="3" width="10" height="11" fill="#6b421c" />
          <rect x="4" y="4" width="8" height="9" fill="#f5ebd6" />
          <rect x="3" y="3" width="2" height="11" fill="#4f3014" />
          <rect x="6" y="6" width="5" height="1" fill="#555555" />
          <rect x="6" y="8" width="4" height="1" fill="#555555" />
          <rect x="11" y="2" width="3" height="2" fill="#f8fafc" />
          <rect x="10" y="4" width="2" height="2" fill="#cbd5e1" />
        </>
      )
    case 'chest':
      return (
        <>
          <rect x="2" y="2" width="12" height="12" fill="#8b5a2b" />
          <rect x="2" y="2" width="12" height="2" fill="#b47b44" />
          <rect x="2" y="7" width="12" height="2" fill="#27272a" />
          <rect x="7" y="6" width="2" height="4" fill="#fcdb05" />
          <rect x="3" y="4" width="10" height="3" fill="#9c6733" />
          <rect x="2" y="13" width="12" height="1" fill="#4f3014" />
        </>
      )
    case 'tnt':
      return (
        <>
          <rect x="2" y="2" width="12" height="12" fill="#dc2626" />
          <rect x="2" y="5" width="12" height="6" fill="#f8fafc" />
          <rect x="3" y="6" width="3" height="1" fill="#181818" />
          <rect x="4" y="7" width="1" height="3" fill="#181818" />
          <rect x="7" y="6" width="2" height="4" fill="#181818" />
          <rect x="10" y="6" width="3" height="1" fill="#181818" />
          <rect x="11" y="7" width="1" height="3" fill="#181818" />
          <rect x="2" y="13" width="12" height="1" fill="#7f1d1d" />
        </>
      )
    case 'apple':
      return (
        <>
          <rect x="7" y="2" width="2" height="2" fill="#5da130" />
          <rect x="5" y="4" width="6" height="2" fill="#fcdb05" />
          <rect x="3" y="6" width="10" height="5" fill="#eab308" />
          <rect x="4" y="11" width="8" height="2" fill="#ca8a04" />
          <rect x="5" y="6" width="2" height="2" fill="#fef9c3" />
        </>
      )
    case 'emerald':
      return (
        <>
          <rect x="5" y="2" width="6" height="2" fill="#6ee7b7" />
          <rect x="4" y="4" width="8" height="7" fill="#10b981" />
          <rect x="5" y="11" width="6" height="3" fill="#047857" />
          <rect x="6" y="5" width="2" height="3" fill="#a7f3d0" />
        </>
      )
    case 'potion':
      return (
        <>
          <rect x="6" y="2" width="4" height="2" fill="#8b5a2b" />
          <rect x="5" y="4" width="6" height="2" fill="#cbd5e1" />
          <rect x="4" y="6" width="8" height="7" fill="#a855f7" />
          <rect x="5" y="13" width="6" height="1" fill="#6b21a8" />
          <rect x="5" y="7" width="2" height="3" fill="#e9d5ff" />
        </>
      )
    case 'clock':
      return (
        <>
          <rect x="5" y="2" width="6" height="2" fill="#fcdb05" />
          <rect x="3" y="4" width="2" height="8" fill="#fcdb05" />
          <rect x="11" y="4" width="2" height="8" fill="#ca8a04" />
          <rect x="5" y="12" width="6" height="2" fill="#ca8a04" />
          <rect x="5" y="4" width="6" height="8" fill="#38bdf8" />
          <rect x="5" y="8" width="6" height="4" fill="#1e293b" />
          <rect x="7" y="5" width="2" height="2" fill="#fef08a" />
        </>
      )
    case 'beacon':
      return (
        <>
          <rect x="3" y="2" width="10" height="10" fill="#a5f3fc" />
          <rect x="4" y="3" width="8" height="8" fill="#2dd4d4" />
          <rect x="6" y="5" width="4" height="4" fill="#f8fafc" />
          <rect x="7" y="6" width="2" height="2" fill="#fef08a" />
          <rect x="2" y="12" width="12" height="2" fill="#27272a" />
        </>
      )
    case 'creeper':
      return (
        <>
          <rect x="2" y="2" width="12" height="12" fill="#5da130" />
          <rect x="4" y="4" width="3" height="3" fill="#181818" />
          <rect x="9" y="4" width="3" height="3" fill="#181818" />
          <rect x="7" y="7" width="2" height="2" fill="#181818" />
          <rect x="5" y="8" width="6" height="3" fill="#181818" />
          <rect x="5" y="11" width="2" height="2" fill="#181818" />
          <rect x="9" y="11" width="2" height="2" fill="#181818" />
        </>
      )
  }
}

export function LeverIcon({ isNight, size = 24 }: { isNight: boolean; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
      {/* Cobblestone base */}
      <rect x="3" y="11" width="10" height="4" fill="#7f7f7f" />
      <rect x="3" y="11" width="10" height="1" fill="#a3a3a3" />
      <rect x="3" y="14" width="10" height="1" fill="#4f4f4f" />
      {/* Lever stick tilted left (day) or right (night) */}
      {isNight ? (
        <>
          <rect x="7" y="9" width="2" height="2" fill="#8b5a2b" />
          <rect x="9" y="7" width="2" height="2" fill="#8b5a2b" />
          <rect x="11" y="4" width="3" height="3" fill="#cbd5e1" />
          <rect x="11" y="4" width="2" height="2" fill="#f8fafc" />
        </>
      ) : (
        <>
          <rect x="7" y="9" width="2" height="2" fill="#8b5a2b" />
          <rect x="5" y="7" width="2" height="2" fill="#8b5a2b" />
          <rect x="2" y="4" width="3" height="3" fill="#fcdb05" />
          <rect x="2" y="4" width="2" height="2" fill="#fef08a" />
        </>
      )}
    </svg>
  )
}
