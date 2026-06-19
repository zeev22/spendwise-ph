import { motion } from 'framer-motion'
import { Card } from '../ui/Card.tsx'
import { Skeleton } from '../ui/Skeleton.tsx'

interface RingData {
  label: string
  percentage: number
  color: string
}

interface ProgressRingsProps {
  rings: RingData[]
  loading?: boolean
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
}

const ringVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { type: 'spring', stiffness: 200, damping: 15 },
  },
}

export function ProgressRings({ rings, loading }: ProgressRingsProps) {
  if (loading) {
    return (
      <Card>
        <div className="flex justify-around">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="w-20 h-20 rounded-full" />
          ))}
        </div>
      </Card>
    )
  }

  return (
    <Card>
      <h3 className="text-sm font-semibold text-sw-text mb-5">Monthly Progress</h3>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex justify-around items-center"
      >
        {rings.map((ring) => {
          const size = 64
          const stroke = 7
          const radius = (size - stroke) / 2
          const circumference = 2 * Math.PI * radius
          const clampedPct = Math.min(100, Math.max(0, ring.percentage))
          const offset = circumference - (clampedPct / 100) * circumference

          return (
            <motion.div key={ring.label} variants={ringVariants} className="flex flex-col items-center gap-2.5">
              <div className="relative">
                <svg width={size} height={size} className="-rotate-90">
                  <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    stroke="var(--sw-border)"
                    strokeWidth={stroke}
                    opacity={0.3}
                  />
                  <motion.circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    stroke={ring.color}
                    strokeWidth={stroke}
                    strokeDasharray={circumference}
                    strokeLinecap="round"
                    initial={{ strokeDashoffset: circumference }}
                    animate={{ strokeDashoffset: offset }}
                    transition={{ duration: 1.2, ease: 'easeOut', delay: 0.4 }}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xs font-bold text-sw-text">{Math.round(clampedPct)}%</span>
                </div>
              </div>
              <span className="text-[11px] text-sw-muted text-center font-medium">{ring.label}</span>
            </motion.div>
          )
        })}
      </motion.div>
    </Card>
  )
}
