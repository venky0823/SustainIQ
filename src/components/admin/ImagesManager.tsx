import { useRef, useState, type DragEvent } from 'react'
import {
  deleteShowcaseImage,
  reorderShowcaseImages,
  updateShowcaseImage,
  uploadShowcaseImages,
} from '../../firebase/services'
import { useAchievementToast } from '../../hooks/useAchievementToast'
import type { ShowcaseImage } from '../../types/craftsite'
import { MinecraftItemIcon } from '../MinecraftIcons'
import { PixelButton } from '../PixelButton'

interface ImagesManagerProps {
  images: ShowcaseImage[]
  loading: boolean
  onClickSfx: () => void
}

export function ImagesManager({ images, loading, onClickSfx }: ImagesManagerProps) {
  const { showAchievement } = useAchievementToast()
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  const [isDraggingFiles, setIsDraggingFiles] = useState(false)
  const [uploadProgress, setUploadProgress] = useState<number | null>(null)
  const [draggedId, setDraggedId] = useState<string | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [draftCaptions, setDraftCaptions] = useState<Record<string, string>>({})
  const [draftAlts, setDraftAlts] = useState<Record<string, string>>({})
  const [busyId, setBusyId] = useState<string | null>(null)

  const handleFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return
    const validFiles = Array.from(fileList).filter((f) => f.type.startsWith('image/'))
    if (validFiles.length === 0) {
      showAchievement('Only image files are supported', {
        title: 'Invalid Block!',
        icon: 'tnt',
      })
      return
    }

    setUploadProgress(0)
    try {
      await uploadShowcaseImages(validFiles, images.length, (pct) => setUploadProgress(pct))
      showAchievement(`Uploaded ${validFiles.length} image(s)`, {
        icon: 'diamond',
      })
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Upload failed'
      showAchievement(msg, { title: 'Upload Error', icon: 'tnt' })
    } finally {
      setUploadProgress(null)
      if (fileInputRef.current) fileInputRef.current.value = ''
    }
  }

  const handleFileDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDraggingFiles(false)
    handleFiles(e.dataTransfer.files)
  }

  const handleSaveMeta = async (img: ShowcaseImage) => {
    setBusyId(img.id)
    try {
      await updateShowcaseImage(img.id, {
        caption: draftCaptions[img.id] ?? img.caption,
        alt: draftAlts[img.id] ?? img.alt,
      })
      showAchievement('Image caption saved', { icon: 'book' })
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to save caption'
      showAchievement(msg, { title: 'Save Error', icon: 'tnt' })
    } finally {
      setBusyId(null)
    }
  }

  const handleDelete = async (img: ShowcaseImage) => {
    if (!window.confirm(`Delete "${img.caption || 'this image'}"?`)) return
    setBusyId(img.id)
    try {
      await deleteShowcaseImage(img)
      showAchievement('Image removed from showcase', { icon: 'pickaxe' })
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Delete failed'
      showAchievement(msg, { title: 'Delete Error', icon: 'tnt' })
    } finally {
      setBusyId(null)
    }
  }

  const moveOrder = async (fromIndex: number, toIndex: number) => {
    if (fromIndex === toIndex || toIndex < 0 || toIndex >= images.length) return
    const next = [...images]
    const [moved] = next.splice(fromIndex, 1)
    next.splice(toIndex, 0, moved)
    try {
      await reorderShowcaseImages(next.map((i) => i.id))
      showAchievement('Showcase order saved', { icon: 'compass' })
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Reorder failed'
      showAchievement(msg, { title: 'Reorder Error', icon: 'tnt' })
    }
  }

  return (
    <div className="space-y-5">
      {/* Drag & Drop Multi-Image Uploader */}
      <div
        onDragOver={(e) => {
          e.preventDefault()
          setIsDraggingFiles(true)
        }}
        onDragLeave={() => setIsDraggingFiles(false)}
        onDrop={handleFileDrop}
        className={`mc-gui-inset p-6 text-center transition-colors border-dashed border-4 ${
          isDraggingFiles ? 'border-[#75c63e] bg-[#21331a]' : 'border-[#66666e]'
        }`}
      >
        <div className="flex flex-col items-center gap-3">
          <MinecraftItemIcon id="chest" size={38} />
          <p className="font-pixel text-xs text-[#FCDB05]">
            DRAG &amp; DROP MULTIPLE IMAGES HERE
          </p>
          <p className="font-vt text-xl text-zinc-300">
            PNG, JPG, WebP, or GIF — uploaded directly to Firebase Storage and synced live.
          </p>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={(e) => handleFiles(e.target.files)}
          />

          <PixelButton
            variant="grass"
            disabled={uploadProgress !== null}
            onClick={() => fileInputRef.current?.click()}
            onSoundClick={onClickSfx}
          >
            {uploadProgress !== null ? `UPLOADING ${uploadProgress}%...` : '+ SELECT IMAGES'}
          </PixelButton>

          {uploadProgress !== null && (
            <div className="w-full max-w-md xp-bar-track h-4 mt-1 overflow-hidden">
              <div className="xp-bar-fill h-full" style={{ width: `${uploadProgress}%` }} />
            </div>
          )}
        </div>
      </div>

      {/* Uploaded Images List */}
      {loading ? (
        <p className="font-pixel text-xs text-zinc-300 animate-pulse">LOADING IMAGES...</p>
      ) : images.length === 0 ? (
        <div className="mc-gui-inset p-6 text-center text-zinc-300 font-vt text-2xl">
          No images uploaded yet. Drop images above to populate the public showcase!
        </div>
      ) : (
        <div className="space-y-3">
          <p className="font-vt text-xl text-zinc-300">
            Drag cards (or use ▲ / ▼) to reorder slides. Edits sync to all visitors immediately.
          </p>

          {images.map((img, index) => (
            <div
              key={img.id}
              draggable
              onDragStart={() => setDraggedId(img.id)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => {
                if (!draggedId || draggedId === img.id) return
                const fromIdx = images.findIndex((i) => i.id === draggedId)
                moveOrder(fromIdx, index)
                setDraggedId(null)
              }}
              className={`mc-gui-window p-3 flex flex-col md:flex-row gap-3 items-stretch md:items-center ${
                draggedId === img.id ? 'opacity-60' : ''
              }`}
            >
              {/* Drag Handle & Thumbnail Preview */}
              <div className="flex items-center gap-3 shrink-0">
                <span
                  title="Drag to reorder"
                  className="font-pixel text-xs text-[#454545] cursor-grab select-none px-1"
                  aria-hidden="true"
                >
                  ⋮⋮
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onClickSfx()
                    setPreviewUrl(img.url)
                  }}
                  className="w-28 h-18 border-3 border-[#181818] overflow-hidden cursor-zoom-in shrink-0 bg-black"
                  aria-label={`Preview ${img.caption || 'image'}`}
                >
                  <img
                    src={img.url}
                    alt={img.alt || img.caption}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </button>
              </div>

              {/* Caption & Alt Inputs */}
              <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div>
                  <label className="block font-pixel text-[9px] text-[#333333] mb-1">
                    CAPTION
                  </label>
                  <input
                    type="text"
                    value={draftCaptions[img.id] ?? img.caption}
                    onChange={(e) =>
                      setDraftCaptions((prev) => ({ ...prev, [img.id]: e.target.value }))
                    }
                    placeholder="Slide caption..."
                    className="mc-input w-full px-2.5 py-1.5 font-vt text-xl"
                  />
                </div>
                <div>
                  <label className="block font-pixel text-[9px] text-[#333333] mb-1">
                    ALT TEXT (ACCESSIBILITY)
                  </label>
                  <input
                    type="text"
                    value={draftAlts[img.id] ?? img.alt}
                    onChange={(e) =>
                      setDraftAlts((prev) => ({ ...prev, [img.id]: e.target.value }))
                    }
                    placeholder="Describe the image..."
                    className="mc-input w-full px-2.5 py-1.5 font-vt text-xl"
                  />
                </div>
              </div>

              {/* Row Actions */}
              <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                <PixelButton
                  onClick={() => moveOrder(index, index - 1)}
                  disabled={index === 0}
                  onSoundClick={onClickSfx}
                  aria-label="Move image up"
                  className="px-2.5 py-2 text-[10px]"
                >
                  ▲
                </PixelButton>
                <PixelButton
                  onClick={() => moveOrder(index, index + 1)}
                  disabled={index === images.length - 1}
                  onSoundClick={onClickSfx}
                  aria-label="Move image down"
                  className="px-2.5 py-2 text-[10px]"
                >
                  ▼
                </PixelButton>
                <PixelButton
                  variant="grass"
                  disabled={busyId === img.id}
                  onClick={() => handleSaveMeta(img)}
                  onSoundClick={onClickSfx}
                  className="px-3 py-2 text-[10px]"
                >
                  SAVE
                </PixelButton>
                <PixelButton
                  variant="redstone"
                  disabled={busyId === img.id}
                  onClick={() => handleDelete(img)}
                  onSoundClick={onClickSfx}
                  className="px-3 py-2 text-[10px]"
                >
                  DEL
                </PixelButton>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Preview Modal */}
      {previewUrl && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[160] bg-black/85 flex items-center justify-center p-4"
          onClick={() => setPreviewUrl(null)}
        >
          <div
            className="mc-gui-window-dark max-w-4xl w-full p-3 space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-end">
              <PixelButton
                variant="redstone"
                onClick={() => setPreviewUrl(null)}
                onSoundClick={onClickSfx}
              >
                ✕ CLOSE
              </PixelButton>
            </div>
            <img
              src={previewUrl}
              alt="Admin full preview"
              className="w-full max-h-[75vh] object-contain bg-black border-2 border-[#181818]"
            />
          </div>
        </div>
      )}
    </div>
  )
}
