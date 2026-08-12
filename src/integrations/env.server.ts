import { createServerOnlyFn } from '@tanstack/react-start'
import { config } from 'dotenv'
import { z } from 'zod'

const optionalSecret = z.preprocess(
  (value) => (value === '' ? undefined : value),
  z.string().min(1).optional(),
)

const serverEnvSchema = z.object({
  NOTION_TOKEN: optionalSecret,
  POSTHOG_PERSONAL_API_KEY: optionalSecret,
  POSTHOG_PROJECT_ID: optionalSecret,
  POSTHOG_HOST: z.preprocess(
    (value) => (value === '' || value === undefined ? 'https://posthog.auraflows.de' : value),
    z.url(),
  ),
  HUBSPOT_ACCESS_TOKEN: optionalSecret,
  GITHUB_TOKEN: optionalSecret,
})

export type ServerEnv = z.infer<typeof serverEnvSchema>

export const getServerEnv = createServerOnlyFn((): ServerEnv => {
  config({ quiet: true })
  return serverEnvSchema.parse(process.env)
})
