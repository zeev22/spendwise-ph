import { useState } from 'react'
import { motion } from 'framer-motion'
import { Pencil, Repeat, Trash2 } from 'lucide-react'
import { Card } from '../ui/Card.tsx'
import { Badge } from '../ui/Badge.tsx'
import { ConfirmDialog } from '../ui/ConfirmDialog.tsx'
import { formatPHP, getDateLabel } from '../../lib/utils.ts'
import type { Expense, Category } from '../../lib/database.types'

interface ExpenseCardProps {
  expense: Expense
  categories: Category[]
  onEdit: (expense: Expense) => void
  onDelete: (id: string) => Promise<void>
}

export function ExpenseCard({ expense, categories, onEdit, onDelete }: ExpenseCardProps) {
  const [deleting, setDeleting] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  const category = categories.find(c => c.id === expense.category_id)

  return (
    <>
      <motion.div
        layout
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, x: -100, height: 0 }}
      >
        <Card className="flex-col md:flex-row md:items-center gap-3">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0"
              style={{ backgroundColor: category?.color ? `${category.color}20` : 'var(--sw-border)' }}
            >
              {category?.icon || '💰'}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-sw-text truncate">{expense.merchant}</p>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-xs text-sw-muted">{getDateLabel(expense.date)}</span>
                <Badge variant="default">{category?.name || 'Uncategorized'}</Badge>
                {expense.is_recurring && <Repeat size={12} className="text-sw-accent" />}
              </div>
              {expense.description && (
                <p className="text-xs text-sw-faint mt-0.5 truncate">{expense.description}</p>
              )}
            </div>
          </div>
          <div className="flex items-center justify-between md:justify-end gap-3 mt-2 md:mt-0">
            <span className="text-base font-bold text-sw-danger tabular-nums">
              -{formatPHP(Number(expense.amount))}
            </span>
            <div className="flex items-center gap-1">
              <button
                onClick={() => onEdit(expense)}
                className="p-2 rounded-lg text-sw-muted hover:text-sw-text hover:bg-sw-surface transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
              >
                <Pencil size={16} />
              </button>
              <button
                onClick={() => setShowConfirm(true)}
                disabled={deleting}
                className="p-2 rounded-lg text-sw-muted hover:text-sw-danger hover:bg-sw-danger/10 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        </Card>
      </motion.div>
      <ConfirmDialog
        open={showConfirm}
        onClose={() => setShowConfirm(false)}
        onConfirm={async () => {
          setDeleting(true)
          await onDelete(expense.id)
          setDeleting(false)
          setShowConfirm(false)
        }}
        title="Delete Expense"
        message={`Are you sure you want to delete "${expense.merchant}"?`}
        loading={deleting}
      />
    </>
  )
}
