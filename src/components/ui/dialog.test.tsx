import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Dialog } from './dialog'

describe('Dialog', () => {
  it('connects its visible title to the dialog accessible name', () => {
    render(
      <Dialog open onOpenChange={vi.fn()} title="Add an office card">
        Card form
      </Dialog>,
    )

    expect(screen.getByRole('dialog', { name: 'Add an office card' })).toBeVisible()
  })
})
