import { Link } from 'react-router-dom'
import { LeverIcon, MinecraftItemIcon } from './MinecraftIcons'
import { PixelButton } from './PixelButton'

interface HeaderBarProps {
  title: string
  subtitle: string
  isNight: boolean
  onToggleNight: () => void
  isMusicPlaying: boolean
  onToggleMusic: () => void
  onClickSfx: () => void
  mode: 'public' | 'admin'
}

export function HeaderBar({
  title,
  subtitle,
  isNight,
  onToggleNight,
  isMusicPlaying,
  onToggleMusic,
  onClickSfx,
  mode,
}: HeaderBarProps) {
  return (
    <header className="w-full max-w-7xl mx-auto px-3 sm:px-6 pt-4 pb-2">
      <div className="mc-gui-window-dark px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        {/* Brand & Torch-Flicker Heading */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="mc-inv-slot p-1.5 shrink-0 border-[#84cc16]">
            <MinecraftItemIcon id="emerald" size={28} />
          </div>
          <div className="min-w-0">
            <h1 className="font-pixel text-sm sm:text-xl sustain-title-3d truncate">
              {title}
            </h1>
            <p className="font-vt text-base sm:text-lg text-amber-200 tracking-wider leading-none mt-1 truncate">
              — {subtitle} —
            </p>
          </div>
        </div>

        {/* Utility Controls: Music Toggle, Sun/Moon Lever, Navigation */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <PixelButton
            onClick={onToggleMusic}
            onSoundClick={onClickSfx}
            aria-pressed={isMusicPlaying}
            aria-label={isMusicPlaying ? 'Mute background music' : 'Play background music'}
            title={isMusicPlaying ? 'Music: ON' : 'Music: OFF'}
            className="px-3 py-2 text-[10px]"
          >
            <span aria-hidden="true">{isMusicPlaying ? '♫' : '♪'}</span>
            <span>{isMusicPlaying ? 'MUSIC ON' : 'MUSIC OFF'}</span>
          </PixelButton>

          <PixelButton
            onClick={onToggleNight}
            onSoundClick={onClickSfx}
            aria-pressed={isNight}
            aria-label={isNight ? 'Switch to Day Mode' : 'Switch to Night Mode'}
            title={isNight ? 'Night Mode (Moon)' : 'Day Mode (Sun)'}
            className="px-3 py-2 text-[10px]"
          >
            <LeverIcon isNight={isNight} size={18} />
            <span>{isNight ? 'NIGHT' : 'DAY'}</span>
          </PixelButton>

          {mode === 'public' ? (
            <Link
              to="/admin"
              onClick={onClickSfx}
              className="mc-btn font-pixel text-[10px] px-3 py-2 inline-flex items-center gap-1.5 no-underline"
            >
              <span aria-hidden="true">⚙</span>
              <span>ADMIN</span>
            </Link>
          ) : (
            <Link
              to="/"
              onClick={onClickSfx}
              className="mc-btn mc-btn-grass font-pixel text-[10px] px-3 py-2 inline-flex items-center gap-1.5 no-underline"
            >
              <span aria-hidden="true">◀</span>
              <span>PUBLIC VIEW</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}
