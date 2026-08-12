import { z } from 'zod'

const REQUEST_TIMEOUT_MS = 8_000
const CACHE_TTL_MS = 30_000
const MAX_RESULT_ROWS = 25

const postHogResponseSchema = z.object({
  columns: z.array(z.string()).optional(),
  results: z.array(z.array(z.unknown())).max(MAX_RESULT_ROWS),
})

type PostHogQueryResponse = z.infer<typeof postHogResponseSchema>
type CacheEntry = { expiresAt: number; request: Promise<PostHogQueryResponse> }
type PostHogConfig = {
  POSTHOG_HOST: string
  POSTHOG_PERSONAL_API_KEY?: string
  POSTHOG_PROJECT_ID?: string
}

const eventWindowSchema = z.object({
  days: z.number().int().min(1).max(90).default(7),
})

const topEventsInputSchema = eventWindowSchema.extend({
  limit: z.number().int().min(1).max(MAX_RESULT_ROWS).default(10),
})

const eventCountRowsSchema = z.array(z.tuple([z.coerce.number().int().nonnegative()])).length(1)
const topEventRowsSchema = z.array(z.tuple([z.string(), z.coerce.number().int().nonnegative()]))

export type PostHogEventWindow = z.input<typeof eventWindowSchema>
export type PostHogTopEventsInput = z.input<typeof topEventsInputSchema>

export function createPostHogReader(
  getConfig: () => PostHogConfig,
  fetchRequest: typeof fetch = fetch,
) {
  const queryCache = new Map<string, CacheEntry>()

  const runNamedQuery = async (name: string, query: string): Promise<PostHogQueryResponse> => {
    const cacheKey = `${name}:${query}`
    const cached = queryCache.get(cacheKey)
    if (cached && cached.expiresAt > Date.now()) return cached.request

    const request = executeQuery(name, query)
    queryCache.set(cacheKey, { expiresAt: Date.now() + CACHE_TTL_MS, request })

    try {
      return await request
    } catch (error) {
      if (queryCache.get(cacheKey)?.request === request) queryCache.delete(cacheKey)
      throw error
    }
  }

  const executeQuery = async (name: string, query: string): Promise<PostHogQueryResponse> => {
    const { POSTHOG_HOST, POSTHOG_PERSONAL_API_KEY, POSTHOG_PROJECT_ID } = getConfig()
    if (!POSTHOG_PERSONAL_API_KEY || !POSTHOG_PROJECT_ID) {
      throw new Error('PostHog access is not configured. Ask Nico for access.')
    }

    const response = await fetchRequest(
      `${POSTHOG_HOST}/api/projects/${POSTHOG_PROJECT_ID}/query/`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${POSTHOG_PERSONAL_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query: { kind: 'HogQLQuery', query }, name }),
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      },
    )

    if (!response.ok) throw new Error(`PostHog query failed (${response.status}).`)
    return postHogResponseSchema.parse(await response.json())
  }

  return {
    async getEventCount(input: PostHogEventWindow = {}): Promise<{ count: number; days: number }> {
      const { days } = eventWindowSchema.parse(input)
      const response = await runNamedQuery(
        'office-display-event-count',
        `SELECT count() FROM events WHERE timestamp >= now() - INTERVAL ${days} DAY LIMIT 1`,
      )
      const [[count]] = eventCountRowsSchema.parse(response.results)
      return { count, days }
    },

    async getTopEvents(
      input: PostHogTopEventsInput = {},
    ): Promise<Array<{ event: string; count: number }>> {
      const { days, limit } = topEventsInputSchema.parse(input)
      const response = await runNamedQuery(
        'office-display-top-events',
        `SELECT event, count() AS count FROM events WHERE timestamp >= now() - INTERVAL ${days} DAY GROUP BY event ORDER BY count DESC LIMIT ${limit}`,
      )

      return topEventRowsSchema.parse(response.results).map(([event, count]) => ({
        event,
        count,
      }))
    },
  }
}
