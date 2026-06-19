import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Pencil, RotateCcw, Save, X } from 'lucide-react'
import { Button } from '../ui/Button.tsx'
import { useQuickPresets } from '../../hooks/useQuickPresets'
import type { QuickPreset } from '../../lib/quickPresets'

interface QuickAddSettingsProps {
  open: boolean
  onClose: () => void
}

const EMOJI_OPTIONS = ['☕', '🍱', '🍟', '🚗', '📱', '🛍️', '💊', '🎮', '🍔', '🚕', '💡', '🛒', '🎬', '👕', '🏠', '✈️']

export function QuickAddSettings({ open, onClose }: QuickAddSettingsProps) {
  const { presets, updatePreset, resetPresets } = useQuickPresets()
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editLabel, setEditLabel] = useState('')
  const [editAmount, setEditAmount] = useState('')
  const [editEmoji, setEditEmoji] = useState('')
  const [editMerchant, setEditMerchant] = useState('')
  const [showEmojiPicker, setShowEmojiPicker] = useState<string | null>(null)

  const startEdit = (preset: QuickPreset) => {
    setEditingId(preset.id)
    setEditLabel(preset.label)
    setEditAmount(preset.amount.toString())
    setEditEmoji(preset.emoji)
    setEditMerchant(preset.merchant)
    setShowEmojiPicker(null)
  }

  const saveEdit = () => {
    if (!editingId) return
    const amount = parseFloat(editAmount)
    if (!amount || amount <= 0) return
    updatePreset(editingId, {
      label: editLabel.trim() || 'Expense',
      amount,
      emoji: editEmoji || '💰',
      merchant: editMerchant.trim() || 'Expense',
    })
    setEditingId(null)
    setShowEmojiPicker(null)
  }

  const cancelEdit = () => {
    setEditingId(null)
    setShowEmojiPicker(null)
  }

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ y: 60, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 60, opacity: 0, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-md glass-strong rounded-[28px] border border-sw-border/50 shadow-sw-lg max-h-[85vh] overflow-y-auto"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 pb-3">
              <div>
                <h3 className="text-lg font-semibold text-sw-text">Quick Add Presets</h3>
                <p className="text-xs text-sw-muted mt-0.5">Customize your one-tap expenses</p>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-xl text-sw-muted hover:text-sw-text hover:bg-sw-surface/60 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
              >
                <X size={18} />
              </button>
            </div>

            {/* Presets List */}
            <div className="px-5 pb-2 space-y-2">
              <AnimatePresence>
                {presets.map((preset) => (
                  <motion.div
                    key={preset.id}
                    layout
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, height: 0 }}
                    className="rounded-2xl border border-sw-border/50 bg-sw-surface/30 overflow-hidden"
                  >
                    {editingId === preset.id ? (
                      /* Edit Mode */
                      <div className="p-3 space-y-3">
                        <div className="flex items-center gap-3">
                          {/* Emoji picker trigger */}
                          <button
                            onClick={() => setShowEmojiPicker(showEmojiPicker === preset.id ? null : preset.id)}
                            className="w-12 h-12 rounded-xl bg-sw-surface/60 border border-sw-border flex items-center justify-center text-2xl hover:border-sw-border-strong transition-colors flex-shrink-0"
                          >
                            {editEmoji}
                          </button>
                          <div className="flex-1 space-y-2">
                            <input
                              type="text"
                              value={editLabel}
                              onChange={e => setEditLabel(e.target.value)}
                              placeholder="Label"
                              className="w-full px-3 py-1.5 rounded-xl border bg-sw-card-solid/80 text-sw-text text-sm border-sw-border focus:border-sw-accent focus:ring-1 focus:ring-sw-accent/10 outline-none"
                            />
                            <div className="flex gap-2">
                              <div className="flex-1">
                                <input
                                  type="number"
                                  value={editAmount}
                                  onChange={e => setEditAmount(e.target.value)}
                                  placeholder="Amount"
                                  className="w-full px-3 py-1.5 rounded-xl border bg-sw-card-solid/80 text-sw-text text-sm border-sw-border focus:border-sw-accent focus:ring-1 focus:ring-sw-accent/10 outline-none"
                                />
                              </div>
                              <div className="flex-1">
                                <input
                                  type="text"
                                  value={editMerchant}
                                  onChange={e => setEditMerchant(e.target.value)}
                                  placeholder="Merchant"
                                  className="w-full px-3 py-1.5 rounded-xl border bg-sw-card-solid/80 text-sw-text text-sm border-sw-border focus:border-sw-accent focus:ring-1 focus:ring-sw-accent/10 outline-none"
                                />
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Emoji picker */}
                        <AnimatePresence>
                          {showEmojiPicker === preset.id && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="grid grid-cols-8 gap-1 p-2 rounded-xl bg-sw-surface/40">
                                {EMOJI_OPTIONS.map(emoji => (
                                  <button
                                    key={emoji}
                                    onClick={() => { setEditEmoji(emoji); setShowEmojiPicker(null) }}
                                    className={`w-8 h-8 rounded-lg flex items-center justify-center text-lg hover:bg-sw-surface transition-colors ${
                                      editEmoji === emoji ? 'bg-sw-accent/10 ring-1 ring-sw-accent/30' : ''
                                    }`}
                                  >
                                    {emoji}
                                  </button>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>

                        <div className="flex gap-2">
                          <Button variant="secondary" className="flex-1" size="sm" onClick={cancelEdit}>
                            Cancel
                          </Button>
                          <Button className="flex-1" size="sm" onClick={saveEdit}>
                            <Save size={14} className="mr-1" />
                            Save
                          </Button>
                        </div>
                      </div>
                    ) : (
                      /* View Mode */
                      <div className="flex items-center gap-3 p-3">
                        <div className="w-10 h-10 rounded-xl bg-sw-surface/60 flex items-center justify-center text-xl flex-shrink-0">
                          {preset.emoji}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-sw-text">{preset.label}</p>
                          <p className="text-[11px] text-sw-muted">{preset.merchant} · ₱{preset.amount}</p>
                        </div>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => startEdit(preset)}
                          className="p-2 rounded-xl text-sw-muted hover:text-sw-accent hover:bg-sw-accent/5 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
                        >
                          <Pencil size={14} />
                        </motion.button>
                      </div>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Footer */}
            <div className="p-5 pt-3 flex gap-3">
              <Button
                variant="ghost"
                className="flex-1"
                size="sm"
                onClick={resetPresets}
              >
                <RotateCcw size={14} className="mr-1" />
                Reset Defaults
              </Button>
              <Button className="flex-1" size="sm" onClick={onClose}>
                Done
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
