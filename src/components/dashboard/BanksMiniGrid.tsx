import { motion } from 'framer-motion'
import { Card } from '../ui/Card.tsx'
import { Skeleton } from '../ui/Skeleton.tsx'
import { formatPHP } from '../../lib/utils.ts'
import type { BankAccount } from '../../lib/database.types'

interface BanksMiniGridProps {
  accounts: BankAccount[]
  getBalance: (id: string) => number | null
  loading?: boolean
}

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.05 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 12, scale: 0.96 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 300, damping: 24 },
  },
}

export function BanksMiniGrid({ accounts, getBalance, loading }: BanksMiniGridProps) {
  if (loading) {
    return (
      <Card glass>
        <Skeleton className="h-5 w-32 mb-5" />
        <div className="grid grid-cols-2 gap-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-20 w-full rounded-2xl" />
          ))}
        </div>
      </Card>
    )
  }

  const displayed = accounts.slice(0, 4)

  return (
    <Card glass>
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex items-center justify-between mb-5"
      >
        <h3 className="text-sm font-semibold text-sw-text tracking-tight">Bank Accounts</h3>
        <span className="text-[11px] font-medium text-sw-accent bg-sw-accent/10 px-2.5 py-1 rounded-full">
          {accounts.length} {accounts.length === 1 ? 'account' : 'accounts'}
        </span>
      </motion.div>

      {displayed.length === 0 ? (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-sm text-sw-muted text-center py-8"
        >
          No accounts yet
        </motion.p>
      ) : (
        <motion.div
          className="grid grid-cols-2 gap-3"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          {displayed.map((acc) => {
            const balance = getBalance(acc.id)
            return (
              <motion.div
                key={acc.id}
                variants={itemVariants}
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                className="relative overflow-hidden rounded-2xl border border-sw-border/60 bg-sw-surface/60 backdrop-blur-sm p-4 shadow-sw-sm hover:shadow-sw-md hover:border-sw-border-strong cursor-pointer group"
              >
                {/* Left gradient accent */}
                <div
                  className="absolute left-0 top-0 bottom-0 w-1 rounded-l-2xl"
                  style={{
                    background: `linear-gradient(180deg, ${acc.color || '#7C3AED'}, ${acc.color || '#7C3AED'}88)`,
                  }}
                />

                {/* Subtle inner glow on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-sw-accent/[0.04] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />

                <div className="relative pl-2">
                  <p className="text-[11px] text-sw-muted truncate font-medium mb-1.5">
                    {acc.custom_name || acc.bank_name}
                  </p>
                  <p className="text-sm font-bold text-sw-text tabular-nums tracking-tight">
                    {balance !== null ? formatPHP(balance) : '—'}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      )}
    </Card>
  )
}
