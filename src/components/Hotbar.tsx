import { Tooltip } from './Tooltip'

export type NavTarget = 'hero' | 'crafting' | 'seeds' | 'void'

interface HotbarProps {
  activeSection: NavTarget
  onNavigate: (target: NavTarget) => void
  isNight: boolean
  onToggleNight: () => void
  isMuted: boolean
  onToggleMute: () => void
  onSoundClick: () => void
}

export function Hotbar({
  activeSection,
  onNavigate,
  isNight,
  onToggleNight,
  isMuted,
  onToggleMute,
  onSoundClick,
}: HotbarProps) {
  const navItems: { id: NavTarget; keyHint: string; label: string; desc: string; icon: string }[] = [
    { id: 'hero', keyHint: '1', label: 'Spawn', desc: 'Return to Hero overview', icon: '⌂' },
    { id: 'crafting', keyHint: '2', label: 'Craft', desc: 'Open 3x3 Crafting Bench', icon: '⚒' },
    { id: 'seeds', keyHint: '3', label: 'Seeds', desc: 'World Seed Generator', icon: '❖' },
    { id: 'void', keyHint: '4', label: 'Void', desc: 'Preview custom 404 Void page', icon: '☠' },
  ]

  return (
    <header className="sticky top-0 z-40 w-full px-3 pt-3">
      <nav
        aria-label="Hotbar navigation"
        className="max-w-4xl mx-auto inv-panel-dark px-2 py-2 flex flex-wrap items-center justify-between gap-2"
      >
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            onSoundClick()
            onNavigate('hero')
          }}
          className="font-pixel text-xs sm:text-sm text-[#FCDB05] px-2 py-1 tracking-wider hover:text-[#2DD4D4] transition-colors"
        >
          BLOCKFORGE
        </a>

        {/* Hotbar Slots */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {navItems.map((item) => {
            const isActive = activeSection === item.id
            return (
              <Tooltip key={item.id} title={item.label} subtitle={item.desc} rarity="Rare">
                <button
                  type="button"
                  onClick={() => {
                    onSoundClick()
                    onNavigate(item.id)
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`inv-slot px-2.5 py-1.5 sm:px-3 sm:py-2 flex items-center gap-1.5 cursor-pointer ${
                    isActive ? 'ring-4 ring-[#FCDB05] bg-[#a3a3a3] text-[#141414]' : 'text-white'
                  }`}
                >
                  <span className="font-pixel text-[9px] opacity-75">{item.keyHint}</span>
                  <span aria-hidden="true" className="text-base leading-none">
                    {item.icon}
                  </span>
                  <span className="font-pixel text-[10px] hidden sm:inline">{item.label}</span>
                </button>
              </Tooltip>
            )
          })}
        </div>

        {/* Utility Toggles: Day/Night & Sound */}
        <div className="flex items-center gap-1.5">
          <Tooltip
            title={isNight ? 'Switch to Day' : 'Switch to Night'}
            subtitle="Changes sky, stars, moon, and atmosphere"
            rarity="Epic"
          >
            <button
              type="button"
              onClick={() => {
                onSoundClick()
                onToggleNight()
              }}
              aria-label={isNight ? 'Switch to day mode' : 'Switch to night mode'}
              aria-pressed={isNight}
              className="stone-btn bg-[#3C3C3C] text-white px-2.5 py-2 font-pixel text-[10px] cursor-pointer flex items-center gap-1.5"
            >
              <span aria-hidden="true">{isNight ? '☀' : '☾'}</span>
              <span className="hidden md:inline">{isNight ? 'DAY' : 'NIGHT'}</span>
            </button>
          </Tooltip>

          <Tooltip
            title={isMuted ? 'Sound: Muted' : 'Sound: On'}
            subtitle="8-bit Web Audio click & level-up effects"
            rarity="Uncommon"
          >
            <button
              type="button"
              onClick={() => {
                onToggleMute()
              }}
              aria-label={isMuted ? 'Unmute sound effects' : 'Mute sound effects'}
              aria-pressed={!isMuted}
              className={`stone-btn px-2.5 py-2 font-pixel text-[10px] cursor-pointer flex items-center gap-1.5 ${
                isMuted ? 'bg-[#7F7F7F] text-zinc-100' : 'bg-[#5DA130] text-white'
              }`}
            >
              <span aria-hidden="true">{isMuted ? '🔇' : '🔊'}</span>
              <span className="hidden md:inline">{isMuted ? 'MUTE' : 'SFX'}</span>
            </button>
          </Tooltip>
        </div>
      </nav>
    </header>
  )
}
