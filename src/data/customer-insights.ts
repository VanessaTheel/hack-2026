import { createServerFn } from '@tanstack/react-start'

export type ProfitableCustomer = {
  id: string
  name: string
  domain: string | null
  postHogOrganizationName: string
  annualContractValue: number
  totalRevenue: number | null
  customerHealth: string | null
}

export type OrganizationPageAccess = {
  id: string
  path: string
  pageViews: number
  people: number
  lastVisitedAt: string | null
}

type HubSpotCompanySearchResponse = {
  results: Array<{
    id: string
    properties: Record<string, string | null | undefined>
  }>
  paging?: {
    next?: {
      after?: string
    }
  }
}

type PostHogQueryResponse = {
  results?: unknown[][]
}

async function getServerEnvironment() {
  const { getServerEnv } = await import('#/integrations/env.server')
  return getServerEnv()
}

async function queryPostHog(hogql: string): Promise<PostHogQueryResponse> {
  const { POSTHOG_HOST, POSTHOG_PERSONAL_API_KEY, POSTHOG_PROJECT_ID } =
    await getServerEnvironment()
  if (!POSTHOG_PERSONAL_API_KEY || !POSTHOG_PROJECT_ID) {
    throw new Error('PostHog access is not configured. Ask Nico for access.')
  }

  const response = await fetch(`${POSTHOG_HOST}/api/projects/${POSTHOG_PROJECT_ID}/query/`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${POSTHOG_PERSONAL_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ query: { kind: 'HogQLQuery', query: hogql } }),
  })

  if (!response.ok) throw new Error(`PostHog query failed (${response.status}).`)
  return (await response.json()) as PostHogQueryResponse
}

function escapeHogQLString(value: string) {
  return value.replaceAll('\\', '\\\\').replaceAll("'", "\\'")
}

function normalizeOrganizationName(value: string) {
  return value.trim().toLocaleLowerCase()
}

async function getPostHogOrganizations() {
  const response = await queryPostHog(`
    SELECT DISTINCT properties.org_name AS organization_name
    FROM events
    WHERE event = '$pageview'
      AND properties.org_name IS NOT NULL
    LIMIT 1000
  `)

  return new Map(
    (response.results || []).map((row) => {
      const organizationName = String(row[0])
      return [normalizeOrganizationName(organizationName), organizationName]
    }),
  )
}

export const getTopProfitableCustomers = createServerFn({ method: 'GET' }).handler(async () => {
  const { HUBSPOT_ACCESS_TOKEN } = await getServerEnvironment()
  if (!HUBSPOT_ACCESS_TOKEN)
    throw new Error('HubSpot access is not configured. Ask Nico for access.')

  const postHogOrganizations = await getPostHogOrganizations()
  const customers: ProfitableCustomer[] = []
  let after: string | undefined

  do {
    const response = await fetch('https://api.hubapi.com/crm/v3/objects/companies/search', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${HUBSPOT_ACCESS_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        filterGroups: [
          {
            filters: [
              { propertyName: 'hs_current_customer', operator: 'EQ', value: 'yes' },
              { propertyName: 'total_carr_summ_ai', operator: 'HAS_PROPERTY' },
            ],
          },
        ],
        sorts: ['-total_carr_summ_ai'],
        properties: [
          'name',
          'domain',
          'total_carr_summ_ai',
          'total_revenue',
          'customer_success_stimmung_summ_ai',
        ],
        limit: 100,
        after,
      }),
    })

    if (!response.ok) throw new Error(`HubSpot request failed (${response.status}).`)
    const data = (await response.json()) as HubSpotCompanySearchResponse

    for (const company of data.results) {
      const name = company.properties.name || 'Unnamed customer'
      const postHogOrganizationName = postHogOrganizations.get(normalizeOrganizationName(name))
      if (!postHogOrganizationName) continue

      customers.push({
        id: company.id,
        name,
        domain: company.properties.domain || null,
        postHogOrganizationName,
        annualContractValue: Number(company.properties.total_carr_summ_ai || 0),
        totalRevenue: company.properties.total_revenue
          ? Number(company.properties.total_revenue)
          : null,
        customerHealth: company.properties.customer_success_stimmung_summ_ai || null,
      })
    }

    after = data.paging?.next?.after
  } while (after && customers.length < 10)

  return customers.slice(0, 10)
})

export const getTopPagesForOrganization = createServerFn({ method: 'GET' })
  .validator((data: { organizationName: string }) => data)
  .handler(async ({ data }) => {
    const organizationName = escapeHogQLString(data.organizationName)
    const response = await queryPostHog(`
      SELECT
        properties.$pathname AS path,
        count() AS page_views,
        count(DISTINCT distinct_id) AS people,
        max(timestamp) AS last_visited_at
      FROM events
      WHERE event = '$pageview'
        AND lower(properties.org_name) = lower('${organizationName}')
        AND properties.$pathname IS NOT NULL
      GROUP BY path
      ORDER BY page_views DESC
      LIMIT 10
    `)

    return (response.results || []).map((row) => ({
      id: String(row[0] || '/'),
      path: String(row[0] || '/'),
      pageViews: Number(row[1] || 0),
      people: Number(row[2] || 0),
      lastVisitedAt: row[3] ? String(row[3]) : null,
    })) satisfies OrganizationPageAccess[]
  })
