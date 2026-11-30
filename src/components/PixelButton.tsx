import type { ButtonHTMLAttributes, ReactNode } from 'react'

type ButtonVariant = 'stone' | 'grass' | 'diamond' | 'gold' | 'redstone' | 'deepslate'

interface PixelButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  children: ReactNode
  onSoundClick?: () => void
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  stone: 'bg-[#7F7F7F] text-white',
  grass: 'bg-[#5DA130] text-white',
  diamond: 'bg-[#2DD4D4] text-[#141414]',
  gold: 'bg-[#FCDB05] text-[#141414]',
  redstone: 'bg-[#B91C1C] text-white',
  deepslate: 'bg-[#3C3C3C] text-white',
}

export function PixelButton({
  variant = 'stone',
  children,
  className = '',
  onClick,
  onSoundClick,
  type = 'button',
  ...props
}: PixelButtonProps) {
  return (
    <button
      type={type}
      onClick={(e) => {
        onSoundClick?.()
        onClick?.(e)
      }}
      className={`stone-btn font-pixel text-xs sm:text-sm px-4 py-3 cursor-pointer inline-flex items-center justify-center gap-2 select-none ${VARIANT_CLASSES[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
