import { motion } from 'framer-motion'
import { Card } from '../ui/Card.tsx'
import { Skeleton } from '../ui/Skeleton.tsx'
import { Badge } from '../ui/Badge.tsx'
import { formatPHP, getDateLabel, getDebtStatus } from '../../lib/utils.ts'
import type { Debt } from '../../lib/database.types'

interface UpcomingBillsProps {
  debts: Debt[]
  loading?: boolean
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 25 } },
}

export function UpcomingBills({ debts, loading }: UpcomingBillsProps) {
  if (loading) {
    return (
      <Card>
        <Skeleton className="h-5 w-32 mb-4" />
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-14 w-full rounded-2xl" />
          ))}
        </div>
      </Card>
    )
  }

  const upcoming = debts
    .filter(d => d.status !== 'paid')
    .sort((a, b) => new Date(a.due_date).getTime() - new Date(b.due_date).getTime())
    .slice(0, 4)

  return (
    <Card>
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-sm font-semibold text-sw-text">Upcoming Bills</h3>
        {upcoming.length > 0 && (
          <Badge variant="warning">{upcoming.length} pending</Badge>
        )}
      </div>
      {upcoming.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-3xl mb-2">🎉</p>
          <p className="text-sm text-sw-muted">No upcoming bills!</p>
        </div>
      ) : (
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-2">
          {upcoming.map(debt => {
            const status = getDebtStatus(debt.due_date)
            const remaining = Number(debt.total_amount) - Number(debt.amount_paid)
            return (
              <motion.div
                key={debt.id}
                variants={itemVariants}
                whileHover={{ x: 4, backgroundColor: 'var(--sw-surface)' }}
                className="flex items-center justify-between py-3 px-3 rounded-2xl transition-colors duration-150"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-sw-text truncate">{debt.creditor_name}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[11px] text-sw-muted">{getDateLabel(debt.due_date)}</span>
                    <Badge variant={status === 'overdue' ? 'danger' : status === 'this_month' ? 'warning' : 'default'}>
                      {status === 'overdue' ? 'Overdue' : status === 'this_month' ? 'This Month' : 'Upcoming'}
                    </Badge>
                  </div>
                </div>
                <span className="text-sm font-semibold text-sw-text tabular-nums ml-3">
                  {formatPHP(remaining)}
                </span>
              </motion.div>
            )
          })}
        </motion.div>
      )}
    </Card>
  )
}
