import { useEffect, useId, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'
import { Button } from './button'
import { cn } from './utils'

type DialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description?: string
  children?: ReactNode
  confirmLabel?: string
  onConfirm?: () => void
  destructive?: boolean
  className?: string
}

export function Dialog({
  open,
  onOpenChange,
  title,
  description,
  children,
  confirmLabel = 'Continue',
  onConfirm,
  destructive = false,
  className,
}: DialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className={cn(
        'm-auto w-[min(560px,calc(100%-2rem))] rounded-3xl bg-white p-0 text-brand-100 shadow-[0_24px_80px_rgba(1,22,18,0.28)] backdrop:bg-brand-100/45 backdrop:backdrop-blur-[2px]',
        className,
      )}
      onClose={() => onOpenChange(false)}
      onCancel={(event) => {
        event.preventDefault()
        onOpenChange(false)
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) onOpenChange(false)
      }}
    >
      <div className="p-7 sm:p-9">
        <div className="flex items-start justify-between gap-6">
          <div>
            <h2 id={titleId} className="text-2xl font-semibold tracking-[-0.03em]">
              {title}
            </h2>
            {description && <p className="mt-3 leading-relaxed text-gray-80">{description}</p>}
          </div>
          <button
            type="button"
            className="-mr-2 -mt-2 rounded-lg p-2 text-gray-60 transition hover:bg-gray-30 hover:text-brand-100 focus-visible:outline-2 focus-visible:outline-brand-60"
            aria-label="Close dialog"
            onClick={() => onOpenChange(false)}
          >
            <X className="size-5" />
          </button>
        </div>
        {children && <div className="mt-6">{children}</div>}
        <div className="mt-8 flex justify-end gap-3">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            variant={destructive ? 'danger' : 'primary'}
            onClick={() => {
              onConfirm?.()
              onOpenChange(false)
            }}
          >
            {confirmLabel}
          </Button>
        </div>
      </div>
    </dialog>
  )
}
