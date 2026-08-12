import { z } from 'zod'

const isValidTimeZone = (timeZone: string) => {
  try {
    new Intl.DateTimeFormat('en', { timeZone }).format()
    return true
  } catch {
    return false
  }
}

const publicEnvSchema = z.object({
  VITE_OFFICE_NAME: z.string().trim().min(1).default('Berlin office'),
  VITE_OFFICE_TIME_ZONE: z
    .string()
    .trim()
    .min(1)
    .default('Europe/Berlin')
    .refine(isValidTimeZone, 'Use a valid IANA timezone, for example Europe/Berlin.'),
})

export const publicEnv = publicEnvSchema.parse({
  VITE_OFFICE_NAME: import.meta.env.VITE_OFFICE_NAME,
  VITE_OFFICE_TIME_ZONE: import.meta.env.VITE_OFFICE_TIME_ZONE,
})
