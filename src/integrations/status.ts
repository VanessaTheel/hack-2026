import { createServerFn } from '@tanstack/react-start'

export type IntegrationStatus = {
  id: 'notion' | 'posthog' | 'hubspot' | 'github'
  name: string
  description: string
  configured: boolean
}

export const getIntegrationStatuses = createServerFn({ method: 'GET' }).handler(async () => {
  const { getServerEnv } = await import('./env.server')
  const env = getServerEnv()

  return [
    {
      id: 'notion',
      name: 'Notion',
      description: 'Pages, plans and team knowledge',
      configured: Boolean(env.NOTION_TOKEN),
    },
    {
      id: 'posthog',
      name: 'PostHog',
      description: 'Product usage and live activity',
      configured: Boolean(env.POSTHOG_PERSONAL_API_KEY && env.POSTHOG_PROJECT_ID),
    },
    {
      id: 'hubspot',
      name: 'HubSpot',
      description: 'Companies and customer context',
      configured: Boolean(env.HUBSPOT_ACCESS_TOKEN),
    },
    {
      id: 'github',
      name: 'GitHub',
      description: 'Repositories and project activity',
      configured: Boolean(env.GITHUB_TOKEN),
    },
  ] satisfies IntegrationStatus[]
})
