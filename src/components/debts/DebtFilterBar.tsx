import { motion } from 'framer-motion'
import { cn } from '../../lib/utils.ts'

interface DebtFilterBarProps {
  activeFilter: string
  onFilterChange: (filter: string) => void
  activeSort: string
  onSortChange: (sort: string) => void
}

const filters = [
  { key: 'all', label: 'All' },
  { key: 'this_month', label: 'This Month' },
  { key: 'upcoming', label: 'Upcoming' },
  { key: 'overdue', label: 'Overdue' },
  { key: 'paid', label: 'Paid' },
]

const sortOptions = [
  { key: 'due_date_asc', label: 'Due Date ↑' },
  { key: 'amount_desc', label: 'Amount ↓' },
  { key: 'recent', label: 'Recently Added' },
]

export function DebtFilterBar({ activeFilter, onFilterChange, activeSort, onSortChange }: DebtFilterBarProps) {
  return (
    <div className="space-y-3">
      <div className="flex overflow-x-auto gap-2 scrollbar-hide pb-1">
        {filters.map(f => (
          <motion.button
            key={f.key}
            layout
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onFilterChange(f.key)}
            className={cn(
              'px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 min-h-[44px]',
              activeFilter === f.key
                ? 'bg-sw-accent text-white shadow-lg shadow-sw-accent/25'
                : 'bg-sw-card border border-sw-border text-sw-muted hover:text-sw-text',
            )}
          >
            {f.label}
          </motion.button>
        ))}
      </div>
      <div className="flex gap-2">
        {sortOptions.map(s => (
          <motion.button
            key={s.key}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onSortChange(s.key)}
            className={cn(
              'px-3 py-1.5 rounded-lg text-xs font-medium transition-all min-h-[44px]',
              activeSort === s.key
                ? 'bg-sw-accent/15 text-sw-accent'
                : 'text-sw-muted hover:text-sw-text',
            )}
          >
            {s.label}
          </motion.button>
        ))}
      </div>
    </div>
  )
}
