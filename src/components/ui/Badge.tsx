import { cn } from '../../lib/utils.ts'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'accent'
  className?: string
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold',
        variant === 'default' && 'bg-sw-surface text-sw-muted',
        variant === 'success' && 'bg-sw-success/10 text-sw-success',
        variant === 'warning' && 'bg-sw-warning/10 text-sw-warning',
        variant === 'danger' && 'bg-sw-danger/10 text-sw-danger',
        variant === 'info' && 'bg-sw-info/10 text-sw-info',
        variant === 'accent' && 'bg-sw-accent/10 text-sw-accent',
        className,
      )}
    >
      {children}
    </span>
  )
}
