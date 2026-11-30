import type { ReactNode } from 'react'

interface SlotCardProps {
  selected?: boolean
  count?: number
  label: string
  onClick?: () => void
  onContextMenu?: (e: React.MouseEvent) => void
  children?: ReactNode
  sizeClass?: string
}

export function SlotCard({
  selected = false,
  count,
  label,
  onClick,
  onContextMenu,
  children,
  sizeClass = 'w-14 h-14 sm:w-16 sm:h-16',
}: SlotCardProps) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={selected}
      onClick={onClick}
      onContextMenu={onContextMenu}
      className={`inv-slot relative flex items-center justify-center cursor-pointer select-none transition-transform active:scale-95 ${sizeClass} ${
        selected ? 'ring-4 ring-[#FCDB05] bg-[#a8a8a8]' : ''
      }`}
    >
      {children}
      {typeof count === 'number' && count > 1 && (
        <span className="font-pixel text-[10px] text-white drop-shadow-[2px_2px_0_#000] absolute bottom-1 right-1 leading-none">
          {count}
        </span>
      )}
    </button>
  )
}
