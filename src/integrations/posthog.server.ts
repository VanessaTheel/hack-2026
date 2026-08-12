import { createServerOnlyFn } from '@tanstack/react-start'
import { getServerEnv } from './env.server'
import {
  createPostHogReader,
  type PostHogEventWindow,
  type PostHogTopEventsInput,
} from './posthog-reader'

const postHogReader = createPostHogReader(getServerEnv)

export type { PostHogEventWindow, PostHogTopEventsInput }

export const getPostHogEventCount = createServerOnlyFn(async (input: PostHogEventWindow = {}) =>
  postHogReader.getEventCount(input),
)

export const getPostHogTopEvents = createServerOnlyFn(async (input: PostHogTopEventsInput = {}) =>
  postHogReader.getTopEvents(input),
)
