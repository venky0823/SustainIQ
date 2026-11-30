import {
  EmailAuthProvider,
  reauthenticateWithCredential,
  signInWithEmailAndPassword,
  signOut,
  updatePassword,
  type User,
} from 'firebase/auth'
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  setDoc,
  updateDoc,
  writeBatch,
  type Unsubscribe,
} from 'firebase/firestore'
import {
  deleteObject,
  getDownloadURL,
  ref,
  uploadBytesResumable,
} from 'firebase/storage'
import { auth, db, isFirebaseConfigured, storage } from './config'
import {
  DEFAULT_SITE_SETTINGS,
  DEFAULT_TIMER_STATE,
} from './defaults'
import type {
  ItineraryItem,
  ShowcaseImage,
  SiteSettings,
  TimerState,
} from '../types/craftsite'

const SHOWCASE_COL = 'showcaseImages'
const ITINERARY_COL = 'itinerary'
const SETTINGS_COL = 'settings'
const TIMER_DOC = 'timer'
const SITE_DOC = 'site'

function assertConfigured() {
  if (!isFirebaseConfigured || !db || !auth || !storage) {
    throw new Error('Firebase is not configured. Check your .env.local variables.')
  }
  return { db, auth, storage }
}

// ============================================================================
// REAL-TIME FIRESTORE LISTENERS
// ============================================================================

export function subscribeToShowcaseImages(
  onData: (images: ShowcaseImage[]) => void,
  onError?: (err: Error) => void,
): Unsubscribe {
  if (!db) return () => {}
  const q = query(collection(db, SHOWCASE_COL), orderBy('order', 'asc'))
  return onSnapshot(
    q,
    (snapshot) => {
      const items: ShowcaseImage[] = snapshot.docs.map((d) => {
        const data = d.data()
        return {
          id: d.id,
          url: String(data.url || ''),
          storagePath: String(data.storagePath || ''),
          caption: String(data.caption || ''),
          alt: String(data.alt || data.caption || 'Minecraft showcase image'),
          order: typeof data.order === 'number' ? data.order : 0,
          createdAt: typeof data.createdAt === 'number' ? data.createdAt : Date.now(),
        }
      })
      onData(items)
    },
    (error) => onError?.(error),
  )
}

export function subscribeToTimer(
  onData: (timer: TimerState) => void,
  onError?: (err: Error) => void,
): Unsubscribe {
  if (!db) return () => {}
  const refDoc = doc(db, SETTINGS_COL, TIMER_DOC)
  return onSnapshot(
    refDoc,
    (snap) => {
      if (!snap.exists()) {
        onData(DEFAULT_TIMER_STATE)
        return
      }
      const data = snap.data()
      onData({
        status: data.status || 'idle',
        endTimestamp: typeof data.endTimestamp === 'number' ? data.endTimestamp : null,
        totalDurationMs:
          typeof data.totalDurationMs === 'number'
            ? data.totalDurationMs
            : DEFAULT_TIMER_STATE.totalDurationMs,
        remainingMsWhenPaused:
          typeof data.remainingMsWhenPaused === 'number'
            ? data.remainingMsWhenPaused
            : DEFAULT_TIMER_STATE.remainingMsWhenPaused,
        updatedAt: typeof data.updatedAt === 'number' ? data.updatedAt : Date.now(),
      })
    },
    (error) => onError?.(error),
  )
}

export function subscribeToItinerary(
  onData: (items: ItineraryItem[]) => void,
  onError?: (err: Error) => void,
): Unsubscribe {
  if (!db) return () => {}
  const q = query(collection(db, ITINERARY_COL), orderBy('order', 'asc'))
  return onSnapshot(
    q,
    (snapshot) => {
      const items: ItineraryItem[] = snapshot.docs.map((d) => {
        const data = d.data()
        return {
          id: d.id,
          time: String(data.time || '12:00'),
          title: String(data.title || 'Untitled Event'),
          description: data.description ? String(data.description) : '',
          icon: data.icon || 'diamond',
          statusOverride: data.statusOverride || 'auto',
          order: typeof data.order === 'number' ? data.order : 0,
        }
      })
      onData(items)
    },
    (error) => onError?.(error),
  )
}

export function subscribeToSiteSettings(
  onData: (settings: SiteSettings) => void,
  onError?: (err: Error) => void,
): Unsubscribe {
  if (!db) return () => {}
  const refDoc = doc(db, SETTINGS_COL, SITE_DOC)
  return onSnapshot(
    refDoc,
    (snap) => {
      if (!snap.exists()) {
        onData(DEFAULT_SITE_SETTINGS)
        return
      }
      const data = snap.data()
      onData({
        title: String(data.title || DEFAULT_SITE_SETTINGS.title),
        subtitle: String(data.subtitle || DEFAULT_SITE_SETTINGS.subtitle),
        transitionMode:
          data.transitionMode === 'fade' ? 'fade' : 'block-dissolve',
        autoPlayMs:
          typeof data.autoPlayMs === 'number'
            ? data.autoPlayMs
            : DEFAULT_SITE_SETTINGS.autoPlayMs,
      })
    },
    (error) => onError?.(error),
  )
}

// ============================================================================
// ADMIN AUTHENTICATION
// ============================================================================

export async function signInAdmin(email: string, password: string): Promise<User> {
  const { auth } = assertConfigured()
  const cred = await signInWithEmailAndPassword(auth, email.trim(), password)
  return cred.user
}

export async function signOutAdmin(): Promise<void> {
  const { auth } = assertConfigured()
  await signOut(auth)
}

export async function changeAdminPassword(
  currentPassword: string,
  newPassword: string,
): Promise<void> {
  const { auth } = assertConfigured()
  const user = auth.currentUser
  if (!user || !user.email) {
    throw new Error('No authenticated admin user found.')
  }
  const credential = EmailAuthProvider.credential(user.email, currentPassword)
  await reauthenticateWithCredential(user, credential)
  await updatePassword(user, newPassword)
}

// ============================================================================
// IMAGE SHOWCASE CRUD (STORAGE + FIRESTORE)
// ============================================================================

export async function uploadShowcaseImages(
  files: File[],
  startingOrder: number,
  onProgress?: (percent: number) => void,
): Promise<void> {
  const { db, storage } = assertConfigured()
  const totalFiles = files.length
  if (totalFiles === 0) return

  for (let i = 0; i < totalFiles; i++) {
    const file = files[i]
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_')
    const storagePath = `showcase/${Date.now()}_${i}_${safeName}`
    const storageRef = ref(storage, storagePath)

    const url = await new Promise<string>((resolve, reject) => {
      const task = uploadBytesResumable(storageRef, file, {
        contentType: file.type || 'image/png',
      })
      task.on(
        'state_changed',
        (snap) => {
          const fileFraction = snap.totalBytes > 0 ? snap.bytesTransferred / snap.totalBytes : 1
          const overall = Math.round(((i + fileFraction) / totalFiles) * 100)
          onProgress?.(overall)
        },
        (err) => reject(err),
        async () => {
          const downloadUrl = await getDownloadURL(task.snapshot.ref)
          resolve(downloadUrl)
        },
      )
    })

    const baseCaption = file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ')
    await addDoc(collection(db, SHOWCASE_COL), {
      url,
      storagePath,
      caption: baseCaption,
      alt: baseCaption,
      order: startingOrder + i,
      createdAt: Date.now(),
    })
  }
}

export async function updateShowcaseImage(
  id: string,
  patch: Partial<Pick<ShowcaseImage, 'caption' | 'alt'>>,
): Promise<void> {
  const { db } = assertConfigured()
  await updateDoc(doc(db, SHOWCASE_COL, id), patch)
}

export async function reorderShowcaseImages(orderedIds: string[]): Promise<void> {
  const { db } = assertConfigured()
  const batch = writeBatch(db)
  orderedIds.forEach((id, index) => {
    batch.update(doc(db, SHOWCASE_COL, id), { order: index })
  })
  await batch.commit()
}

export async function deleteShowcaseImage(image: ShowcaseImage): Promise<void> {
  const { db, storage } = assertConfigured()
  if (image.storagePath) {
    try {
      await deleteObject(ref(storage, image.storagePath))
    } catch {
      // Ignore if the storage object was already removed manually
    }
  }
  await deleteDoc(doc(db, SHOWCASE_COL, image.id))
}

// ============================================================================
// TIMER & SITE SETTINGS CRUD
// ============================================================================

export async function saveTimerState(state: TimerState): Promise<void> {
  const { db } = assertConfigured()
  await setDoc(doc(db, SETTINGS_COL, TIMER_DOC), {
    ...state,
    updatedAt: Date.now(),
  })
}

export async function saveSiteSettings(settings: Partial<SiteSettings>): Promise<void> {
  const { db } = assertConfigured()
  await setDoc(doc(db, SETTINGS_COL, SITE_DOC), settings, { merge: true })
}

// ============================================================================
// ITINERARY / SCHEDULE CRUD
// ============================================================================

export async function addItineraryItem(
  item: Omit<ItineraryItem, 'id'>,
): Promise<string> {
  const { db } = assertConfigured()
  const docRef = await addDoc(collection(db, ITINERARY_COL), item)
  return docRef.id
}

export async function updateItineraryItem(
  id: string,
  patch: Partial<Omit<ItineraryItem, 'id'>>,
): Promise<void> {
  const { db } = assertConfigured()
  await updateDoc(doc(db, ITINERARY_COL, id), patch)
}

export async function deleteItineraryItem(id: string): Promise<void> {
  const { db } = assertConfigured()
  await deleteDoc(doc(db, ITINERARY_COL, id))
}

export async function reorderItineraryItems(orderedIds: string[]): Promise<void> {
  const { db } = assertConfigured()
  const batch = writeBatch(db)
  orderedIds.forEach((id, index) => {
    batch.update(doc(db, ITINERARY_COL, id), { order: index })
  })
  await batch.commit()
}
