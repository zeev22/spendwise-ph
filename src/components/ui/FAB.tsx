import { type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { cn } from '../../lib/utils.ts'

interface FABProps {
  onClick: () => void
  icon?: ReactNode
  className?: string
}

export function FAB({ onClick, icon, className }: FABProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      onClick={onClick}
      className={cn(
        'fixed bottom-20 right-4 z-40 w-14 h-14 rounded-2xl bg-gradient-to-r from-sw-accent to-sw-accent-deep text-white shadow-sw-lg',
        'flex items-center justify-center block lg:hidden min-h-[56px] min-w-[56px]',
        'hover:shadow-sw-glow transition-shadow duration-300',
        className,
      )}
    >
      {icon}
    </motion.button>
  )
}
