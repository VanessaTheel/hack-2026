import { useId, type SelectHTMLAttributes } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from './utils'

export type DropdownOption = { label: string; value: string }

type DropdownProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label?: string
  options: DropdownOption[]
}

export function Dropdown({ className, id, label, options, ...props }: DropdownProps) {
  const generatedId = useId()
  const selectId = id ?? generatedId

  return (
    <label htmlFor={selectId} className="block">
      {label && <span className="mb-1.5 block text-sm font-medium text-brand-100">{label}</span>}
      <span className="relative block">
        <select
          id={selectId}
          className={cn(
            'h-12 w-full appearance-none rounded-xl border border-gray-40 bg-brand-5 px-3 pr-10 text-[15px] text-brand-60 outline-none transition hover:border-gray-60 focus:border-brand-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-60',
            className,
          )}
          {...props}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3 top-1/2 size-5 -translate-y-1/2 text-brand-60"
          aria-hidden="true"
        />
      </span>
    </label>
  )
}
