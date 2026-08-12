import { createServerOnlyFn } from '@tanstack/react-start'
import { z } from 'zod'
import { getServerEnv } from './env.server'

const githubRepositorySchema = z.object({
  full_name: z.string(),
  description: z.string().nullable(),
  html_url: z.url(),
  default_branch: z.string(),
  stargazers_count: z.number().int().nonnegative(),
  forks_count: z.number().int().nonnegative(),
  open_issues_count: z.number().int().nonnegative(),
  pushed_at: z.string().nullable(),
  private: z.boolean(),
})

export type GitHubRepository = z.infer<typeof githubRepositorySchema>

export const getGitHubRepository = createServerOnlyFn(
  async (owner: string, repository: string): Promise<GitHubRepository> => {
    const { GITHUB_TOKEN } = getServerEnv()
    if (!GITHUB_TOKEN) throw new Error('GitHub access is not configured. Ask Nico for access.')

    const response = await fetch(
      `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repository)}`,
      {
        headers: {
          Accept: 'application/vnd.github+json',
          Authorization: `Bearer ${GITHUB_TOKEN}`,
          'X-GitHub-Api-Version': '2022-11-28',
        },
      },
    )

    if (!response.ok) throw new Error(`GitHub request failed (${response.status}).`)
    return githubRepositorySchema.parse(await response.json())
  },
)
