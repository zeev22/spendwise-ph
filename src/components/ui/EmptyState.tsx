import { motion } from 'framer-motion'

interface EmptyStateProps {
  icon: string
  title: string
  description: string
  action?: React.ReactNode
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      className="text-center py-12 px-6"
    >
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
        className="text-5xl mb-4"
      >
        {icon}
      </motion.div>
      <h3 className="text-base font-semibold text-sw-text mb-1.5">{title}</h3>
      <p className="text-sm text-sw-muted max-w-sm mx-auto mb-5">{description}</p>
      {action}
    </motion.div>
  )
}
