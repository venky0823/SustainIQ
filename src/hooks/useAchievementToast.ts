import { createContext, useContext } from 'react'
import type { ItineraryIconId } from '../types/craftsite'

export interface AchievementToastContextValue {
  showAchievement: (
    message: string,
    options?: { title?: string; icon?: ItineraryIconId },
  ) => void
}

export const AchievementToastContext = createContext<AchievementToastContextValue>({
  showAchievement: () => {},
})

export function useAchievementToast() {
  return useContext(AchievementToastContext)
}
