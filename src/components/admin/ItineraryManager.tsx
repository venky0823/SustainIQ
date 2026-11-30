import { useState, type FormEvent } from 'react'
import {
  addItineraryItem,
  deleteItineraryItem,
  reorderItineraryItems,
  updateItineraryItem,
} from '../../firebase/services'
import { useAchievementToast } from '../../hooks/useAchievementToast'
import type {
  ItineraryIconId,
  ItineraryItem,
  ItineraryStatusOverride,
} from '../../types/craftsite'
import { ITINERARY_ICON_OPTIONS } from '../../utils/schedule'
import { MinecraftItemIcon } from '../MinecraftIcons'
import { PixelButton } from '../PixelButton'

interface ItineraryManagerProps {
  items: ItineraryItem[]
  loading: boolean
  onClickSfx: () => void
}

export function ItineraryManager({ items, loading, onClickSfx }: ItineraryManagerProps) {
  const { showAchievement } = useAchievementToast()

  const [editingId, setEditingId] = useState<string | null>(null)
  const [time, setTime] = useState('12:00')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [icon, setIcon] = useState<ItineraryIconId>('diamond')
  const [statusOverride, setStatusOverride] = useState<ItineraryStatusOverride>('auto')
  const [saving, setSaving] = useState(false)
  const [draggedId, setDraggedId] = useState<string | null>(null)

  const resetForm = () => {
    setEditingId(null)
    setTime('12:00')
    setTitle('')
    setDescription('')
    setIcon('diamond')
    setStatusOverride('auto')
  }

  const startEdit = (item: ItineraryItem) => {
    setEditingId(item.id)
    setTime(item.time)
    setTitle(item.title)
    setDescription(item.description || '')
    setIcon(item.icon)
    setStatusOverride(item.statusOverride)
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return
    setSaving(true)
    try {
      if (editingId) {
        await updateItineraryItem(editingId, {
          time: time.trim() || '12:00',
          title: title.trim(),
          description: description.trim(),
          icon,
          statusOverride,
        })
        showAchievement('Schedule saved', { icon: 'book' })
      } else {
        await addItineraryItem({
          time: time.trim() || '12:00',
          title: title.trim(),
          description: description.trim(),
          icon,
          statusOverride,
          order: items.length,
        })
        showAchievement('Schedule saved', { icon: 'book' })
      }
      resetForm()
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to save schedule item'
      showAchievement(msg, { title: 'Save Error', icon: 'tnt' })
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (item: ItineraryItem) => {
    if (!window.confirm(`Delete "${item.title}"?`)) return
    try {
      await deleteItineraryItem(item.id)
      if (editingId === item.id) resetForm()
      showAchievement('Quest removed from schedule', { icon: 'pickaxe' })
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to delete item'
      showAchievement(msg, { title: 'Delete Error', icon: 'tnt' })
    }
  }

  const moveOrder = async (fromIndex: number, toIndex: number) => {
    if (fromIndex === toIndex || toIndex < 0 || toIndex >= items.length) return
    const next = [...items]
    const [moved] = next.splice(fromIndex, 1)
    next.splice(toIndex, 0, moved)
    try {
      await reorderItineraryItems(next.map((i) => i.id))
      showAchievement('Schedule saved', { icon: 'compass' })
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to reorder'
      showAchievement(msg, { title: 'Reorder Error', icon: 'tnt' })
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      {/* Add / Edit Quest Form */}
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-5 mc-gui-window p-4 space-y-4"
      >
        <div className="flex items-center justify-between border-b-2 border-[#555555] pb-2">
          <h3 className="font-pixel text-xs text-[#1f1f1f]">
            {editingId ? 'EDIT SCHEDULE ITEM' : 'ADD SCHEDULE ITEM'}
          </h3>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                onClickSfx()
                resetForm()
              }}
              className="font-pixel text-[9px] text-[#b91c1c] underline cursor-pointer"
            >
              CANCEL
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="sched-time" className="block font-pixel text-[9px] text-[#333333] mb-1">
              TIME (24H HH:MM)
            </label>
            <input
              id="sched-time"
              type="time"
              required
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="mc-input w-full px-2.5 py-2 font-vt text-xl"
            />
          </div>

          <div>
            <label htmlFor="sched-status" className="block font-pixel text-[9px] text-[#333333] mb-1">
              HIGHLIGHT MODE
            </label>
            <select
              id="sched-status"
              value={statusOverride}
              onChange={(e) => setStatusOverride(e.target.value as ItineraryStatusOverride)}
              className="mc-input w-full px-2.5 py-2 font-vt text-xl"
            >
              <option value="auto">Auto (By Clock)</option>
              <option value="current">Force: Happening Now</option>
              <option value="completed">Force: Finished</option>
              <option value="upcoming">Force: Upcoming</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="sched-title" className="block font-pixel text-[9px] text-[#333333] mb-1">
            TITLE
          </label>
          <input
            id="sched-title"
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Nether Portal Ceremony"
            className="mc-input w-full px-3 py-2 font-vt text-2xl"
          />
        </div>

        <div>
          <label htmlFor="sched-desc" className="block font-pixel text-[9px] text-[#333333] mb-1">
            DESCRIPTION (OPTIONAL)
          </label>
          <textarea
            id="sched-desc"
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Details shown on the timeline..."
            className="mc-input w-full px-3 py-2 font-vt text-xl"
          />
        </div>

        {/* Minecraft Icon Picker */}
        <div>
          <span className="block font-pixel text-[9px] text-[#333333] mb-2">
            MINECRAFT ITEM ICON
          </span>
          <div className="grid grid-cols-5 gap-1.5 bg-[#242428] p-2 border-3 border-[#181818]">
            {ITINERARY_ICON_OPTIONS.map((opt) => {
              const selected = icon === opt.id
              return (
                <button
                  key={opt.id}
                  type="button"
                  title={opt.label}
                  aria-label={opt.label}
                  aria-pressed={selected}
                  onClick={() => {
                    onClickSfx()
                    setIcon(opt.id)
                  }}
                  className={`p-2 flex items-center justify-center border-2 cursor-pointer transition-transform ${
                    selected
                      ? 'bg-[#5da130] border-[#fcdb05] scale-105'
                      : 'bg-[#7f7f7f] border-[#181818] hover:bg-[#999999]'
                  }`}
                >
                  <MinecraftItemIcon id={opt.id} size={24} />
                </button>
              )
            })}
          </div>
        </div>

        <PixelButton
          type="submit"
          variant="grass"
          disabled={saving}
          onSoundClick={onClickSfx}
          className="w-full py-3"
        >
          {saving ? 'SAVING...' : editingId ? '✓ UPDATE QUEST' : '+ ADD TO SCHEDULE'}
        </PixelButton>
      </form>

      {/* Reorderable Schedule List */}
      <div className="lg:col-span-7 space-y-3">
        <div className="mc-gui-window-dark px-4 py-2.5 flex items-center justify-between">
          <span className="font-pixel text-xs text-[#FCDB05]">
            LIVE ITINERARY ({items.length})
          </span>
          <span className="font-vt text-lg text-zinc-300">
            Drag items or use ▲ / ▼ to reorder
          </span>
        </div>

        {loading ? (
          <p className="font-pixel text-xs text-zinc-300 animate-pulse">LOADING SCHEDULE...</p>
        ) : items.length === 0 ? (
          <div className="mc-gui-inset p-6 text-center font-vt text-2xl text-zinc-300">
            No schedule items yet. Add your first quest on the left!
          </div>
        ) : (
          <div className="space-y-2.5">
            {items.map((item, idx) => (
              <div
                key={item.id}
                draggable
                onDragStart={() => setDraggedId(item.id)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (!draggedId || draggedId === item.id) return
                  const fromIdx = items.findIndex((i) => i.id === draggedId)
                  moveOrder(fromIdx, idx)
                  setDraggedId(null)
                }}
                className={`mc-gui-window p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  draggedId === item.id ? 'opacity-60' : ''
                }`}
              >
                <div className="flex items-start gap-3 min-w-0">
                  <span
                    className="font-pixel text-xs text-[#454545] cursor-grab select-none pt-2"
                    aria-hidden="true"
                  >
                    ⋮⋮
                  </span>
                  <div className="mc-inv-slot p-1.5 shrink-0">
                    <MinecraftItemIcon id={item.icon} size={26} />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-pixel text-[10px] text-[#3b6b1c]">
                        {item.time}
                      </span>
                      <span className="font-pixel text-[9px] px-1.5 py-0.5 bg-[#2f2f33] text-zinc-200">
                        {item.statusOverride.toUpperCase()}
                      </span>
                    </div>
                    <p className="font-pixel text-xs text-[#1f1f1f] mt-1 truncate">
                      {item.title}
                    </p>
                    {item.description && (
                      <p className="font-vt text-lg text-[#444444] leading-snug">
                        {item.description}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                  <PixelButton
                    onClick={() => moveOrder(idx, idx - 1)}
                    disabled={idx === 0}
                    onSoundClick={onClickSfx}
                    aria-label="Move item up"
                    className="px-2.5 py-2 text-[10px]"
                  >
                    ▲
                  </PixelButton>
                  <PixelButton
                    onClick={() => moveOrder(idx, idx + 1)}
                    disabled={idx === items.length - 1}
                    onSoundClick={onClickSfx}
                    aria-label="Move item down"
                    className="px-2.5 py-2 text-[10px]"
                  >
                    ▼
                  </PixelButton>
                  <PixelButton
                    variant="gold"
                    onClick={() => startEdit(item)}
                    onSoundClick={onClickSfx}
                    className="px-3 py-2 text-[10px]"
                  >
                    EDIT
                  </PixelButton>
                  <PixelButton
                    variant="redstone"
                    onClick={() => handleDelete(item)}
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
      </div>
    </div>
  )
}
