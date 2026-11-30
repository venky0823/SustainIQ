import { useCallback, useRef, useState, type ReactNode } from 'react'
import { AchievementToastContext } from '../hooks/useAchievementToast'
import type { AchievementToastData, ItineraryIconId } from '../types/craftsite'
import { MinecraftItemIcon } from './MinecraftIcons'

export function AchievementToastProvider({
  children,
  onShowSfx,
}: {
  children: ReactNode
  onShowSfx?: () => void
}) {
  const [toasts, setToasts] = useState<AchievementToastData[]>([])
  const idCounter = useRef(0)

  const showAchievement = useCallback(
    (
      message: string,
      options?: { title?: string; icon?: ItineraryIconId },
    ) => {
      const id = `ach-${++idCounter.current}`
      const toast: AchievementToastData = {
        id,
        title: options?.title ?? 'Achievement Get!',
        message,
        icon: options?.icon ?? 'diamond',
      }
      setToasts((prev) => [...prev.slice(-3), toast])
      onShowSfx?.()

      window.setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id))
      }, 3600)
    },
    [onShowSfx],
  )

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id))
  }, [])

  return (
    <AchievementToastContext.Provider value={{ showAchievement }}>
      {children}
      <div
        aria-live="polite"
        className="fixed top-4 right-4 z-[120] flex flex-col gap-3 max-w-[calc(100vw-2rem)] sm:max-w-sm pointer-events-none"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            role="status"
            onClick={() => dismiss(toast.id)}
            className="pointer-events-auto animate-toast-in cursor-pointer bg-[#212121] border-4 border-[#111111] shadow-[inset_3px_3px_0_#555555,inset_-3px_-3px_0_#141414,6px_6px_0_rgba(0,0,0,0.75)] px-4 py-3 flex items-center gap-3"
          >
            <div className="mc-inv-slot p-1.5 shrink-0">
              <MinecraftItemIcon id={toast.icon} size={28} />
            </div>
            <div className="min-w-0">
              <p className="font-pixel text-[10px] sm:text-xs text-[#FCDB05] leading-snug">
                {toast.title}
              </p>
              <p className="font-vt text-xl text-white leading-tight truncate">
                {toast.message}
              </p>
            </div>
          </div>
        ))}
      </div>
    </AchievementToastContext.Provider>
  )
}
