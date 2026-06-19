import { motion } from 'framer-motion'
import { Card } from '../ui/Card.tsx'
import { Skeleton } from '../ui/Skeleton.tsx'
import { formatPHP, getDateLabel } from '../../lib/utils.ts'
import type { Expense } from '../../lib/database.types'

interface RecentTransactionsProps {
  expenses: Expense[]
  loading?: boolean
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
}

const itemVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 300, damping: 25 } },
}

export function RecentTransactions({ expenses, loading }: RecentTransactionsProps) {
  if (loading) {
    return (
      <Card>
        <Skeleton className="h-5 w-36 mb-4" />
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-14 w-full rounded-2xl" />
          ))}
        </div>
      </Card>
    )
  }

  const recent = expenses.slice(0, 6)

  return (
    <Card>
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-sm font-semibold text-sw-text">Recent Transactions</h3>
        <span className="text-[11px] text-sw-muted font-medium">{expenses.length} total</span>
      </div>
      {recent.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-3xl mb-2">🧾</p>
          <p className="text-sm text-sw-muted">No transactions yet. Start logging!</p>
        </div>
      ) : (
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-1">
          {recent.map(exp => (
            <motion.div
              key={exp.id}
              variants={itemVariants}
              whileHover={{ x: 4, backgroundColor: 'var(--sw-surface)' }}
              className="flex items-center justify-between py-3 px-3 rounded-2xl transition-colors duration-150"
            >
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <div className="w-10 h-10 rounded-2xl bg-sw-surface/60 flex items-center justify-center text-lg flex-shrink-0">
                  {getCategoryEmoji(exp.merchant)}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-sw-text truncate">{exp.merchant}</p>
                  <p className="text-[11px] text-sw-muted">{getDateLabel(exp.date)}</p>
                </div>
              </div>
              <span className="text-sm font-semibold text-sw-danger tabular-nums ml-3">
                -{formatPHP(Number(exp.amount))}
              </span>
            </motion.div>
          ))}
        </motion.div>
      )}
    </Card>
  )
}

function getCategoryEmoji(merchant: string): string {
  const m = merchant.toLowerCase()
  if (m.includes('mcdo') || m.includes('jollibee') || m.includes('chowking') || m.includes('food')) return '🍔'
  if (m.includes('grab') || m.includes('jeep') || m.includes('mrt') || m.includes('transport')) return '🚗'
  if (m.includes('globe') || m.includes('smart') || m.includes('pldt') || m.includes('internet')) return '📱'
  if (m.includes('meralco') || m.includes('water') || m.includes('utility')) return '💡'
  if (m.includes('sm') || m.includes('robinsons') || m.includes('mall') || m.includes('shopping')) return '🛍️'
  if (m.includes('watsons') || m.includes('mercury') || m.includes('hospital') || m.includes('health')) return '💊'
  if (m.includes('netflix') || m.includes('spotify') || m.includes('game') || m.includes('entertainment')) return '🎮'
  return '💰'
}
