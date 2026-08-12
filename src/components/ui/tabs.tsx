import { useId, useRef, type KeyboardEvent, type ReactNode } from 'react'
import { cn } from './utils'

export type TabItem = { id: string; label: string; content: ReactNode }

type TabsProps = {
  items: TabItem[]
  value: string
  onValueChange: (value: string) => void
  className?: string
  ariaLabel?: string
}

export function Tabs({ items, value, onValueChange, className, ariaLabel = 'Views' }: TabsProps) {
  const generatedId = useId()
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const selectedIndex = Math.max(
    0,
    items.findIndex((item) => item.id === value),
  )
  const selectedItem = items[selectedIndex]

  const selectAndFocus = (index: number) => {
    const nextIndex = (index + items.length) % items.length
    const nextItem = items[nextIndex]
    if (!nextItem) return
    onValueChange(nextItem.id)
    tabRefs.current[nextIndex]?.focus()
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return
    event.preventDefault()

    if (event.key === 'Home') selectAndFocus(0)
    else if (event.key === 'End') selectAndFocus(items.length - 1)
    else selectAndFocus(index + (event.key === 'ArrowRight' ? 1 : -1))
  }

  if (!selectedItem) return null

  return (
    <div>
      <div
        className={cn(
          'flex gap-1 overflow-x-auto rounded-xl border border-brand-60 bg-white p-1',
          className,
        )}
        role="tablist"
        aria-label={ariaLabel}
      >
        {items.map((item, index) => {
          const selected = index === selectedIndex
          const tabId = `${generatedId}-tab-${index}`
          const panelId = `${generatedId}-panel-${index}`

          return (
            <button
              key={item.id}
              ref={(element) => {
                tabRefs.current[index] = element
              }}
              id={tabId}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={panelId}
              tabIndex={selected ? 0 : -1}
              className={cn(
                'h-10 shrink-0 rounded-lg px-4 text-sm font-medium text-brand-60 transition hover:bg-brand-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-60',
                selected && 'bg-brand-60 text-white hover:bg-brand-60',
              )}
              onClick={() => onValueChange(item.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
            >
              {item.label}
            </button>
          )
        })}
      </div>
      {items.map((item, index) => {
        const selected = index === selectedIndex
        return (
          <div
            key={item.id}
            id={`${generatedId}-panel-${index}`}
            role="tabpanel"
            aria-labelledby={`${generatedId}-tab-${index}`}
            tabIndex={selected ? 0 : -1}
            hidden={!selected}
            className="mt-3 rounded-xl bg-brand-5 p-4 text-sm text-gray-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-60"
          >
            {item.content}
          </div>
        )
      })}
    </div>
  )
}
