import { motion } from 'framer-motion'
import { cn } from '../../lib/utils.ts'

interface ProgressBarProps {
  percentage: number
  color?: string
  height?: number
  className?: string
  showLabel?: boolean
}

export function ProgressBar({
  percentage,
  color = '#9B7FB6',
  height = 8,
  className,
  showLabel = false,
}: ProgressBarProps) {
  const clampedPct = Math.min(100, Math.max(0, percentage))

  return (
    <div className={cn('w-full', className)}>
      <div
        className="w-full rounded-full overflow-hidden"
        style={{ height, backgroundColor: 'var(--sw-border)' }}
      >
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${clampedPct}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
        />
      </div>
      {showLabel && (
        <span className="text-xs text-sw-muted mt-1">{Math.round(clampedPct)}%</span>
      )}
    </div>
  )
}
