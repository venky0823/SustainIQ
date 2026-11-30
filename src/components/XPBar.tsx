interface XPBarProps {
  xp: number
  xpPerLevel?: number
}

export function XPBar({ xp, xpPerLevel = 100 }: XPBarProps) {
  const level = Math.floor(xp / xpPerLevel) + 1
  const currentLevelXp = xp % xpPerLevel
  const percent = Math.min(100, Math.round((currentLevelXp / xpPerLevel) * 100))

  return (
    <div className="w-full" aria-label={`Experience level ${level}, ${percent}% to next level`}>
      <div className="flex items-center justify-between mb-1.5">
        <span className="font-pixel text-[10px] sm:text-xs text-[#80ff20] drop-shadow-[2px_2px_0_#141414]">
          LVL {level}
        </span>
        <span className="font-vt text-lg text-zinc-200">
          {currentLevelXp}/{xpPerLevel} XP
        </span>
      </div>
      <div className="relative h-5 bg-[#1b1b1b] border-4 border-[#141414] overflow-hidden">
        <div
          className="h-full bg-[#5DA130] transition-all duration-300"
          style={{
            width: `${percent}%`,
            boxShadow: 'inset 0 3px 0 #80ff20, inset 0 -3px 0 #3a6b1b',
          }}
        />
        {/* 10 pixel segments */}
        <div
          className="absolute inset-0 pointer-events-none grid grid-cols-10"
          aria-hidden="true"
        >
          {Array.from({ length: 10 }).map((_, idx) => (
            <div key={idx} className="border-r-2 border-[#141414]/60 last:border-r-0" />
          ))}
        </div>
      </div>
    </div>
  )
}
