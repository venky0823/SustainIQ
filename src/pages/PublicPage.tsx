import { CountdownTimer } from '../components/CountdownTimer'
import { ImageShowcase } from '../components/ImageShowcase'
import { ItineraryTimeline } from '../components/ItineraryTimeline'
import { isFirebaseConfigured } from '../firebase/config'
import {
  useItinerarySync,
  useShowcaseImages,
  useSiteSettingsSync,
  useTimerSync,
} from '../hooks/useFirestoreSync'

interface PublicPageProps {
  isNight: boolean
  onClickSfx: () => void
}

export function PublicPage({ isNight, onClickSfx }: PublicPageProps) {
  const { images, loading: imagesLoading } = useShowcaseImages()
  const { timer, loading: timerLoading } = useTimerSync()
  const { items, loading: itineraryLoading } = useItinerarySync()
  const { settings } = useSiteSettingsSync()

  return (
    <main className="flex-1 w-full max-w-7xl mx-auto px-3 sm:px-6 py-3 sm:py-5">
      {!isFirebaseConfigured && (
        <div
          role="note"
          className="mb-3 mc-gui-window-dark px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-amber-200 border-[#ca9705]"
        >
          <p className="font-vt text-lg sm:text-xl">
            <strong>Preview Mode:</strong> Firebase keys are not configured yet. Showing built-in
            sample showcase &amp; schedule. See <code className="text-[#FCDB05]">README.md</code>{' '}
            to connect live Firestore + Storage.
          </p>
        </div>
      )}

      {/* One main rounded container split into two columns (65% left / 35% right on desktop) */}
      <div
        className={`mc-main-shell voxel-corner p-3 sm:p-5 flex flex-col lg:flex-row items-stretch gap-4 sm:gap-5 ${
          isNight ? 'night' : ''
        }`}
      >
        {/* Left column (~65% width): Image Showcase (top) + Countdown Timer (bottom) */}
        <div className="w-full lg:w-[65%] flex flex-col gap-4 sm:gap-5">
          <ImageShowcase
            images={images}
            loading={imagesLoading}
            transitionMode={settings.transitionMode}
            autoPlayMs={settings.autoPlayMs}
            onClickSfx={onClickSfx}
          />

          <CountdownTimer timer={timer} loading={timerLoading} />
        </div>

        {/* Right column (~35% width, full height): Itinerary / Schedule */}
        <div className="w-full lg:w-[35%] flex flex-col">
          <ItineraryTimeline
            items={items}
            isNight={isNight}
            loading={itineraryLoading}
          />
        </div>
      </div>
    </main>
  )
}
