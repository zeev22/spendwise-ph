import { motion } from 'framer-motion'
import { AlertTriangle, ArrowRight, ChevronDown, CreditCard } from 'lucide-react'
import { Card } from '../ui/Card.tsx'
import { Badge } from '../ui/Badge.tsx'
import { Skeleton } from '../ui/Skeleton.tsx'
import { formatPHP, getDebtStatus } from '../../lib/utils.ts'
import { Link } from 'react-router-dom'
import type { Debt } from '../../lib/database.types'

interface DebtsMiniCardProps {
  debts: Debt[]
  loading?: boolean
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06, delayChildren: 0.15 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, x: -12 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { type: 'spring', stiffness: 260, damping: 22 },
  },
}

export function DebtsMiniCard({ debts, loading }: DebtsMiniCardProps) {
  if (loading) {
    return (
      <Card glass className="relative overflow-hidden">
        <div className="flex items-center justify-between mb-5">
          <Skeleton className="h-5 w-28" />
          <Skeleton className="h-4 w-16" />
        </div>
        <Skeleton className="h-8 w-36 mb-4" />
        <div className="space-y-3">
          {Array.from({ length: 2 }).map((_, i) => (
            <Skeleton key={i} className="h-14 w-full rounded-2xl" />
          ))}
        </div>
      </Card>
    )
  }

  const activeDebts = debts.filter(d => d.status !== 'paid')
  if (activeDebts.length === 0) return null

  const totalDebt = activeDebts.reduce(
    (sum, d) => sum + Number(d.total_amount) - Number(d.amount_paid),
    0,
  )

  const urgent = activeDebts
    .sort((a, b) => {
      const statusA = getDebtStatus(a.due_date)
      const statusB = getDebtStatus(b.due_date)
      const order = { overdue: 0, this_month: 1, upcoming: 2 }
      return (order[statusA] ?? 2) - (order[statusB] ?? 2)
    })
    .slice(0, 2)

  const overdueCount = urgent.filter(d => getDebtStatus(d.due_date) === 'overdue').length

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: 'spring', stiffness: 200, damping: 22, delay: 0.3 }}
    >
      <Card hover glass className="relative overflow-hidden">
        {/* Background glow accents */}
        <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-sw-danger/6 blur-3xl opacity-40 pointer-events-none" />
        <div className="absolute -bottom-8 -left-8 w-24 h-24 rounded-full bg-sw-accent/5 blur-2xl opacity-30 pointer-events-none" />

        <div className="relative z-10">
          {/* Header */}
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-rose-400 to-pink-500 flex items-center justify-center shadow-sw-sm">
                <CreditCard size={16} className="text-white" />
              </div>
              <h3 className="text-sm font-semibold text-sw-text">Debts</h3>
            </div>
            <Link
              to="/debts"
              className="flex items-center gap-1 text-xs font-medium text-sw-accent hover:text-sw-accent-deep transition-colors group"
            >
              See all
              <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          {/* Total debt amount */}
          <div className="mb-5">
            <div className="flex items-center gap-2 mb-1">
              <ChevronDown size={14} className="text-sw-danger" />
              <span className="text-[11px] font-medium text-sw-muted uppercase tracking-wider">
                Total Outstanding
              </span>
            </div>
            <p className="text-2xl md:text-3xl font-bold text-sw-danger font-poppins tabular-nums">
              {formatPHP(totalDebt)}
            </p>
          </div>

          {/* Urgent debts list */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-2.5"
          >
            {urgent.map(d => {
              const remaining = Number(d.total_amount) - Number(d.amount_paid)
              const status = getDebtStatus(d.due_date)
              const isOverdue = status === 'overdue'
              const progress = Number(d.total_amount) > 0
                ? (Number(d.amount_paid) / Number(d.total_amount)) * 100
                : 0

              return (
                <motion.div
                  key={d.id}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02, x: 4 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                  className="relative rounded-2xl border border-sw-border/60 bg-sw-surface/30 backdrop-blur-sm p-3.5 overflow-hidden"
                >
                  {/* Subtle left accent bar */}
                  <div
                    className={`absolute left-0 top-0 bottom-0 w-[3px] rounded-full ${
                      isOverdue
                        ? 'bg-gradient-to-b from-sw-danger to-sw-danger/40'
                        : 'bg-gradient-to-b from-sw-warning to-sw-warning/40'
                    }`}
                  />

                  <div className="flex items-center justify-between pl-3">
                    <div className="flex-1 min-w-0 mr-3">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="text-sm font-semibold text-sw-text truncate">
                          {d.creditor_name}
                        </p>
                        {isOverdue && (
                          <motion.span
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: 'spring', stiffness: 400, damping: 15, delay: 0.4 }}
                          >
                            <Badge variant="danger" className="shrink-0">
                              <AlertTriangle size={10} className="mr-1" />
                              Overdue
                            </Badge>
                          </motion.span>
                        )}
                      </div>

                      {/* Mini progress bar */}
                      <div className="w-full h-1 rounded-full bg-sw-border/40 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${progress}%` }}
                          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
                          className={`h-full rounded-full ${
                            isOverdue
                              ? 'bg-gradient-to-r from-sw-danger/70 to-sw-danger'
                              : 'bg-gradient-to-r from-sw-warning/70 to-sw-warning'
                          }`}
                        />
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <p className="text-sm font-bold text-sw-text tabular-nums">
                        {formatPHP(remaining)}
                      </p>
                      <p className="text-[10px] text-sw-muted mt-0.5">
                        of {formatPHP(Number(d.total_amount))}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>

          {/* Overdue warning footer */}
          {overdueCount > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.4 }}
              className="mt-4 flex items-center gap-2 px-3 py-2 rounded-xl bg-sw-danger/8 border border-sw-danger/15"
            >
              <AlertTriangle size={13} className="text-sw-danger shrink-0" />
              <p className="text-[11px] font-medium text-sw-danger">
                {overdueCount} overdue {overdueCount === 1 ? 'payment' : 'payments'} — action needed
              </p>
            </motion.div>
          )}
        </div>
      </Card>
    </motion.div>
  )
}
