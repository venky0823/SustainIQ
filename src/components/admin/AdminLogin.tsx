import { useState, type FormEvent } from 'react'
import { isFirebaseConfigured } from '../../firebase/config'
import { signInAdmin } from '../../firebase/services'
import { useAchievementToast } from '../../hooks/useAchievementToast'
import { MinecraftItemIcon } from '../MinecraftIcons'
import { PixelButton } from '../PixelButton'

interface AdminLoginProps {
  onClickSfx: () => void
}

export function AdminLogin({ onClickSfx }: AdminLoginProps) {
  const { showAchievement } = useAchievementToast()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)
    if (!isFirebaseConfigured) {
      setError('Firebase is not configured yet. Add your VITE_FIREBASE_* env vars first.')
      return
    }
    setSubmitting(true)
    try {
      await signInAdmin(email, password)
      showAchievement('Signed in to CraftSite Admin', {
        title: 'Achievement Get!',
        icon: 'emerald',
      })
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'Invalid email or password.'
      setError(msg.replace('Firebase: ', ''))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="flex-1 flex items-center justify-center px-4 py-10">
      <div className="mc-gui-window-dark max-w-md w-full p-6 sm:p-8 space-y-6">
        <div className="flex flex-col items-center text-center gap-3">
          <div className="mc-inv-slot p-3">
            <MinecraftItemIcon id="creeper" size={44} />
          </div>
          <h2 className="font-pixel text-base sm:text-lg text-[#FCDB05] torch-glow-heading">
            ADMIN SIGN IN
          </h2>
          <p className="font-vt text-xl text-zinc-300 leading-snug">
            Enter your Firebase Authentication operator credentials to manage the live showcase,
            timer, and schedule.
          </p>
        </div>

        {!isFirebaseConfigured && (
          <div className="bg-[#3f1616] border-3 border-[#b91c1c] p-3 font-vt text-lg text-red-200">
            Firebase config missing. Create <code>.env.local</code> from{' '}
            <code>.env.example</code> (see <code>README.md</code>) and restart the dev server.
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="bg-[#3f1616] border-3 border-[#ef4444] p-3 font-vt text-lg text-red-200"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="admin-email" className="block font-pixel text-[10px] text-zinc-200">
              ADMIN EMAIL
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@craftsite.com"
              className="mc-input w-full px-3 py-2.5 font-vt text-2xl"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="admin-password" className="block font-pixel text-[10px] text-zinc-200">
              PASSWORD
            </label>
            <input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="mc-input w-full px-3 py-2.5 font-vt text-2xl"
            />
          </div>

          <PixelButton
            type="submit"
            variant="grass"
            disabled={submitting || !isFirebaseConfigured}
            onSoundClick={onClickSfx}
            className="w-full py-3"
          >
            {submitting ? 'AUTHENTICATING...' : '▶ SIGN IN TO WORLD'}
          </PixelButton>
        </form>
      </div>
    </div>
  )
}
