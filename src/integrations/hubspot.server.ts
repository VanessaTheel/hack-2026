import { createServerOnlyFn } from '@tanstack/react-start'
import { Client } from '@hubspot/api-client'
import { getServerEnv } from './env.server'

const getHubSpotClient = createServerOnlyFn(() => {
  const { HUBSPOT_ACCESS_TOKEN } = getServerEnv()
  if (!HUBSPOT_ACCESS_TOKEN)
    throw new Error('HubSpot access is not configured. Ask Nico for access.')
  return new Client({ accessToken: HUBSPOT_ACCESS_TOKEN })
})

export const listHubSpotCompanies = createServerOnlyFn(async (limit = 20) => {
  const hubspot = getHubSpotClient()
  return hubspot.crm.companies.basicApi.getPage(
    Math.min(limit, 100),
    undefined,
    ['name', 'domain', 'city', 'industry'],
    undefined,
    undefined,
    false,
  )
})
