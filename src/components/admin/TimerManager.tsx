import { useState, type FormEvent } from 'react'
import { DEFAULT_DURATION_MS } from '../../firebase/defaults'
import { saveTimerState } from '../../firebase/services'
import { useAchievementToast } from '../../hooks/useAchievementToast'
import type { TimerState } from '../../types/craftsite'
import { CountdownTimer } from '../CountdownTimer'
import { PixelButton } from '../PixelButton'

interface TimerManagerProps {
  timer: TimerState
  loading: boolean
  onClickSfx: () => void
}

function toDatetimeLocalValue(epochMs: number): string {
  const d = new Date(epochMs)
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`
}

export function TimerManager({ timer, loading, onClickSfx }: TimerManagerProps) {
  const { showAchievement } = useAchievementToast()

  const [hours, setHours] = useState(24)
  const [minutes, setMinutes] = useState(0)
  const [seconds, setSeconds] = useState(0)
  const [defaultExactEnd] = useState(() =>
    toDatetimeLocalValue(Date.now() + DEFAULT_DURATION_MS),
  )
  const [exactEndDraft, setExactEndDraft] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)

  const exactEndStr =
    exactEndDraft ??
    (timer.endTimestamp && timer.status === 'running'
      ? toDatetimeLocalValue(timer.endTimestamp)
      : defaultExactEnd)

  const getCurrentRemainingMs = () => {
    if (timer.status === 'running' && timer.endTimestamp !== null) {
      return Math.max(0, timer.endTimestamp - Date.now())
    }
    return Math.max(0, timer.remainingMsWhenPaused)
  }

  const durationInputMs = Math.max(
    0,
    (Number(hours) * 3600 + Number(minutes) * 60 + Number(seconds)) * 1000,
  )

  const commitTimer = async (next: TimerState, toastMsg: string) => {
    setSaving(true)
    try {
      await saveTimerState(next)
      showAchievement(toastMsg, { icon: 'clock' })
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to update timer'
      showAchievement(msg, { title: 'Timer Error', icon: 'tnt' })
    } finally {
      setSaving(false)
    }
  }

  const handleSetAndStart = (e: FormEvent) => {
    e.preventDefault()
    const total = durationInputMs > 0 ? durationInputMs : DEFAULT_DURATION_MS
    commitTimer(
      {
        status: 'running',
        endTimestamp: Date.now() + total,
        totalDurationMs: total,
        remainingMsWhenPaused: total,
        updatedAt: Date.now(),
      },
      'Countdown started!',
    )
  }

  const handlePause = () => {
    const remaining = getCurrentRemainingMs()
    commitTimer(
      {
        ...timer,
        status: 'paused',
        endTimestamp: null,
        remainingMsWhenPaused: remaining,
        updatedAt: Date.now(),
      },
      'Timer paused',
    )
  }

  const handleResume = () => {
    const remaining = getCurrentRemainingMs()
    if (remaining <= 0) {
      showAchievement('Timer is at 00:00:00. Reset or add time first.', {
        title: 'Redstone Empty',
        icon: 'tnt',
      })
      return
    }
    commitTimer(
      {
        ...timer,
        status: 'running',
        endTimestamp: Date.now() + remaining,
        totalDurationMs: Math.max(timer.totalDurationMs, remaining),
        updatedAt: Date.now(),
      },
      'Timer resumed!',
    )
  }

  const handleReset = () => {
    const total = durationInputMs > 0 ? durationInputMs : DEFAULT_DURATION_MS
    commitTimer(
      {
        status: 'idle',
        endTimestamp: null,
        totalDurationMs: total,
        remainingMsWhenPaused: total,
        updatedAt: Date.now(),
      },
      'Timer reset to configured duration',
    )
  }

  const handleAdjust = (deltaMs: number, label: string) => {
    const current = getCurrentRemainingMs()
    const nextRemaining = Math.max(0, current + deltaMs)
    const nextTotal = Math.max(timer.totalDurationMs, nextRemaining)

    if (timer.status === 'running') {
      commitTimer(
        {
          ...timer,
          endTimestamp: Date.now() + nextRemaining,
          totalDurationMs: nextTotal,
          remainingMsWhenPaused: nextRemaining,
          updatedAt: Date.now(),
        },
        `Adjusted timer by ${label}`,
      )
    } else {
      commitTimer(
        {
          ...timer,
          endTimestamp: null,
          totalDurationMs: nextTotal,
          remainingMsWhenPaused: nextRemaining,
          updatedAt: Date.now(),
        },
        `Adjusted timer by ${label}`,
      )
    }
  }

  const handleExactEndSubmit = (e: FormEvent) => {
    e.preventDefault()
    const targetMs = new Date(exactEndStr).getTime()
    if (Number.isNaN(targetMs)) {
      showAchievement('Please choose a valid date and time.', {
        title: 'Invalid Date',
        icon: 'tnt',
      })
      return
    }
    const diff = Math.max(0, targetMs - Date.now())
    commitTimer(
      {
        status: 'running',
        endTimestamp: targetMs,
        totalDurationMs: Math.max(diff, 1000),
        remainingMsWhenPaused: diff,
        updatedAt: Date.now(),
      },
      'Exact end date & time synced!',
    )
  }

  return (
    <div className="space-y-5">
      {/* Live Synced Preview */}
      <CountdownTimer timer={timer} loading={loading} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Duration & Transport Controls */}
        <form onSubmit={handleSetAndStart} className="mc-gui-window p-4 space-y-4">
          <h3 className="font-pixel text-xs text-[#1f1f1f] border-b-2 border-[#555555] pb-2">
            DURATION &amp; PLAYBACK (DEFAULT 24:00:00)
          </h3>

          <div className="grid grid-cols-3 gap-2">
            <div>
              <label htmlFor="t-hours" className="block font-pixel text-[9px] text-[#333333] mb-1">
                HOURS
              </label>
              <input
                id="t-hours"
                type="number"
                min={0}
                max={999}
                value={hours}
                onChange={(e) => setHours(Math.max(0, Number(e.target.value)))}
                className="mc-input w-full px-2.5 py-2 font-vt text-2xl"
              />
            </div>
            <div>
              <label htmlFor="t-mins" className="block font-pixel text-[9px] text-[#333333] mb-1">
                MINUTES
              </label>
              <input
                id="t-mins"
                type="number"
                min={0}
                max={59}
                value={minutes}
                onChange={(e) => setMinutes(Math.min(59, Math.max(0, Number(e.target.value))))}
                className="mc-input w-full px-2.5 py-2 font-vt text-2xl"
              />
            </div>
            <div>
              <label htmlFor="t-secs" className="block font-pixel text-[9px] text-[#333333] mb-1">
                SECONDS
              </label>
              <input
                id="t-secs"
                type="number"
                min={0}
                max={59}
                value={seconds}
                onChange={(e) => setSeconds(Math.min(59, Math.max(0, Number(e.target.value))))}
                className="mc-input w-full px-2.5 py-2 font-vt text-2xl"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <PixelButton type="submit" variant="grass" disabled={saving} onSoundClick={onClickSfx}>
              ▶ START
            </PixelButton>
            {timer.status === 'running' ? (
              <PixelButton variant="gold" disabled={saving} onClick={handlePause} onSoundClick={onClickSfx}>
                ⏸ PAUSE
              </PixelButton>
            ) : (
              <PixelButton variant="gold" disabled={saving} onClick={handleResume} onSoundClick={onClickSfx}>
                ▶ RESUME
              </PixelButton>
            )}
            <PixelButton variant="redstone" disabled={saving} onClick={handleReset} onSoundClick={onClickSfx}>
              ↺ RESET
            </PixelButton>
          </div>
        </form>

        {/* Add/Subtract Time & Exact End Timestamp */}
        <div className="mc-gui-window p-4 space-y-4">
          <div>
            <h3 className="font-pixel text-xs text-[#1f1f1f] border-b-2 border-[#555555] pb-2 mb-3">
              ADD / SUBTRACT TIME LIVE
            </h3>
            <div className="flex flex-wrap gap-2">
              {[
                { label: '-1h', ms: -3600_000 },
                { label: '-15m', ms: -900_000 },
                { label: '-5m', ms: -300_000 },
                { label: '-1m', ms: -60_000 },
                { label: '+1m', ms: 60_000 },
                { label: '+5m', ms: 300_000 },
                { label: '+15m', ms: 900_000 },
                { label: '+1h', ms: 3600_000 },
              ].map((adj) => (
                <PixelButton
                  key={adj.label}
                  disabled={saving}
                  onClick={() => handleAdjust(adj.ms, adj.label)}
                  onSoundClick={onClickSfx}
                  className="px-2.5 py-2 text-[10px]"
                >
                  {adj.label}
                </PixelButton>
              ))}
            </div>
          </div>

          <form onSubmit={handleExactEndSubmit} className="space-y-2 pt-2 border-t-2 border-[#555555]">
            <label htmlFor="exact-end" className="block font-pixel text-[10px] text-[#1f1f1f]">
              EXACT END DATE &amp; TIME
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                id="exact-end"
                type="datetime-local"
                value={exactEndStr}
                onChange={(e) => setExactEndDraft(e.target.value)}
                className="mc-input flex-1 px-3 py-2 font-vt text-xl"
              />
              <PixelButton type="submit" variant="grass" disabled={saving} onSoundClick={onClickSfx}>
                SET &amp; START
              </PixelButton>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
