import { cn } from './utils'

type LogoProps = {
  className?: string
  compact?: boolean
  inverse?: boolean
}

export function Logo({ className, compact = false, inverse = false }: LogoProps) {
  return (
    <div
      className={cn('inline-flex items-center gap-2.5', className)}
      role="img"
      aria-label="SUMM AI"
    >
      <span
        className={cn(
          'grid size-10 shrink-0 place-items-center rounded-xl',
          inverse ? 'bg-transparent' : 'bg-brand-100',
        )}
      >
        <img src="/summ-logomark.svg" alt="" width="32" height="32" className="size-8" />
      </span>
      {!compact && (
        <span
          className={cn(
            'text-[17px] font-bold tracking-[-0.03em]',
            inverse ? 'text-white' : 'text-brand-100',
          )}
        >
          summ ai
        </span>
      )}
    </div>
  )
}
