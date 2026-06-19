import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { Card } from '../ui/Card.tsx'
import { Badge } from '../ui/Badge.tsx'
import { formatPHP, getNextRecurringDate } from '../../lib/utils.ts'
import type { Debt } from '../../lib/database.types'

interface RecurringDebtsSectionProps {
  debts: Debt[]
}

export function RecurringDebtsSection({ debts }: RecurringDebtsSectionProps) {
  const [open, setOpen] = useState(false)
  const recurring = debts.filter(d => d.is_recurring && d.status !== 'paid')

  if (recurring.length === 0) return null

  return (
    <Card>
      <motion.button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full min-h-[44px]"
        whileTap={{ scale: 0.99 }}
      >
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-sw-text">Recurring Debts</span>
          <Badge variant="default">{recurring.length}</Badge>
        </div>
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronDown size={18} className="text-sw-muted" />
        </motion.div>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="space-y-3 mt-4 pt-4 border-t border-sw-border">
              {recurring.map((debt, i) => {
                const nextDate = debt.recurring_day ? getNextRecurringDate(debt.recurring_day) : null
                return (
                  <motion.div
                    key={debt.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center justify-between py-2 border-b border-sw-border last:border-0"
                  >
                    <div>
                      <p className="text-sm font-medium text-sw-text">{debt.creditor_name}</p>
                      <p className="text-xs text-sw-muted">
                        {nextDate ? `Next: ${nextDate.toLocaleDateString('en-PH', { month: 'short', day: 'numeric' })}` : '—'}
                      </p>
                    </div>
                    <span className="text-sm font-bold text-sw-text tabular-nums">
                      {formatPHP(Number(debt.total_amount) - Number(debt.amount_paid))}
                    </span>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  )
}
