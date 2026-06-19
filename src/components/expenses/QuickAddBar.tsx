import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, Settings2, Zap } from 'lucide-react'
import { Card } from '../ui/Card.tsx'
import { useQuickPresets } from '../../hooks/useQuickPresets'
import { CATEGORY_NAME_MAP } from '../../lib/quickPresets'
import type { Category, ExpenseInsert } from '../../lib/database.types'
import toast from 'react-hot-toast'

interface QuickAddBarProps {
  categories: Category[]
  onAdd: (data: ExpenseInsert) => Promise<unknown>
  onOpenSettings?: () => void
}

export function QuickAddBar({ categories, onAdd, onOpenSettings }: QuickAddBarProps) {
  const { presets } = useQuickPresets()
  const [justAdded, setJustAdded] = useState<string | null>(null)

  const resolveCategoryId = (categoryKey: string): string | null => {
    const categoryName = CATEGORY_NAME_MAP[categoryKey]
    if (!categoryName) return null
    const found = categories.find(c => c.name === categoryName)
    return found?.id ?? null
  }

  const handleQuickAdd = async (preset: typeof presets[0]) => {
    const categoryId = resolveCategoryId(preset.categoryId)
    try {
      await onAdd({
        user_id: '', // filled by parent
        amount: preset.amount,
        merchant: preset.merchant,
        category_id: categoryId,
        date: new Date().toISOString().split('T')[0],
        description: null,
        is_recurring: false,
        recurring_day: null,
        receipt_url: null,
      })
      setJustAdded(preset.id)
      toast.success(`${preset.emoji} ${preset.label} ₱${preset.amount} added!`, { duration: 2000 })
      setTimeout(() => setJustAdded(null), 1500)
    } catch {
      toast.error('Failed to add expense')
    }
  }

  return (
    <Card className="relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute -top-6 -right-6 w-20 h-20 rounded-full bg-sw-accent/5 blur-2xl" />

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-sw-accent to-sw-accent-gradient-end flex items-center justify-center shadow-sw-sm">
              <Zap size={14} className="text-white" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-sw-text">Quick Add</h3>
              <p className="text-[11px] text-sw-muted">Tap to log instantly</p>
            </div>
          </div>
          {onOpenSettings && (
            <motion.button
              whileHover={{ scale: 1.05, rotate: 30 }}
              whileTap={{ scale: 0.95 }}
              onClick={onOpenSettings}
              className="p-2 rounded-xl text-sw-muted hover:text-sw-text hover:bg-sw-surface/60 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
            >
              <Settings2 size={16} />
            </motion.button>
          )}
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          <AnimatePresence>
            {presets.map((preset) => (
              <motion.button
                key={preset.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.92 }}
                transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                onClick={() => handleQuickAdd(preset)}
                className="relative flex flex-col items-center gap-1.5 py-3 px-2 rounded-2xl border border-sw-border/50 bg-sw-surface/30 hover:bg-sw-surface/60 hover:border-sw-border-strong transition-all duration-200 min-h-[80px] group"
              >
                <AnimatePresence mode="wait">
                  {justAdded === preset.id ? (
                    <motion.div
                      key="check"
                      initial={{ scale: 0, rotate: -90 }}
                      animate={{ scale: 1, rotate: 0 }}
                      exit={{ scale: 0 }}
                      className="w-8 h-8 rounded-full bg-sw-success flex items-center justify-center absolute inset-0 m-auto"
                    >
                      <Check size={16} className="text-white" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="content"
                      exit={{ scale: 0 }}
                      className="flex flex-col items-center gap-1.5"
                    >
                      <span className="text-xl">{preset.emoji}</span>
                      <span className="text-[11px] font-medium text-sw-text leading-tight">{preset.label}</span>
                      <span className="text-[10px] font-semibold text-sw-muted">₱{preset.amount}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Hover glow */}
                <div className="absolute inset-0 rounded-2xl bg-sw-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </Card>
  )
}
