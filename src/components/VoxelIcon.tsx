import type { ItemId } from '../assets/items'

interface VoxelIconProps {
  id: ItemId
  size?: number
  className?: string
}

export function VoxelIcon({ id, size = 36, className = '' }: VoxelIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={`select-none pointer-events-none ${className}`}
      aria-hidden="true"
    >
      {renderItemPixels(id)}
    </svg>
  )
}

function renderItemPixels(id: ItemId) {
  switch (id) {
    case 'timber':
      return (
        <>
          <rect x="2" y="2" width="12" height="12" fill="#8B5A2B" />
          <rect x="2" y="2" width="12" height="2" fill="#b47b44" />
          <rect x="2" y="5" width="12" height="1" fill="#6b421c" />
          <rect x="2" y="9" width="12" height="1" fill="#6b421c" />
          <rect x="6" y="2" width="1" height="3" fill="#6b421c" />
          <rect x="10" y="6" width="1" height="3" fill="#6b421c" />
          <rect x="5" y="10" width="1" height="4" fill="#6b421c" />
          <rect x="2" y="13" width="12" height="1" fill="#4f3014" />
        </>
      )
    case 'rod':
      return (
        <>
          <rect x="10" y="2" width="2" height="2" fill="#a87038" />
          <rect x="8" y="4" width="2" height="2" fill="#8B5A2B" />
          <rect x="6" y="6" width="2" height="2" fill="#a87038" />
          <rect x="4" y="8" width="2" height="2" fill="#8B5A2B" />
          <rect x="2" y="10" width="2" height="2" fill="#6b421c" />
        </>
      )
    case 'cobble':
      return (
        <>
          <rect x="2" y="2" width="12" height="12" fill="#7F7F7F" />
          <rect x="3" y="3" width="4" height="3" fill="#9a9a9a" />
          <rect x="8" y="3" width="5" height="4" fill="#666666" />
          <rect x="3" y="7" width="6" height="3" fill="#666666" />
          <rect x="10" y="8" width="3" height="4" fill="#9a9a9a" />
          <rect x="3" y="11" width="6" height="2" fill="#9a9a9a" />
          <rect x="2" y="13" width="12" height="1" fill="#4a4a4a" />
        </>
      )
    case 'steel':
      return (
        <>
          <rect x="3" y="5" width="10" height="6" fill="#d4d4d8" />
          <rect x="4" y="4" width="8" height="2" fill="#f4f4f5" />
          <rect x="3" y="9" width="10" height="2" fill="#71717a" />
          <rect x="5" y="6" width="5" height="1" fill="#ffffff" />
        </>
      )
    case 'crystal':
      return (
        <>
          <rect x="6" y="2" width="4" height="2" fill="#67e8f9" />
          <rect x="4" y="4" width="8" height="3" fill="#2DD4D4" />
          <rect x="3" y="7" width="10" height="3" fill="#06b6d4" />
          <rect x="5" y="10" width="6" height="3" fill="#0891b2" />
          <rect x="7" y="13" width="2" height="1" fill="#0e7490" />
          <rect x="6" y="5" width="2" height="2" fill="#cffafe" />
        </>
      )
    case 'sun_gold':
      return (
        <>
          <rect x="3" y="5" width="10" height="6" fill="#FCDB05" />
          <rect x="4" y="4" width="8" height="2" fill="#fef08a" />
          <rect x="3" y="9" width="10" height="2" fill="#ca8a04" />
          <rect x="5" y="6" width="4" height="1" fill="#ffffff" />
        </>
      )
    case 'ruby_dust':
      return (
        <>
          <rect x="6" y="4" width="4" height="2" fill="#ef4444" />
          <rect x="4" y="6" width="8" height="4" fill="#B91C1C" />
          <rect x="3" y="9" width="10" height="3" fill="#7f1d1d" />
          <rect x="6" y="7" width="2" height="2" fill="#fca5a5" />
          <rect x="10" y="6" width="2" height="1" fill="#f87171" />
        </>
      )
    case 'ember':
      return (
        <>
          <rect x="5" y="3" width="6" height="2" fill="#3C3C3C" />
          <rect x="3" y="5" width="10" height="6" fill="#27272a" />
          <rect x="5" y="11" width="6" height="2" fill="#18181b" />
          <rect x="6" y="6" width="3" height="2" fill="#f97316" />
          <rect x="9" y="8" width="2" height="2" fill="#ef4444" />
        </>
      )
    case 'crystal_pickaxe':
      return (
        <>
          <rect x="4" y="2" width="7" height="2" fill="#2DD4D4" />
          <rect x="10" y="4" width="3" height="2" fill="#06b6d4" />
          <rect x="12" y="6" width="2" height="3" fill="#0891b2" />
          <rect x="6" y="3" width="3" height="1" fill="#cffafe" />
          <rect x="8" y="4" width="2" height="2" fill="#a87038" />
          <rect x="6" y="6" width="2" height="2" fill="#8B5A2B" />
          <rect x="4" y="8" width="2" height="2" fill="#a87038" />
          <rect x="2" y="10" width="2" height="2" fill="#8B5A2B" />
          <rect x="1" y="12" width="2" height="2" fill="#6b421c" />
        </>
      )
    case 'azure_blade':
      return (
        <>
          <rect x="11" y="2" width="3" height="3" fill="#67e8f9" />
          <rect x="9" y="4" width="3" height="3" fill="#2DD4D4" />
          <rect x="7" y="6" width="3" height="3" fill="#06b6d4" />
          <rect x="4" y="8" width="4" height="2" fill="#FCDB05" />
          <rect x="6" y="10" width="2" height="2" fill="#ca8a04" />
          <rect x="3" y="11" width="2" height="2" fill="#8B5A2B" />
          <rect x="2" y="12" width="2" height="2" fill="#6b421c" />
        </>
      )
    case 'ember_torch':
      return (
        <>
          <rect x="7" y="2" width="2" height="2" fill="#fef08a" />
          <rect x="6" y="4" width="4" height="2" fill="#FCDB05" />
          <rect x="6" y="6" width="4" height="1" fill="#f97316" />
          <rect x="7" y="7" width="2" height="7" fill="#8B5A2B" />
          <rect x="7" y="12" width="2" height="2" fill="#6b421c" />
        </>
      )
    case 'ruby_compass':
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
    case 'solar_crown':
      return (
        <>
          <rect x="2" y="4" width="2" height="4" fill="#FCDB05" />
          <rect x="7" y="3" width="2" height="5" fill="#fef08a" />
          <rect x="12" y="4" width="2" height="4" fill="#FCDB05" />
          <rect x="2" y="8" width="12" height="4" fill="#eab308" />
          <rect x="7" y="8" width="2" height="2" fill="#2DD4D4" />
          <rect x="2" y="11" width="12" height="1" fill="#ca8a04" />
        </>
      )
    case 'storage_crate':
      return (
        <>
          <rect x="2" y="2" width="12" height="12" fill="#8B5A2B" />
          <rect x="2" y="2" width="12" height="2" fill="#b47b44" />
          <rect x="2" y="7" width="12" height="2" fill="#3C3C3C" />
          <rect x="7" y="6" width="2" height="4" fill="#FCDB05" />
          <rect x="3" y="4" width="10" height="3" fill="#9c6733" />
          <rect x="2" y="13" width="12" height="1" fill="#4f3014" />
        </>
      )
    case 'prism_beacon':
      return (
        <>
          <rect x="3" y="2" width="10" height="10" fill="#a5f3fc" />
          <rect x="4" y="3" width="8" height="8" fill="#2DD4D4" />
          <rect x="6" y="5" width="4" height="4" fill="#ef4444" />
          <rect x="7" y="6" width="2" height="2" fill="#fef08a" />
          <rect x="2" y="12" width="12" height="2" fill="#3C3C3C" />
        </>
      )
  }
}
