import { Card } from '../ui/Card.tsx'
import { Skeleton } from '../ui/Skeleton.tsx'
import { CountUp } from '../ui/CountUp.tsx'
import { formatPHP } from '../../lib/utils.ts'
import { motion } from 'framer-motion'

interface SummaryMetricsProps {
  totalSpent: number
  avgDaily: number
  topCategory: string
  savingsRate: number
  loading?: boolean
}

export function SummaryMetrics({ totalSpent, avgDaily, topCategory, savingsRate, loading }: SummaryMetricsProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-24 rounded-2xl" />
        ))}
      </div>
    )
  }

  const metrics = [
    { label: 'Total Spent', value: formatPHP(totalSpent), isCountUp: true },
    { label: 'Avg Daily', value: formatPHP(avgDaily), isCountUp: true },
    { label: 'Top Category', value: topCategory || '—', isCountUp: false },
    { label: 'Savings Rate', value: `${savingsRate}%`, isCountUp: false },
  ]

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {metrics.map((m, i) => (
        <motion.div
          key={m.label}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
        >
          <Card>
            <p className="text-xs text-sw-muted mb-1">{m.label}</p>
            <p className="text-lg md:text-xl font-bold text-sw-text font-poppins tabular-nums">
              {m.isCountUp ? (
                <CountUp value={parseFloat(m.value.replace(/[^0-9.-]/g, ''))} formatter={m.label === 'Total Spent' || m.label === 'Avg Daily' ? formatPHP : undefined} />
              ) : m.value}
            </p>
          </Card>
        </motion.div>
      ))}
    </div>
  )
}
