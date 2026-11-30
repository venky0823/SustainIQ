import { useCallback } from 'react'
import { useLocalStorage } from './useLocalStorage'

export function useDayNight() {
  const [isNight, setIsNight] = useLocalStorage<boolean>('blockforge:night-mode', false)

  const toggleDayNight = useCallback(() => {
    setIsNight((prev) => !prev)
  }, [setIsNight])

  return { isNight, setIsNight, toggleDayNight }
}
