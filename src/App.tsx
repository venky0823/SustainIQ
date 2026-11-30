import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AchievementToastProvider } from './components/AchievementToastProvider'
import { HeaderBar } from './components/HeaderBar'
import { ParticleProvider } from './components/ParticleProvider'
import { SkyBackdrop } from './components/SkyBackdrop'
import { useBackgroundMusic } from './hooks/useBackgroundMusic'
import { useDayNight } from './hooks/useDayNight'
import { useSiteSettingsSync } from './hooks/useFirestoreSync'
import { PublicPage } from './pages/PublicPage'

const AdminPage = lazy(() => import('./pages/AdminPage'))

function AppShell() {
  const location = useLocation()
  const { isNight, toggleDayNight } = useDayNight()
  const { isMusicPlaying, toggleMusic, playClickSfx, playAchievementSfx } =
    useBackgroundMusic()
  const { settings } = useSiteSettingsSync()

  const isAdminRoute = location.pathname.startsWith('/admin')

  return (
    <AchievementToastProvider onShowSfx={playAchievementSfx}>
      <ParticleProvider>
        <div className="min-h-screen flex flex-col relative pb-20">
          <SkyBackdrop isNight={isNight} />

          <HeaderBar
            title={settings.title}
            subtitle={settings.subtitle}
            isNight={isNight}
            onToggleNight={toggleDayNight}
            isMusicPlaying={isMusicPlaying}
            onToggleMusic={toggleMusic}
            onClickSfx={playClickSfx}
            mode={isAdminRoute ? 'admin' : 'public'}
          />

          <Suspense
            fallback={
              <main className="flex-1 flex items-center justify-center p-6">
                <div className="mc-gui-window-dark px-8 py-6">
                  <p className="font-pixel text-xs text-[#FCDB05] animate-pulse">
                    LOADING CHUNKS...
                  </p>
                </div>
              </main>
            }
          >
            <Routes>
              <Route
                path="/"
                element={<PublicPage isNight={isNight} onClickSfx={playClickSfx} />}
              />
              <Route
                path="/admin"
                element={<AdminPage isNight={isNight} onClickSfx={playClickSfx} />}
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </div>
      </ParticleProvider>
    </AchievementToastProvider>
  )
}

export function App() {
  const basename = import.meta.env.BASE_URL || '/'
  return (
    <BrowserRouter basename={basename}>
      <AppShell />
    </BrowserRouter>
  )
}

export default App
