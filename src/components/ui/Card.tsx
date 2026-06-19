import { type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { cn } from '../../lib/utils.ts'

interface CardProps {
  children: ReactNode
  className?: string
  hover?: boolean
  glass?: boolean
}

export function Card({ children, className, hover, glass }: CardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -4, scale: 1.01 } : undefined}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={cn(
        'rounded-3xl border p-5 md:p-6',
        glass
          ? 'glass border-sw-border/50 shadow-sw-md'
          : 'bg-sw-card-solid border-sw-border shadow-sw-sm',
        hover && 'hover:shadow-sw-lg hover:border-sw-border-strong cursor-pointer',
        className,
      )}
    >
      {children}
    </motion.div>
  )
}
