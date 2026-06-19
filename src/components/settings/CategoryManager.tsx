import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Trash2 } from 'lucide-react'
import { Card } from '../ui/Card.tsx'
import { Button } from '../ui/Button.tsx'
import { Input } from '../ui/Input.tsx'
import { ConfirmDialog } from '../ui/ConfirmDialog.tsx'
import { cn } from '../../lib/utils.ts'
import type { Category, CategoryInsert } from '../../lib/database.types'

interface CategoryManagerProps {
  categories: Category[]
  onAdd: (data: CategoryInsert) => Promise<unknown>
  onDelete: (id: string) => Promise<void>
  userId: string
}

const EMOJI_OPTIONS = ['🍔', '🚗', '💡', '🛍️', '💊', '🎮', '💰', '📚', '🏠', '✈️']
const COLOR_OPTIONS = ['#9B7FB6', '#5BA08A', '#D4956A', '#7BA8D4', '#C97B7B', '#D4B96A', '#8B7BA0', '#3D2D52']

export function CategoryManager({ categories, onAdd, onDelete, userId }: CategoryManagerProps) {
  const [showAdd, setShowAdd] = useState(false)
  const [name, setName] = useState('')
  const [emoji, setEmoji] = useState(EMOJI_OPTIONS[0])
  const [color, setColor] = useState(COLOR_OPTIONS[0])
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const handleAdd = async () => {
    if (!name.trim()) return
    await onAdd({ user_id: userId, name: name.trim(), icon: emoji, color, is_default: false })
    setName('')
    setEmoji(EMOJI_OPTIONS[0])
    setColor(COLOR_OPTIONS[0])
    setShowAdd(false)
  }

  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-sw-text">Categories</h3>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowAdd(!showAdd)}
          className="p-2 rounded-lg bg-sw-accent/15 text-sw-accent min-h-[44px] min-w-[44px] flex items-center justify-center"
        >
          <Plus size={16} />
        </motion.button>
      </div>

      <AnimatePresence>
        {showAdd && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden mb-4"
          >
            <div className="p-3 rounded-xl bg-sw-surface space-y-3">
              <Input label="Name" value={name} onChange={e => setName(e.target.value)} placeholder="Category name" />
              <div>
                <label className="block text-xs font-medium text-sw-muted mb-1.5">Icon</label>
                <div className="flex gap-1 flex-wrap">
                  {EMOJI_OPTIONS.map(e => (
                    <motion.button
                      key={e}
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setEmoji(e)}
                      className={cn(
                        'w-9 h-9 rounded-lg flex items-center justify-center text-lg transition-all',
                        emoji === e ? 'bg-sw-accent/15 ring-2 ring-sw-accent' : 'hover:bg-sw-border',
                      )}
                    >
                      {e}
                    </motion.button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-sw-muted mb-1.5">Color</label>
                <div className="flex gap-2">
                  {COLOR_OPTIONS.map(c => (
                    <motion.button
                      key={c}
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setColor(c)}
                      className={cn(
                        'w-7 h-7 rounded-full border-2 transition-all',
                        color === c ? 'border-sw-text scale-110' : 'border-transparent',
                      )}
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
              </div>
              <Button size="sm" onClick={handleAdd}>Add Category</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="space-y-2">
        <AnimatePresence>
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 100, height: 0 }}
              transition={{ delay: i * 0.03 }}
              className="flex items-center justify-between p-3 rounded-xl border border-sw-border min-h-[44px]"
            >
              <div className="flex items-center gap-3">
                <span className="text-lg">{cat.icon}</span>
                <span className="text-sm font-medium text-sw-text">{cat.name}</span>
                {cat.is_default && (
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-sw-accent/10 text-sw-accent">default</span>
                )}
              </div>
              {!cat.is_default && (
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setDeleteId(cat.id)}
                  className="p-1.5 rounded-lg text-sw-muted hover:text-sw-danger hover:bg-sw-danger/10 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
                >
                  <Trash2 size={14} />
                </motion.button>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <ConfirmDialog
        open={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={async () => {
          if (deleteId) await onDelete(deleteId)
          setDeleteId(null)
        }}
        title="Delete Category"
        message="Are you sure? Expenses in this category will become uncategorized."
      />
    </Card>
  )
}
