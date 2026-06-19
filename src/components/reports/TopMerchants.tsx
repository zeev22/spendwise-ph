import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { Card } from '../ui/Card.tsx'
import { Skeleton } from '../ui/Skeleton.tsx'
import { formatPHP } from '../../lib/utils.ts'
import type { Expense } from '../../lib/database.types'

interface TopMerchantsProps {
  expenses: Expense[]
  loading?: boolean
}

export function TopMerchants({ expenses, loading }: TopMerchantsProps) {
  const merchants = useMemo(() => {
    const grouped: Record<string, number> = {}
    expenses.forEach(e => {
      grouped[e.merchant] = (grouped[e.merchant] || 0) + Number(e.amount)
    })
    const max = Math.max(...Object.values(grouped), 1)
    return Object.entries(grouped)
      .map(([name, total]) => ({ name, total, pct: (total / max) * 100 }))
      .sort((a, b) => b.total - a.total)
      .slice(0, 5)
  }, [expenses])

  if (loading) {
    return (
      <Card>
        <Skeleton className="h-5 w-32 mb-4" />
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-10 w-full" />
          ))}
        </div>
      </Card>
    )
  }

  return (
    <Card>
      <h3 className="text-sm font-semibold text-sw-text mb-4">Top Merchants</h3>
      {merchants.length === 0 ? (
        <p className="text-sm text-sw-muted text-center py-6">No data yet</p>
      ) : (
        <div className="space-y-3">
          {merchants.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              className="flex items-center gap-3"
            >
              <span className="text-xs text-sw-muted w-4">{i + 1}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm font-medium text-sw-text truncate">{m.name}</p>
                  <span className="text-sm font-bold text-sw-text tabular-nums ml-2">{formatPHP(m.total)}</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-sw-border overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${m.pct}%` }}
                    transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 + i * 0.1 }}
                    className="h-full rounded-full bg-sw-accent"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </Card>
  )
}
