import { createLink } from '@tanstack/react-router'
import { LoaderCircle } from 'lucide-react'
import {
  forwardRef,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type ComponentProps,
  type ReactNode,
} from 'react'
import { cn } from './utils'

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
type ButtonSize = 'sm' | 'md' | 'lg'

type ButtonStyleProps = {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
}

function buttonClassName({ variant = 'primary', size = 'md', className }: ButtonStyleProps) {
  return cn(
    'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-60 disabled:pointer-events-none disabled:opacity-45',
    {
      'bg-brand-60 text-white shadow-sm hover:-translate-y-px hover:bg-brand-80 active:translate-y-0 active:bg-brand-100':
        variant === 'primary',
      'bg-brand-5 text-brand-60 hover:bg-brand-10 active:bg-brand-20': variant === 'secondary',
      'border border-brand-60 bg-white text-brand-60 hover:-translate-y-px hover:bg-brand-5 active:translate-y-0':
        variant === 'outline',
      'text-brand-60 hover:bg-brand-5': variant === 'ghost',
      'bg-danger-60 text-white hover:bg-danger-100': variant === 'danger',
      'h-9 px-3 text-sm': size === 'sm',
      'h-11 px-4 text-[15px]': size === 'md',
      'h-13 px-5 text-base': size === 'lg',
    },
    className,
  )
}

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  size?: ButtonSize
  leadingIcon?: ReactNode
  trailingIcon?: ReactNode
  loading?: boolean
}

export function Button({
  children,
  className,
  variant = 'primary',
  size = 'md',
  leadingIcon,
  trailingIcon,
  loading = false,
  disabled,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClassName({ variant, size, className })}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> : leadingIcon}
      <span>{children}</span>
      {!loading && trailingIcon}
    </button>
  )
}

type ButtonLinkAnchorProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> &
  ButtonStyleProps & {
    leadingIcon?: ReactNode
    trailingIcon?: ReactNode
  }

const ButtonLinkAnchor = forwardRef<HTMLAnchorElement, ButtonLinkAnchorProps>(
  (
    { children, className, variant = 'primary', size = 'md', leadingIcon, trailingIcon, ...props },
    ref,
  ) => (
    <a ref={ref} className={buttonClassName({ variant, size, className })} {...props}>
      {leadingIcon}
      <span>{children}</span>
      {trailingIcon}
    </a>
  ),
)

ButtonLinkAnchor.displayName = 'ButtonLinkAnchor'

export const ButtonLink = createLink(ButtonLinkAnchor)
export type ButtonLinkProps = ComponentProps<typeof ButtonLink>
