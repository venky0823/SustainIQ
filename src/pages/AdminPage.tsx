import { useEffect, useState } from 'react'
import { onAuthStateChanged, type User } from 'firebase/auth'
import { AdminLogin } from '../components/admin/AdminLogin'
import { ImagesManager } from '../components/admin/ImagesManager'
import { ItineraryManager } from '../components/admin/ItineraryManager'
import { SettingsManager } from '../components/admin/SettingsManager'
import { TimerManager } from '../components/admin/TimerManager'
import { MinecraftItemIcon } from '../components/MinecraftIcons'
import { PixelButton } from '../components/PixelButton'
import { auth, isFirebaseConfigured } from '../firebase/config'
import {
  useItinerarySync,
  useShowcaseImages,
  useSiteSettingsSync,
  useTimerSync,
} from '../hooks/useFirestoreSync'
import type { ItineraryIconId } from '../types/craftsite'

type AdminTab = 'images' | 'timer' | 'itinerary' | 'settings'

interface AdminPageProps {
  isNight: boolean
  onClickSfx: () => void
}

const TABS: { id: AdminTab; label: string; icon: ItineraryIconId }[] = [
  { id: 'images', label: 'IMAGES', icon: 'chest' },
  { id: 'timer', label: 'TIMER', icon: 'clock' },
  { id: 'itinerary', label: 'ITINERARY', icon: 'book' },
  { id: 'settings', label: 'ACCOUNT & SETTINGS', icon: 'emerald' },
]

export function AdminPage({ isNight, onClickSfx }: AdminPageProps) {
  const [user, setUser] = useState<User | null>(null)
  const [authLoading, setAuthLoading] = useState(isFirebaseConfigured)
  const [activeTab, setActiveTab] = useState<AdminTab>('images')

  const { images, loading: imagesLoading } = useShowcaseImages()
  const { timer, loading: timerLoading } = useTimerSync()
  const { items, loading: itineraryLoading } = useItinerarySync()
  const { settings } = useSiteSettingsSync()

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) return
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
      setAuthLoading(false)
    })
    return () => unsub()
  }, [])

  if (authLoading) {
    return (
      <main className="flex-1 flex items-center justify-center p-6">
        <div className="mc-gui-window-dark px-8 py-6 text-center">
          <p className="font-pixel text-xs text-[#FCDB05] animate-pulse">
            CHECKING OPERATOR CREDENTIALS...
          </p>
        </div>
      </main>
    )
  }

  // Strictly gate admin controls behind Firebase Authentication
  if (!user) {
    return (
      <main className="flex-1 flex flex-col">
        <AdminLogin onClickSfx={onClickSfx} />
      </main>
    )
  }

  return (
    <main className="flex-1 w-full max-w-7xl mx-auto px-3 sm:px-6 py-3 sm:py-5">
      <div className={`mc-main-shell p-4 sm:p-6 space-y-5 ${isNight ? 'night' : ''}`}>
        {/* Admin Bar + Tabs */}
        <div className="mc-gui-window-dark p-3 sm:p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="mc-inv-slot p-1.5">
              <MinecraftItemIcon id="diamond" size={26} />
            </div>
            <div>
              <h2 className="font-pixel text-xs sm:text-sm text-[#FCDB05]">
                OPERATOR COMMAND PANEL
              </h2>
              <p className="font-vt text-lg text-zinc-300 leading-none mt-1">
                Changes save to Firebase &amp; update every visitor in real time.
              </p>
            </div>
          </div>

          <nav aria-label="Admin sections" className="flex flex-wrap gap-2">
            {TABS.map((tab) => {
              const active = activeTab === tab.id
              return (
                <PixelButton
                  key={tab.id}
                  variant={active ? 'grass' : 'default'}
                  onClick={() => setActiveTab(tab.id)}
                  onSoundClick={onClickSfx}
                  aria-current={active ? 'page' : undefined}
                  className="px-3 py-2 text-[10px]"
                >
                  <MinecraftItemIcon id={tab.icon} size={16} />
                  <span>{tab.label}</span>
                </PixelButton>
              )
            })}
          </nav>
        </div>

        {/* Active Tab Panel */}
        <section>
          {activeTab === 'images' && (
            <ImagesManager
              images={images}
              loading={imagesLoading}
              onClickSfx={onClickSfx}
            />
          )}

          {activeTab === 'timer' && (
            <TimerManager
              timer={timer}
              loading={timerLoading}
              onClickSfx={onClickSfx}
            />
          )}

          {activeTab === 'itinerary' && (
            <ItineraryManager
              items={items}
              loading={itineraryLoading}
              onClickSfx={onClickSfx}
            />
          )}

          {activeTab === 'settings' && (
            <SettingsManager
              user={user}
              settings={settings}
              onClickSfx={onClickSfx}
            />
          )}
        </section>
      </div>
    </main>
  )
}

export default AdminPage
