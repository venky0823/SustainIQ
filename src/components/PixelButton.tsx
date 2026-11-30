import type { ButtonHTMLAttributes, MouseEvent, ReactNode } from 'react'
import { useParticles } from '../hooks/useParticles'

export type PixelButtonVariant = 'default' | 'grass' | 'redstone' | 'gold'

interface PixelButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: PixelButtonVariant
  children: ReactNode
  onSoundClick?: () => void
  particlePalette?: string[]
}

const VARIANT_CLASSES: Record<PixelButtonVariant, string> = {
  default: 'mc-btn',
  grass: 'mc-btn mc-btn-grass',
  redstone: 'mc-btn mc-btn-redstone',
  gold: 'mc-btn mc-btn-gold',
}

/**
 * Blocky 3D Minecraft button with classic grey-stone-to-hover-green styling
 * and a block-breaking pixel particle burst on click.
 */
export function PixelButton({
  variant = 'default',
  children,
  className = '',
  onClick,
  onSoundClick,
  particlePalette,
  type = 'button',
  ...props
}: PixelButtonProps) {
  const { spawnBurst } = useParticles()

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX || rect.left + rect.width / 2
    const y = e.clientY || rect.top + rect.height / 2
    spawnBurst(x, y, particlePalette)
    onSoundClick?.()
    onClick?.(e)
  }

  return (
    <button
      type={type}
      onClick={handleClick}
      className={`${VARIANT_CLASSES[variant]} font-pixel text-[11px] sm:text-xs px-4 py-2.5 cursor-pointer inline-flex items-center justify-center gap-2 select-none ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
