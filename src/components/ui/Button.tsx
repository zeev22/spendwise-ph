import { type ButtonHTMLAttributes, type ReactNode, forwardRef } from 'react'
import { motion } from 'framer-motion'
import { cn } from '../../lib/utils.ts'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  children: ReactNode
  glow?: boolean
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, disabled, glow, ...props }, ref) => {
    return (
      <motion.button
        ref={ref}
        disabled={disabled}
        whileHover={disabled ? undefined : { scale: 1.02, y: -1 }}
        whileTap={disabled ? undefined : { scale: 0.98 }}
        transition={{ type: 'spring', stiffness: 400, damping: 17 }}
        className={cn(
          'inline-flex items-center justify-center font-inter font-semibold rounded-2xl min-h-[44px] relative overflow-hidden',
          'before:absolute before:inset-0 before:rounded-2xl before:opacity-0 before:transition-opacity before:duration-300',
          'hover:before:opacity-100',
          variant === 'primary' && [
            'bg-gradient-to-r from-sw-accent to-sw-accent-deep text-white shadow-sw-md',
            glow && 'animate-pulse-glow',
            'before:bg-white/10',
          ],
          variant === 'secondary' && [
            'glass border border-sw-border text-sw-text shadow-sw-sm',
            'hover:border-sw-border-strong hover:shadow-sw-md',
            'before:bg-sw-accent/5',
          ],
          variant === 'ghost' && [
            'bg-transparent text-sw-muted hover:text-sw-text',
            'hover:bg-sw-surface/60',
          ],
          variant === 'danger' && [
            'bg-sw-danger text-white shadow-sw-sm',
            'hover:bg-sw-danger/90',
            'before:bg-white/10',
          ],
          size === 'sm' && 'px-3 py-1.5 text-xs',
          size === 'md' && 'px-5 py-2.5 text-sm',
          size === 'lg' && 'px-7 py-3.5 text-base',
          disabled && 'opacity-50 cursor-not-allowed',
          className,
        )}
        {...props}
      >
        <span className="relative z-10">{children}</span>
      </motion.button>
    )
  },
)
Button.displayName = 'Button'
