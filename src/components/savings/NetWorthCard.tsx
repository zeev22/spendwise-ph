import { Card } from '../ui/Card.tsx'
import { Skeleton } from '../ui/Skeleton.tsx'
import { formatPHP } from '../../lib/utils.ts'
import { CountUp } from '../ui/CountUp.tsx'

interface NetWorthCardProps {
  netWorth: number
  loading?: boolean
}

export function NetWorthCard({ netWorth, loading }: NetWorthCardProps) {
  if (loading) {
    return <Skeleton className="h-32 w-full rounded-2xl" />
  }

  return (
    <Card className="bg-gradient-to-br from-sw-accent/20 to-sw-plum/20 border-sw-accent/30">
      <p className="text-xs text-sw-muted mb-1">Net Worth</p>
      <div className="flex items-end gap-2">
        <p className="text-2xl md:text-3xl font-bold text-sw-text font-poppins tabular-nums">
          <CountUp value={netWorth} formatter={formatPHP} />
        </p>
      </div>
      <p className="text-xs text-sw-muted mt-2">Across all accounts</p>
    </Card>
  )
}
