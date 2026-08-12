import type { ReactNode } from 'react'
import { Logo } from './logo'
import { cn } from './utils'

type SidebarItemBase = {
  id: string
  label: string
  icon: ReactNode
}

export type SidebarItem =
  | (SidebarItemBase & { kind: 'link'; href: string })
  | (SidebarItemBase & { kind: 'action'; onSelect: () => void })

export type SidebarUser = {
  initials: string
  label: string
  href?: string
}

type SidebarProps = {
  items: SidebarItem[]
  activeItem?: string
  onItemChange?: (id: string) => void
  footerItems?: SidebarItem[]
  user?: SidebarUser
  className?: string
}

export function Sidebar({
  items,
  activeItem,
  onItemChange,
  footerItems = [],
  user,
  className,
}: SidebarProps) {
  return (
    <aside
      className={cn(
        'sticky top-0 flex h-screen w-[76px] shrink-0 flex-col items-center justify-between bg-brand-100 px-2 py-5 text-white',
        className,
      )}
    >
      <div className="flex flex-col items-center gap-4">
        <Logo compact inverse className="mb-2" />
        <nav className="flex flex-col items-center gap-1" aria-label="Main navigation">
          {items.map((item) => (
            <SidebarControl
              key={item.id}
              item={item}
              active={activeItem === item.id}
              onSelect={() => onItemChange?.(item.id)}
            />
          ))}
        </nav>
      </div>
      <div className="flex flex-col items-center gap-1" aria-label="Sidebar utilities">
        {footerItems.map((item) => (
          <SidebarControl
            key={item.id}
            item={item}
            active={activeItem === item.id}
            onSelect={() => onItemChange?.(item.id)}
          />
        ))}
        {user && <SidebarUserControl user={user} />}
      </div>
    </aside>
  )
}

type SidebarControlProps = {
  item: SidebarItem
  active: boolean
  onSelect: () => void
}

function SidebarControl({ item, active, onSelect }: SidebarControlProps) {
  const isCurrentLink = item.kind === 'link' && active
  const className = cn(
    'grid size-10 place-items-center rounded-xl text-brand-20 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-30',
    isCurrentLink && 'bg-brand-60 text-white',
  )
  const content = <span aria-hidden="true">{item.icon}</span>
  const handleSelect = () => {
    if (item.kind === 'action') item.onSelect()
    onSelect()
  }

  if (item.kind === 'link') {
    return (
      <a
        href={item.href}
        aria-label={item.label}
        aria-current={isCurrentLink ? 'page' : undefined}
        title={item.label}
        className={className}
        onClick={handleSelect}
      >
        {content}
      </a>
    )
  }

  return (
    <button
      type="button"
      aria-label={item.label}
      title={item.label}
      className={className}
      onClick={handleSelect}
    >
      {content}
    </button>
  )
}

function SidebarUserControl({ user }: { user: SidebarUser }) {
  const className =
    'mt-2 grid size-10 place-items-center rounded-xl bg-brand-60 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-30'
  const initials = <span aria-hidden="true">{user.initials}</span>

  if (user.href) {
    return (
      <a href={user.href} aria-label={user.label} title={user.label} className={className}>
        {initials}
      </a>
    )
  }

  return (
    <span role="img" aria-label={user.label} title={user.label} className={className}>
      {initials}
    </span>
  )
}
