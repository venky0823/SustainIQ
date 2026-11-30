import type { ReactNode } from 'react'

interface TooltipProps {
  title: string
  subtitle?: string
  rarity?: 'Common' | 'Uncommon' | 'Rare' | 'Epic'
  children: ReactNode
}

const RARITY_COLOR: Record<NonNullable<TooltipProps['rarity']>, string> = {
  Common: 'text-zinc-100',
  Uncommon: 'text-[#5DA130]',
  Rare: 'text-[#2DD4D4]',
  Epic: 'text-[#FCDB05]',
}

export function Tooltip({ title, subtitle, rarity = 'Common', children }: TooltipProps) {
  return (
    <div className="relative group inline-flex">
      {children}
      <div
        role="tooltip"
        className="pixel-tooltip pointer-events-none opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-100 absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-50 w-max max-w-[220px] px-3 py-2 text-left"
      >
        <p className={`font-pixel text-[10px] leading-snug ${RARITY_COLOR[rarity]}`}>{title}</p>
        {subtitle && <p className="font-vt text-base text-zinc-300 leading-tight mt-1">{subtitle}</p>}
      </div>
    </div>
  )
}
