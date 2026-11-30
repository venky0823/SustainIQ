import { useEffect, useState } from 'react'
import { isFirebaseConfigured } from '../firebase/config'
import {
  DEFAULT_SITE_SETTINGS,
  DEFAULT_TIMER_STATE,
  DEMO_ITINERARY_ITEMS,
  DEMO_SHOWCASE_IMAGES,
} from '../firebase/defaults'
import {
  subscribeToItinerary,
  subscribeToShowcaseImages,
  subscribeToSiteSettings,
  subscribeToTimer,
} from '../firebase/services'
import type {
  ItineraryItem,
  ShowcaseImage,
  SiteSettings,
  TimerState,
} from '../types/craftsite'

export function useShowcaseImages() {
  const [images, setImages] = useState<ShowcaseImage[]>(
    isFirebaseConfigured ? [] : DEMO_SHOWCASE_IMAGES,
  )
  const [loading, setLoading] = useState(isFirebaseConfigured)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!isFirebaseConfigured) return
    const unsub = subscribeToShowcaseImages(
      (data) => {
        setImages(data)
        setLoading(false)
        setError(null)
      },
      (err) => {
        setError(err.message)
        setLoading(false)
      },
    )
    return () => unsub()
  }, [])

  return { images, loading, error }
}

export function useTimerSync() {
  const [timer, setTimer] = useState<TimerState>(DEFAULT_TIMER_STATE)
  const [loading, setLoading] = useState(isFirebaseConfigured)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!isFirebaseConfigured) return
    const unsub = subscribeToTimer(
      (data) => {
        setTimer(data)
        setLoading(false)
        setError(null)
      },
      (err) => {
        setError(err.message)
        setLoading(false)
      },
    )
    return () => unsub()
  }, [])

  return { timer, loading, error }
}

export function useItinerarySync() {
  const [items, setItems] = useState<ItineraryItem[]>(
    isFirebaseConfigured ? [] : DEMO_ITINERARY_ITEMS,
  )
  const [loading, setLoading] = useState(isFirebaseConfigured)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!isFirebaseConfigured) return
    const unsub = subscribeToItinerary(
      (data) => {
        setItems(data)
        setLoading(false)
        setError(null)
      },
      (err) => {
        setError(err.message)
        setLoading(false)
      },
    )
    return () => unsub()
  }, [])

  return { items, loading, error }
}

export function useSiteSettingsSync() {
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS)

  useEffect(() => {
    if (!isFirebaseConfigured) return
    const unsub = subscribeToSiteSettings((data) => {
      setSettings(data)
    })
    return () => unsub()
  }, [])

  return { settings }
}
