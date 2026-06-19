import { motion } from 'framer-motion'
import { cn } from '../../lib/utils.ts'

interface DateRangeSelectorProps {
  active: string
  onChange: (range: string) => void
}

const ranges = [
  { key: 'this_week', label: 'This Week' },
  { key: 'this_month', label: 'This Month' },
  { key: 'last_3_months', label: 'Last 3 Months' },
  { key: 'custom', label: 'Custom' },
]

export function DateRangeSelector({ active, onChange }: DateRangeSelectorProps) {
  return (
    <div className="flex overflow-x-auto gap-2 scrollbar-hide pb-1">
      {ranges.map(r => (
        <motion.button
          key={r.key}
          layout
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => onChange(r.key)}
          className={cn(
            'px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 min-h-[44px]',
            active === r.key
              ? 'bg-sw-accent text-white shadow-lg shadow-sw-accent/25'
              : 'bg-sw-card border border-sw-border text-sw-muted hover:text-sw-text',
          )}
        >
          {r.label}
        </motion.button>
      ))}
    </div>
  )
}
