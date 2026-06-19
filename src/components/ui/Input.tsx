import { type InputHTMLAttributes, forwardRef } from 'react'
import { motion } from 'framer-motion'
import { cn } from '../../lib/utils.ts'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  icon?: React.ReactNode
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, icon, className, ...props }, ref) => {
    return (
      <div className="space-y-1.5">
        {label && (
          <label className="block text-xs font-medium text-sw-muted">{label}</label>
        )}
        <motion.div
          whileFocus={{ scale: 1.01 }}
          className="relative"
        >
          {icon && (
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sw-muted">
              {icon}
            </div>
          )}
          <input
            ref={ref}
            className={cn(
              'w-full rounded-2xl border bg-sw-card-solid/80 text-sw-text text-sm',
              'border-sw-border focus:border-sw-accent focus:ring-2 focus:ring-sw-accent/10',
              'outline-none placeholder:text-sw-faint transition-all duration-200',
              'shadow-sw-sm focus:shadow-sw-md',
              icon ? 'pl-10 pr-4 py-3' : 'px-4 py-3',
              error && 'border-sw-danger focus:border-sw-danger focus:ring-sw-danger/10',
              className,
            )}
            {...props}
          />
        </motion.div>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs text-sw-danger"
          >
            {error}
          </motion.p>
        )}
      </div>
    )
  },
)
Input.displayName = 'Input'
