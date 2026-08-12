import { createServerOnlyFn } from '@tanstack/react-start'
import { Client } from '@notionhq/client'
import { getServerEnv } from './env.server'

const getNotionClient = createServerOnlyFn(() => {
  const { NOTION_TOKEN } = getServerEnv()
  if (!NOTION_TOKEN) throw new Error('Notion access is not configured. Ask Nico for access.')
  return new Client({ auth: NOTION_TOKEN })
})

export const listNotionPages = createServerOnlyFn(async (limit = 20) => {
  const notion = getNotionClient()
  return notion.search({
    page_size: Math.min(limit, 100),
    filter: { property: 'object', value: 'page' },
    sort: { direction: 'descending', timestamp: 'last_edited_time' },
  })
})
