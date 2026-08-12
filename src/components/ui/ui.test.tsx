import {
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRouter,
} from '@tanstack/react-router'
import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Button, ButtonLink, type ButtonLinkProps } from './button'
import { Card } from './card'
import { Logo } from './logo'
import { Sidebar } from './sidebar'
import { StatusIndicator } from './status-indicator'
import { Tabs } from './tabs'

describe('brand UI components', () => {
  it('changes tabs with an accessible selected state', () => {
    const onValueChange = vi.fn()
    render(
      <Tabs
        items={[
          { id: 'today', label: 'Today', content: 'Today panel' },
          { id: 'week', label: 'This week', content: 'Week panel' },
        ]}
        value="today"
        onValueChange={onValueChange}
      />,
    )

    const todayTab = screen.getByRole('tab', { name: 'Today' })
    const weekTab = screen.getByRole('tab', { name: 'This week' })
    expect(todayTab).toHaveAttribute('aria-selected', 'true')
    expect(todayTab).toHaveAttribute('aria-controls', screen.getByRole('tabpanel').id)
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Today panel')
    for (const tab of screen.getAllByRole('tab')) {
      expect(document.getElementById(tab.getAttribute('aria-controls') ?? '')).not.toBeNull()
    }

    fireEvent.keyDown(todayTab, { key: 'ArrowRight' })
    expect(onValueChange).toHaveBeenCalledWith('week')
    expect(weekTab).toHaveFocus()
  })

  it('disables loading buttons to prevent duplicate actions', () => {
    render(<Button loading>Save</Button>)
    expect(screen.getByRole('button', { name: 'Save' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Save' })).toHaveAttribute('type', 'button')
  })

  it('allows an explicit submit button type', () => {
    render(<Button type="submit">Submit</Button>)
    expect(screen.getByRole('button', { name: 'Submit' })).toHaveAttribute('type', 'submit')
  })

  it('renders navigation actions as router-aware links', async () => {
    vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined)
    const linkProps: ButtonLinkProps = {
      to: '/core-ui',
      children: 'Explore Core UI',
    }
    const rootRoute = createRootRoute({
      component: () => <ButtonLink {...linkProps} />,
    })
    const router = createRouter({
      routeTree: rootRoute,
      history: createMemoryHistory({ initialEntries: ['/'] }),
    })
    await router.load()

    render(<RouterProvider router={router} />)
    expect(screen.getByRole('link', { name: 'Explore Core UI' })).toHaveAttribute(
      'href',
      '/core-ui',
    )
  })

  it('exposes one named logo with intrinsic image dimensions', () => {
    render(<Logo />)

    const logo = screen.getByRole('img', { name: 'SUMM AI' })
    const image = logo.querySelector('img')
    expect(logo).toBeVisible()
    expect(image).toHaveAttribute('width', '32')
    expect(image).toHaveAttribute('height', '32')
    expect(image).toHaveAttribute('alt', '')
  })

  it('renders a readable status label', () => {
    render(<StatusIndicator label="Connected" tone="success" />)
    expect(screen.getByText('Connected')).toBeVisible()
  })

  it('supports nested card heading levels', () => {
    render(<Card title="Nested sample" titleAs="h3" />)
    expect(screen.getByRole('heading', { name: 'Nested sample', level: 3 })).toBeVisible()
  })

  it('keeps the sidebar vertical at every viewport size', () => {
    const onItemChange = vi.fn()
    render(
      <Sidebar
        items={[
          {
            id: 'overview',
            kind: 'link',
            label: 'Overview',
            icon: <span>O</span>,
            href: '/overview',
          },
        ]}
        activeItem="overview"
        onItemChange={onItemChange}
        footerItems={[
          {
            id: 'help',
            kind: 'action',
            label: 'Help',
            icon: <span>?</span>,
            onSelect: vi.fn(),
          },
        ]}
        user={{ initials: 'HT', label: 'Hackathon team' }}
      />,
    )

    expect(screen.getByRole('complementary')).toHaveClass('h-screen', 'w-[76px]', 'flex-col')
    expect(screen.getByRole('complementary')).not.toHaveClass('w-full')
    expect(screen.getByRole('link', { name: 'Overview' })).toHaveAttribute('href', '/overview')
    expect(screen.getByLabelText('Hackathon team')).toHaveTextContent('HT')
    fireEvent.click(screen.getByRole('button', { name: 'Help' }))
    expect(onItemChange).toHaveBeenCalledWith('help')
    expect(screen.getByRole('button', { name: 'Help' })).not.toHaveAttribute('aria-pressed')
  })
})
