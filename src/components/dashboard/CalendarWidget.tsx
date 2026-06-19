import { motion, AnimatePresence } from 'framer-motion'
import { Card } from '../ui/Card.tsx'
import { Skeleton } from '../ui/Skeleton.tsx'
import { cn } from '../../lib/utils.ts'
import type { Expense } from '../../lib/database.types'

interface CalendarWidgetProps {
  expenses: Expense[]
  loading?: boolean
}

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.015,
      delayChildren: 0.1,
    },
  },
}

const dayVariants = {
  hidden: { opacity: 0, scale: 0.6, y: 8 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 400,
      damping: 25,
    },
  },
}

export function CalendarWidget({ expenses, loading }: CalendarWidgetProps) {
  const now = new Date()
  const year = now.getFullYear()
  const month = now.getMonth()
  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const today = now.getDate()
  const monthName = now.toLocaleString('default', { month: 'long', year: 'numeric' })

  const expenseDays = new Set(
    expenses
      .filter(e => {
        const d = new Date(e.date)
        return d.getMonth() === month && d.getFullYear() === year
      })
      .map(e => new Date(e.date).getDate())
  )

  const days: (number | null)[] = []
  for (let i = 0; i < firstDay; i++) days.push(null)
  for (let i = 1; i <= daysInMonth; i++) days.push(i)

  if (loading) {
    return (
      <Card glass hover>
        <div className="relative overflow-hidden rounded-2xl">
          <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-sw-accent/5 blur-2xl" />
          <Skeleton className="h-5 w-32 mb-4" />
          <div className="grid grid-cols-7 gap-1.5">
            {Array.from({ length: 35 }).map((_, i) => (
              <Skeleton key={i} className="h-9 w-full rounded-xl" />
            ))}
          </div>
        </div>
      </Card>
    )
  }

  return (
    <Card glass hover>
      {/* Decorative blurred orbs */}
      <div className="absolute -top-8 -right-8 w-28 h-28 rounded-full bg-sw-accent/5 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full bg-sw-accent-gradient-end/5 blur-3xl pointer-events-none" />

      <div className="relative">
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="text-base font-semibold text-sw-text tracking-tight">
              {monthName}
            </h3>
            <p className="text-[11px] text-sw-muted mt-0.5 font-medium">
              {expenseDays.size} expense{expenseDays.size !== 1 ? 's' : ''} this month
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-sw-accent" />
              <span className="text-[10px] text-sw-muted font-medium">Today</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-sw-accent-light/40" />
              <span className="text-[10px] text-sw-muted font-medium">Expense</span>
            </div>
          </div>
        </div>

        {/* Weekday headers */}
        <div className="grid grid-cols-7 gap-1.5 mb-2">
          {WEEKDAYS.map(d => (
            <div
              key={d}
              className="text-[10px] text-sw-muted font-semibold uppercase tracking-wider text-center py-1.5"
            >
              {d}
            </div>
          ))}
        </div>

        {/* Day cells with stagger animation */}
        <motion.div
          className="grid grid-cols-7 gap-1.5"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <AnimatePresence mode="popLayout">
            {days.map((day, i) => {
              const isToday = day === today
              const hasExpense = day != null && expenseDays.has(day)
              const isEmpty = day == null

              return (
                <motion.div
                  key={day != null ? `day-${day}` : `empty-${i}`}
                  variants={isEmpty ? undefined : dayVariants}
                  className={cn(
                    'relative flex items-center justify-center aspect-square rounded-xl text-sm cursor-default select-none transition-colors duration-200',
                    isEmpty && 'pointer-events-none',
                    !isEmpty && !isToday && !hasExpense && 'text-sw-text/80 hover:bg-sw-accent/[0.06] hover:text-sw-text',
                    hasExpense && !isToday && 'bg-sw-accent/[0.07] text-sw-accent font-semibold hover:bg-sw-accent/[0.12]',
                    isToday && 'bg-sw-accent text-white font-bold shadow-sw-glow hover:shadow-sw-lg hover:bg-sw-accent-deep',
                  )}
                >
                  {day != null && (
                    <span className="relative z-10">{day}</span>
                  )}
                  {/* Subtle dot indicator for expense days that aren't today */}
                  {hasExpense && !isToday && (
                    <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-sw-accent/50" />
                  )}
                </motion.div>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </Card>
  )
}
