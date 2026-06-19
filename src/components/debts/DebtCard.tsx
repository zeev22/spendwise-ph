import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Pencil, Trash2 } from 'lucide-react'
import { Card } from '../ui/Card.tsx'
import { Badge } from '../ui/Badge.tsx'
import { ConfirmDialog } from '../ui/ConfirmDialog.tsx'
import { ProgressBar } from '../ui/ProgressBar.tsx'
import { formatPHP, formatDate, getDebtStatus } from '../../lib/utils.ts'
import { cn } from '../../lib/utils.ts'
import type { Debt } from '../../lib/database.types'

interface DebtCardProps {
  debt: Debt
  onMarkPaid: (id: string) => Promise<unknown>
  onPartialPayment: (id: string, amount: number) => Promise<unknown>
  onEdit: (debt: Debt) => void
  onDelete: (id: string) => Promise<void>
  index: number
}

export function DebtCard({ debt, onMarkPaid, onPartialPayment, onEdit, onDelete, index }: DebtCardProps) {
  const [marking, setMarking] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  const status = getDebtStatus(debt.due_date)
  const isPaid = debt.status === 'paid'
  const isPartial = debt.status === 'partial'
  const pctPaid = isPartial ? Math.round((Number(debt.amount_paid) / Number(debt.total_amount)) * 100) : 0
  const remaining = Number(debt.total_amount) - Number(debt.amount_paid)

  const borderColor = {
    overdue: 'border-sw-danger',
    this_month: 'border-sw-warning',
    upcoming: 'border-sw-accent',
    paid: 'border-sw-success',
  }[isPaid ? 'paid' : status]

  const statusVariant = {
    overdue: 'danger',
    this_month: 'warning',
    upcoming: 'default',
  }[status] || 'default'

  const statusLabel = {
    overdue: 'Overdue',
    this_month: 'This Month',
    upcoming: 'Upcoming',
  }[status] || 'Upcoming'

  const dotColor = {
    overdue: 'bg-sw-danger',
    this_month: 'bg-sw-warning',
    upcoming: 'bg-sw-accent',
  }[status] || 'bg-sw-accent'

  return (
    <>
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 100, height: 0 }}
        transition={{ duration: 0.3, delay: index * 0.06 }}
        layout
      >
        <Card className={cn('border-l-4', borderColor, isPaid && 'opacity-60')} hover>
          <div className="flex-col md:flex-row md:items-center gap-3">
            {/* Desktop: horizontal layout */}
            <div className="hidden md:flex items-center gap-3 flex-1 min-w-0">
              <div className={cn('w-2.5 h-2.5 rounded-full shrink-0', isPaid ? 'bg-sw-success' : dotColor)} />
              <div className="min-w-0 flex-1">
                <p className={cn('text-sm font-semibold text-sw-text truncate', isPaid && 'line-through opacity-70')}>
                  {debt.creditor_name}
                </p>
              </div>
              <Badge variant={isPaid ? 'success' : statusVariant as 'danger' | 'warning' | 'default'}>
                {isPaid ? 'Paid' : statusLabel}
              </Badge>
              <span className="text-xs text-sw-muted whitespace-nowrap">{formatDate(debt.due_date)}</span>
              <span className={cn('text-sm font-bold tabular-nums whitespace-nowrap', isPaid ? 'line-through text-sw-muted' : 'text-sw-text')}>
                {formatPHP(Number(debt.total_amount))}
              </span>
            </div>

            {/* Mobile: stacked layout */}
            <div className="flex md:hidden items-start justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <div className={cn('w-2.5 h-2.5 rounded-full shrink-0 mt-1', isPaid ? 'bg-sw-success' : dotColor)} />
                <div className="min-w-0">
                  <p className={cn('text-sm font-semibold text-sw-text truncate', isPaid && 'line-through opacity-70')}>
                    {debt.creditor_name}
                  </p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs text-sw-muted">{formatDate(debt.due_date)}</span>
                    <Badge variant={isPaid ? 'success' : statusVariant as 'danger' | 'warning' | 'default'}>
                      {isPaid ? 'Paid' : statusLabel}
                    </Badge>
                  </div>
                </div>
              </div>
              <span className={cn('text-sm font-bold tabular-nums shrink-0', isPaid && 'line-through text-sw-muted')}>
                {formatPHP(Number(debt.total_amount))}
              </span>
            </div>

            {/* Partial progress */}
            {isPartial && (
              <div className="mt-2">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-sw-muted">{formatPHP(Number(debt.amount_paid))} of {formatPHP(Number(debt.total_amount))}</span>
                  <span className="text-xs font-semibold text-sw-accent">{pctPaid}%</span>
                </div>
                <ProgressBar percentage={pctPaid} color="#9B7FB6" />
              </div>
            )}
          </div>

          {/* Actions */}
          {!isPaid && (
            <div className="flex items-center gap-2 mt-3 pt-3 border-t border-sw-border">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                disabled={marking}
                onClick={async () => {
                  setMarking(true)
                  await onMarkPaid(debt.id)
                  setMarking(false)
                }}
                className="flex items-center gap-1.5 py-2 px-3 rounded-xl bg-sw-success/15 text-sw-success text-xs font-semibold min-h-[44px]"
              >
                <Check size={14} />
                {marking ? '...' : 'Paid'}
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onPartialPayment(debt.id, Math.min(remaining, Math.ceil(Number(debt.total_amount) * 0.5)))}
                className="flex items-center gap-1.5 py-2 px-3 rounded-xl bg-sw-warning/15 text-sw-warning text-xs font-semibold min-h-[44px]"
              >
                Partial
              </motion.button>
              <div className="flex-1" />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onEdit(debt)}
                className="p-2 rounded-lg text-sw-muted hover:text-sw-text hover:bg-sw-surface transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
              >
                <Pencil size={16} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowConfirm(true)}
                className="p-2 rounded-lg text-sw-muted hover:text-sw-danger hover:bg-sw-danger/10 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
              >
                <Trash2 size={16} />
              </motion.button>
            </div>
          )}
        </Card>
      </motion.div>

      <ConfirmDialog
        open={showConfirm}
        onClose={() => setShowConfirm(false)}
        onConfirm={async () => {
          await onDelete(debt.id)
          setShowConfirm(false)
        }}
        title="Delete Debt"
        message={`Are you sure you want to delete "${debt.creditor_name}"?`}
      />
    </>
  )
}
