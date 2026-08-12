import type { ReactNode } from 'react'
import { cn } from './utils'

type HeaderProps = {
  eyebrow?: string
  title: string
  description?: string
  actions?: ReactNode
  className?: string
}

export function Header({ eyebrow, title, description, actions, className }: HeaderProps) {
  return (
    <header
      className={cn('flex flex-col justify-between gap-5 lg:flex-row lg:items-end', className)}
    >
      <div>
        {eyebrow && (
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand-40">
            {eyebrow}
          </p>
        )}
        <h1 className="text-3xl font-semibold tracking-[-0.04em] text-brand-100 sm:text-4xl">
          {title}
        </h1>
        {description && <p className="mt-2 max-w-2xl text-base text-gray-80">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
    </header>
  )
}
