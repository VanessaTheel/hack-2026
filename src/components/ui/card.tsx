import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from './utils'

type CardProps = HTMLAttributes<HTMLDivElement> & {
  variant?: 'default' | 'dark'
  eyebrow?: string
  title?: string
  titleAs?: 'h2' | 'h3' | 'h4'
  description?: string
  action?: ReactNode
}

export function Card({
  variant = 'default',
  eyebrow,
  title,
  titleAs = 'h2',
  description,
  action,
  children,
  className,
  ...props
}: CardProps) {
  const Title = titleAs

  return (
    <section
      className={cn(
        'rounded-2xl border p-5 shadow-[0_10px_30px_rgba(1,22,18,0.04)]',
        variant === 'default' && 'border-gray-30 bg-white',
        variant === 'dark' && 'border-brand-100 bg-brand-100 text-white',
        className,
      )}
      {...props}
    >
      {(eyebrow || title || description || action) && (
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            {eyebrow && (
              <p className="mb-1 text-xs font-semibold uppercase tracking-[0.12em] text-brand-40">
                {eyebrow}
              </p>
            )}
            {title && <Title className="text-lg font-semibold tracking-[-0.02em]">{title}</Title>}
            {description && (
              <p
                className={cn(
                  'mt-1 text-sm',
                  variant === 'dark' ? 'text-brand-20' : 'text-gray-80',
                )}
              >
                {description}
              </p>
            )}
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  )
}
