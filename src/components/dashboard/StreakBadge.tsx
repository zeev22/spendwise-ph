import { motion } from 'framer-motion'
import { Card } from '../ui/Card.tsx'
import { Skeleton } from '../ui/Skeleton.tsx'
import { Flame } from 'lucide-react'

interface StreakBadgeProps {
  currentDays: number
  longestDays: number
  loading?: boolean
}

export function StreakBadge({ currentDays, longestDays, loading }: StreakBadgeProps) {
  if (loading) {
    return <Skeleton className="h-16 w-full rounded-3xl" />
  }

  const isHot = currentDays >= 3

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.15 }}
    >
      <Card
        className={`relative overflow-hidden ${isHot ? 'animate-pulse-glow' : ''}`}
        hover
      >
        {/* Background glow for hot streaks */}
        {isHot && (
          <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full bg-amber-400/10 blur-2xl" />
        )}

        <div className="relative z-10 flex items-center gap-4">
          <motion.div
            animate={isHot ? { scale: [1, 1.15, 1] } : {}}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
              isHot
                ? 'bg-gradient-to-br from-amber-400 to-orange-500 shadow-sw-md'
                : 'bg-sw-surface/60'
            }`}
          >
            <Flame size={22} className={isHot ? 'text-white' : 'text-sw-muted'} />
          </motion.div>
          <div className="flex-1">
            <p className="text-sm font-bold text-sw-text">
              {currentDays > 0 ? (
                <>
                  <span className="gradient-text">{currentDays}</span>-day logging streak
                </>
              ) : (
                'Start your streak today!'
              )}
            </p>
            <p className="text-xs text-sw-muted mt-0.5">
              {currentDays > 0 ? `Longest streak: ${longestDays} days` : 'Log an expense to begin'}
            </p>
          </div>
          {isHot && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="text-2xl"
            >
              🔥
            </motion.span>
          )}
        </div>
      </Card>
    </motion.div>
  )
}
