import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createPostHogReader } from './posthog-reader'

const fetchMock = vi.fn()

const createReader = () =>
  createPostHogReader(
    () => ({
      POSTHOG_HOST: 'https://posthog.example.com',
      POSTHOG_PERSONAL_API_KEY: 'test-key',
      POSTHOG_PROJECT_ID: '42',
    }),
    fetchMock as typeof fetch,
  )

beforeEach(() => {
  fetchMock.mockReset()
  vi.stubGlobal('fetch', fetchMock)
})

describe('PostHog read helpers', () => {
  it('runs a bounded named query with a timeout and returns a narrow result', async () => {
    const reader = createReader()
    fetchMock.mockResolvedValue(
      Response.json({ columns: ['event', 'count'], results: [['pageview', 12]] }),
    )

    await expect(reader.getTopEvents({ days: 7, limit: 3 })).resolves.toEqual([
      { event: 'pageview', count: 12 },
    ])

    const [url, request] = fetchMock.mock.calls[0] as [string, RequestInit]
    const body = JSON.parse(String(request.body)) as {
      name: string
      query: { query: string }
    }

    expect(url).toBe('https://posthog.example.com/api/projects/42/query/')
    expect(request.method).toBe('POST')
    expect(request.signal).toBeInstanceOf(AbortSignal)
    expect(body.name).toBe('office-display-top-events')
    expect(body.query.query).toContain('INTERVAL 7 DAY')
    expect(body.query.query).toMatch(/LIMIT 3$/)
  })

  it('rejects unsafe query bounds before making a request', async () => {
    const reader = createReader()
    await expect(reader.getTopEvents({ days: 365, limit: 100 })).rejects.toThrow()
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('deduplicates identical reads for a short period', async () => {
    const reader = createReader()
    fetchMock.mockResolvedValue(Response.json({ results: [[5]] }))

    const [first, second] = await Promise.all([
      reader.getEventCount({ days: 8 }),
      reader.getEventCount({ days: 8 }),
    ])

    expect(first).toEqual({ count: 5, days: 8 })
    expect(second).toEqual(first)
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })

  it('rejects malformed PostHog responses', async () => {
    const reader = createReader()
    fetchMock.mockResolvedValue(Response.json({ results: [['not-a-number', 'invalid']] }))
    await expect(reader.getTopEvents({ days: 9, limit: 2 })).rejects.toThrow()
  })
})
