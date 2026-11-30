import { useState, type FormEvent } from 'react'
import type { User } from 'firebase/auth'
import {
  changeAdminPassword,
  saveSiteSettings,
  signOutAdmin,
} from '../../firebase/services'
import { useAchievementToast } from '../../hooks/useAchievementToast'
import type { SiteSettings, TransitionMode } from '../../types/craftsite'
import { PixelButton } from '../PixelButton'

interface SettingsManagerProps {
  user: User
  settings: SiteSettings
  onClickSfx: () => void
}

export function SettingsManager({ user, settings, onClickSfx }: SettingsManagerProps) {
  const { showAchievement } = useAchievementToast()

  // Site Appearance State (null means use live Firestore value)
  const [titleDraft, setTitleDraft] = useState<string | null>(null)
  const [subtitleDraft, setSubtitleDraft] = useState<string | null>(null)
  const [transitionDraft, setTransitionDraft] = useState<TransitionMode | null>(null)
  const [autoPlayDraft, setAutoPlayDraft] = useState<number | null>(null)
  const [savingSite, setSavingSite] = useState(false)

  const title = titleDraft ?? settings.title
  const subtitle = subtitleDraft ?? settings.subtitle
  const transitionMode = transitionDraft ?? settings.transitionMode
  const autoPlaySec = autoPlayDraft ?? Math.round(settings.autoPlayMs / 1000)

  // Change Password State
  const [currentPw, setCurrentPw] = useState('')
  const [newPw, setNewPw] = useState('')
  const [confirmPw, setConfirmPw] = useState('')
  const [savingPw, setSavingPw] = useState(false)
  const [pwError, setPwError] = useState<string | null>(null)

  const handleSaveSite = async (e: FormEvent) => {
    e.preventDefault()
    setSavingSite(true)
    try {
      await saveSiteSettings({
        title: title.trim() || 'CRAFTSITE',
        subtitle: subtitle.trim() || 'LIVE EVENT HUB • REAL-TIME SYNC',
        transitionMode,
        autoPlayMs: Math.max(3, Number(autoPlaySec) || 5) * 1000,
      })
      setTitleDraft(null)
      setSubtitleDraft(null)
      setTransitionDraft(null)
      setAutoPlayDraft(null)
      showAchievement('World settings saved', { icon: 'beacon' })
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to save settings'
      showAchievement(msg, { title: 'Settings Error', icon: 'tnt' })
    } finally {
      setSavingSite(false)
    }
  }

  const handleChangePassword = async (e: FormEvent) => {
    e.preventDefault()
    setPwError(null)
    if (newPw.length < 8) {
      setPwError('New password must be at least 8 characters.')
      return
    }
    if (newPw !== confirmPw) {
      setPwError('New password and confirmation do not match.')
      return
    }
    setSavingPw(true)
    try {
      await changeAdminPassword(currentPw, newPw)
      setCurrentPw('')
      setNewPw('')
      setConfirmPw('')
      showAchievement('Admin password updated!', { icon: 'emerald' })
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Could not update password.'
      setPwError(msg.replace('Firebase: ', ''))
    } finally {
      setSavingPw(false)
    }
  }

  const handleCopyUid = async () => {
    try {
      await navigator.clipboard.writeText(user.uid)
      showAchievement('Admin UID copied to clipboard', { icon: 'diamond' })
    } catch {
      showAchievement('Copy manually from the box', { icon: 'book' })
    }
  }

  const handleSignOut = async () => {
    await signOutAdmin()
    showAchievement('Signed out safely', { icon: 'torch' })
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      {/* Site Display & Carousel Options */}
      <form onSubmit={handleSaveSite} className="mc-gui-window p-4 space-y-4">
        <h3 className="font-pixel text-xs text-[#1f1f1f] border-b-2 border-[#555555] pb-2">
          SITE &amp; CAROUSEL SETTINGS
        </h3>

        <div>
          <label htmlFor="site-title" className="block font-pixel text-[9px] text-[#333333] mb-1">
            HEADER TITLE
          </label>
          <input
            id="site-title"
            type="text"
            value={title}
            onChange={(e) => setTitleDraft(e.target.value)}
            className="mc-input w-full px-3 py-2 font-vt text-2xl"
          />
        </div>

        <div>
          <label htmlFor="site-sub" className="block font-pixel text-[9px] text-[#333333] mb-1">
            SUBTITLE
          </label>
          <input
            id="site-sub"
            type="text"
            value={subtitle}
            onChange={(e) => setSubtitleDraft(e.target.value)}
            className="mc-input w-full px-3 py-2 font-vt text-xl"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label htmlFor="trans-mode" className="block font-pixel text-[9px] text-[#333333] mb-1">
              SLIDE TRANSITION
            </label>
            <select
              id="trans-mode"
              value={transitionMode}
              onChange={(e) => setTransitionDraft(e.target.value as TransitionMode)}
              className="mc-input w-full px-2.5 py-2 font-vt text-xl"
            >
              <option value="block-dissolve">Block Dissolve</option>
              <option value="fade">Smooth Fade</option>
            </select>
          </div>

          <div>
            <label htmlFor="autoplay-sec" className="block font-pixel text-[9px] text-[#333333] mb-1">
              AUTO-PLAY (SECONDS)
            </label>
            <input
              id="autoplay-sec"
              type="number"
              min={3}
              max={60}
              value={autoPlaySec}
              onChange={(e) => setAutoPlayDraft(Number(e.target.value))}
              className="mc-input w-full px-3 py-2 font-vt text-xl"
            />
          </div>
        </div>

        <PixelButton type="submit" variant="grass" disabled={savingSite} onSoundClick={onClickSfx}>
          {savingSite ? 'SAVING...' : '✓ SAVE SITE SETTINGS'}
        </PixelButton>
      </form>

      {/* Admin Security & Password Management */}
      <div className="mc-gui-window p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#555555] pb-2">
          <h3 className="font-pixel text-xs text-[#1f1f1f]">ADMIN ACCOUNT &amp; SECURITY</h3>
          <PixelButton variant="redstone" onClick={handleSignOut} onSoundClick={onClickSfx}>
            SIGN OUT
          </PixelButton>
        </div>

        <div className="mc-gui-inset p-3 space-y-2 text-zinc-200">
          <p className="font-vt text-xl">
            <span className="text-zinc-400">Signed in as:</span>{' '}
            <strong className="text-[#FCDB05]">{user.email}</strong>
          </p>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-vt text-lg break-all">
              <span className="text-zinc-400">Admin UID:</span> <code>{user.uid}</code>
            </p>
            <PixelButton onClick={handleCopyUid} onSoundClick={onClickSfx} className="px-2.5 py-1.5 text-[9px]">
              COPY UID
            </PixelButton>
          </div>
          <p className="font-vt text-base text-zinc-400">
            Paste this UID into <code>firestore.rules</code> and <code>storage.rules</code> so only
            this account has write access.
          </p>
        </div>

        <form onSubmit={handleChangePassword} className="space-y-3 pt-2 border-t-2 border-[#555555]">
          <h4 className="font-pixel text-[10px] text-[#1f1f1f]">CHANGE ADMIN PASSWORD</h4>

          {pwError && (
            <div role="alert" className="bg-[#3f1616] border-2 border-[#ef4444] p-2.5 font-vt text-lg text-red-200">
              {pwError}
            </div>
          )}

          <div>
            <label htmlFor="pw-current" className="block font-pixel text-[9px] text-[#333333] mb-1">
              CURRENT PASSWORD
            </label>
            <input
              id="pw-current"
              type="password"
              required
              autoComplete="current-password"
              value={currentPw}
              onChange={(e) => setCurrentPw(e.target.value)}
              className="mc-input w-full px-3 py-2 font-vt text-xl"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div>
              <label htmlFor="pw-new" className="block font-pixel text-[9px] text-[#333333] mb-1">
                NEW PASSWORD
              </label>
              <input
                id="pw-new"
                type="password"
                required
                minLength={8}
                autoComplete="new-password"
                value={newPw}
                onChange={(e) => setNewPw(e.target.value)}
                className="mc-input w-full px-3 py-2 font-vt text-xl"
              />
            </div>
            <div>
              <label htmlFor="pw-confirm" className="block font-pixel text-[9px] text-[#333333] mb-1">
                CONFIRM NEW
              </label>
              <input
                id="pw-confirm"
                type="password"
                required
                minLength={8}
                autoComplete="new-password"
                value={confirmPw}
                onChange={(e) => setConfirmPw(e.target.value)}
                className="mc-input w-full px-3 py-2 font-vt text-xl"
              />
            </div>
          </div>

          <PixelButton type="submit" variant="gold" disabled={savingPw} onSoundClick={onClickSfx}>
            {savingPw ? 'UPDATING...' : '🔑 UPDATE PASSWORD'}
          </PixelButton>
        </form>
      </div>
    </div>
  )
}
