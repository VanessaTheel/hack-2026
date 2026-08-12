import { useId, type InputHTMLAttributes, type ReactNode } from 'react'
import { cn } from './utils'

export type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string
  hint?: string
  error?: string
  leadingIcon?: ReactNode
}

export function Input({ className, id, label, hint, error, leadingIcon, ...props }: InputProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const helpId = `${inputId}-help`

  return (
    <label htmlFor={inputId} className="block">
      {label && <span className="mb-1.5 block text-sm font-medium text-brand-100">{label}</span>}
      <span className="relative block">
        {leadingIcon && (
          <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-gray-60">
            {leadingIcon}
          </span>
        )}
        <input
          id={inputId}
          aria-invalid={Boolean(error)}
          aria-describedby={hint || error ? helpId : undefined}
          className={cn(
            'h-12 w-full rounded-xl border border-gray-40 bg-white px-3 text-[15px] text-brand-100 outline-none transition placeholder:text-gray-60 hover:border-gray-60 focus:border-brand-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-60',
            leadingIcon && 'pl-10',
            error && 'border-danger-60 focus:border-danger-60 focus-visible:outline-danger-60',
            className,
          )}
          {...props}
        />
      </span>
      {(hint || error) && (
        <span
          id={helpId}
          className={cn('mt-1.5 block text-xs', error ? 'text-danger-60' : 'text-gray-80')}
        >
          {error ?? hint}
        </span>
      )}
    </label>
  )
}
