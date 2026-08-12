import { cn } from './utils'

export type StatusTone = 'success' | 'warning' | 'danger' | 'info' | 'neutral'

type StatusIndicatorProps = {
  label: string
  tone?: StatusTone
  className?: string
}

export function StatusIndicator({ label, tone = 'neutral', className }: StatusIndicatorProps) {
  return (
    <span
      className={cn(
        'inline-flex min-h-8 items-center gap-2 rounded-lg px-3 text-sm font-medium',
        {
          'bg-brand-5 text-brand-60': tone === 'success',
          'bg-warning-20 text-warning-foreground': tone === 'warning',
          'bg-danger-20 text-danger-100': tone === 'danger',
          'bg-info-20 text-info-100': tone === 'info',
          'bg-gray-30 text-gray-80': tone === 'neutral',
        },
        className,
      )}
    >
      <span
        className={cn('size-2 rounded-full', {
          'bg-brand-40': tone === 'success',
          'bg-warning-100': tone === 'warning',
          'bg-danger-60': tone === 'danger',
          'bg-info-100': tone === 'info',
          'bg-gray-60': tone === 'neutral',
        })}
        aria-hidden="true"
      />
      {label}
    </span>
  )
}
