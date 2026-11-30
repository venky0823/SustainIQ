import { useEffect, useMemo, useState } from 'react'
import type { TimerState } from '../types/craftsite'
import { MinecraftItemIcon } from './MinecraftIcons'

interface CountdownTimerProps {
  timer: TimerState
  loading?: boolean
}

function computeRemainingMs(timer: TimerState, now: number): number {
  if (timer.status === 'running' && timer.endTimestamp !== null) {
    return Math.max(0, timer.endTimestamp - now)
  }
  return Math.max(0, timer.remainingMsWhenPaused)
}

function formatHms(ms: number): { hh: string; mm: string; ss: string } {
  const totalSeconds = Math.ceil(ms / 1000)
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60
  return {
    hh: String(hours).padStart(2, '0'),
    mm: String(minutes).padStart(2, '0'),
    ss: String(seconds).padStart(2, '0'),
  }
}

export function CountdownTimer({ timer, loading = false }: CountdownTimerProps) {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const syncId = window.setTimeout(() => setNow(Date.now()), 0)
    if (timer.status !== 'running') {
      return () => window.clearTimeout(syncId)
    }
    const id = window.setInterval(() => {
      setNow(Date.now())
    }, 250)
    return () => {
      window.clearTimeout(syncId)
      window.clearInterval(id)
    }
  }, [timer.status, timer.endTimestamp, timer.remainingMsWhenPaused])

  const remainingMs = computeRemainingMs(timer, now)
  const isTimesUp = remainingMs <= 0
  const { hh, mm, ss } = formatHms(remainingMs)

  const progressPercent = useMemo(() => {
    if (timer.totalDurationMs <= 0) return 0
    return Math.max(0, Math.min(100, (remainingMs / timer.totalDurationMs) * 100))
  }, [remainingMs, timer.totalDurationMs])

  const statusLabel =
    isTimesUp
      ? "TIME'S UP"
      : timer.status === 'running'
        ? 'LIVE'
        : timer.status === 'paused'
          ? 'PAUSED'
          : 'READY'

  return (
    <section
      aria-labelledby="timer-heading"
      className={`mc-gui-window-dark p-3 sm:p-4 flex flex-col gap-3 ${
        isTimesUp ? 'animate-tnt-shake border-[#dc2626]' : ''
      }`}
    >
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-4 border-[#232327] pb-2">
        <div className="flex items-center gap-2">
          <MinecraftItemIcon id={isTimesUp ? 'tnt' : 'clock'} size={22} />
          <h2
            id="timer-heading"
            className="font-pixel text-xs sm:text-sm text-[#FCDB05] torch-glow-heading"
          >
            REDSTONE COUNTDOWN
          </h2>
        </div>

        <span
          className={`font-pixel text-[9px] px-2.5 py-1 border-2 border-[#141414] ${
            isTimesUp
              ? 'bg-[#b91c1c] text-white'
              : timer.status === 'running'
                ? 'bg-[#4f9428] text-white'
                : timer.status === 'paused'
                  ? 'bg-[#ca9705] text-[#141414]'
                  : 'bg-[#52525b] text-white'
          }`}
        >
          ● {statusLabel}
        </span>
      </div>

      {/* Main Countdown Display or TNT Explosion State */}
      {loading ? (
        <div className="mc-gui-inset py-6 text-center">
          <p className="font-pixel text-xs text-zinc-400 animate-pulse">SYNCING REDSTONE CLOCK...</p>
        </div>
      ) : isTimesUp ? (
        <div
          role="alert"
          className="mc-gui-inset relative overflow-hidden py-5 px-4 flex flex-col items-center justify-center gap-3 bg-[#1f0907]"
        >
          {/* Animated Pixel Smoke & Blast Particles */}
          <div aria-hidden="true" className="relative flex items-center justify-center">
            <span
              className="animate-smoke-puff absolute w-6 h-6 bg-[#f97316] border-2 border-[#181818]"
              style={{ '--tx': '-56px', '--ty': '-34px' } as React.CSSProperties}
            />
            <span
              className="animate-smoke-puff absolute w-7 h-7 bg-[#fcdb05] border-2 border-[#181818]"
              style={{ '--tx': '54px', '--ty': '-38px', animationDelay: '0.2s' } as React.CSSProperties}
            />
            <span
              className="animate-smoke-puff absolute w-8 h-8 bg-[#9ca3af] border-2 border-[#181818]"
              style={{ '--tx': '-34px', '--ty': '32px', animationDelay: '0.35s' } as React.CSSProperties}
            />
            <span
              className="animate-smoke-puff absolute w-6 h-6 bg-[#ef4444] border-2 border-[#181818]"
              style={{ '--tx': '42px', '--ty': '28px', animationDelay: '0.15s' } as React.CSSProperties}
            />
            <div className="animate-tnt-flash p-2 bg-[#2b0b08] border-4 border-[#ef4444]">
              <MinecraftItemIcon id="tnt" size={52} />
            </div>
          </div>

          <p className="font-pixel text-lg sm:text-2xl text-[#ff4d2e] redstone-digit-glow text-center">
            TIME&apos;S UP!
          </p>
          <p className="font-vt text-xl text-amber-200 text-center">
            BOOM! The 24-hour redstone countdown has detonated at 00:00:00.
          </p>
        </div>
      ) : (
        <div
          className="mc-gui-inset relative py-4 px-3 flex items-center justify-center gap-2 sm:gap-4 overflow-hidden"
          aria-label={`Time remaining: ${hh} hours, ${mm} minutes, ${ss} seconds`}
        >
          {/* Decorative Pixel Redstone Dust Traces */}
          <div
            aria-hidden="true"
            className="hidden sm:flex items-center gap-1 mr-1 opacity-85"
          >
            <span className="w-2.5 h-2.5 bg-[#ef4444] border border-[#7f1d1d] shadow-[0_0_8px_#ef4444]" />
            <span className="w-4 h-1 bg-[#dc2626] shadow-[0_0_6px_#ef4444]" />
          </div>

          <RedstoneUnit value={hh} label="HRS" />
          <span className="font-pixel text-xl sm:text-3xl redstone-digit-glow pb-4" aria-hidden="true">
            :
          </span>
          <RedstoneUnit value={mm} label="MIN" />
          <span className="font-pixel text-xl sm:text-3xl redstone-digit-glow pb-4" aria-hidden="true">
            :
          </span>
          <RedstoneUnit value={ss} label="SEC" />

          <div
            aria-hidden="true"
            className="hidden sm:flex items-center gap-1 ml-1 opacity-85"
          >
            <span className="w-4 h-1 bg-[#dc2626] shadow-[0_0_6px_#ef4444]" />
            <span className="w-2.5 h-2.5 bg-[#ef4444] border border-[#7f1d1d] shadow-[0_0_8px_#ef4444]" />
          </div>
        </div>
      )}

      {/* Minecraft XP Progress Bar (empties as time runs out) */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between font-pixel text-[9px] text-zinc-300">
          <span>XP ENERGY</span>
          <span className="text-[#80ff20]">{Math.round(progressPercent)}%</span>
        </div>
        <div
          className="xp-bar-track h-5 w-full overflow-hidden"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progressPercent)}
          aria-label="Countdown remaining percentage"
        >
          <div
            className="xp-bar-fill h-full"
            style={{ width: `${progressPercent}%` }}
          />
          <div className="xp-bar-segments absolute inset-0 pointer-events-none" />
        </div>
      </div>
    </section>
  )
}

function RedstoneUnit({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="redstone-digit-box px-3 py-2 sm:px-5 sm:py-3 min-w-[68px] sm:min-w-[96px] text-center">
        <span className="font-pixel text-xl sm:text-3xl md:text-4xl redstone-digit-glow relative z-10 tabular-nums">
          {value}
        </span>
      </div>
      <span className="font-pixel text-[8px] sm:text-[9px] text-zinc-400">{label}</span>
    </div>
  )
}
