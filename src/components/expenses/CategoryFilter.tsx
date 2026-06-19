import { motion } from 'framer-motion'
import { cn } from '../../lib/utils.ts'
import type { Category } from '../../lib/database.types'

interface CategoryFilterProps {
  categories: Category[]
  activeId: string | null
  onSelect: (id: string | null) => void
}

export function CategoryFilter({ categories, activeId, onSelect }: CategoryFilterProps) {
  return (
    <div className="flex overflow-x-auto gap-2 scrollbar-hide pb-1">
      <motion.button
        layout
        onClick={() => onSelect(null)}
        className={cn(
          'px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 min-h-[44px]',
          activeId === null
            ? 'bg-sw-accent text-white'
            : 'bg-sw-card border border-sw-border text-sw-muted hover:text-sw-text',
        )}
      >
        All
      </motion.button>
      {categories.map(cat => (
        <motion.button
          key={cat.id}
          layout
          onClick={() => onSelect(cat.id)}
          className={cn(
            'px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 min-h-[44px] flex items-center gap-1.5',
            activeId === cat.id
              ? 'bg-sw-accent text-white'
              : 'bg-sw-card border border-sw-border text-sw-muted hover:text-sw-text',
          )}
        >
          <span>{cat.icon}</span>
          {cat.name}
        </motion.button>
      ))}
    </div>
  )
}
