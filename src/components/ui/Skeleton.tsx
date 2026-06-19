import { cn } from '../../lib/utils.ts'

interface SkeletonProps {
  className?: string
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        'rounded-2xl bg-sw-surface/60 animate-pulse',
        className,
      )}
    />
  )
}
