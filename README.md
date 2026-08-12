# SUMM AI office display starter

A ready-to-use foundation for hackathon teams building web apps for the large office monitor. The home page is a focused starting canvas, with an interactive SUMM AI component gallery at `/core-ui` ready for teams to copy from. Bee Mode spritesheets and safe read-only connection helpers for Notion, PostHog, HubSpot, and GitHub are included too.

## Start here

You need Node.js 22+ and pnpm.

```bash
pnpm install
cp .env.example .env
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

The app runs without credentials. Use the button on the home page to browse the component gallery, then replace the starting canvas with your team's idea. Ask Nico for any read-only integration values you need and add them to `.env`.

## Production deployment

The supported production target is a Node.js 22+ server or container. Nitro packages the TanStack Start server and static browser assets into a deployable `.output` directory.

Install, validate, and build the app in the deployment environment:

```bash
pnpm install --frozen-lockfile
pnpm check
```

Provide the same server-only environment variables described in `.env.example`, then start the built app:

```bash
HOST=0.0.0.0 PORT=3000 pnpm start
```

The process serves both the browser assets and server-rendered routes. Put it behind your hosting provider's HTTPS proxy and use its health/restart controls. Rebuild before each release; `pnpm start` intentionally runs the existing production build and does not rebuild it.

## What is included

- TypeScript, React 19, TanStack Start, Vite, and Tailwind CSS 4
- Oxc formatting and linting through `oxfmt` and `oxlint`
- Vitest and Testing Library
- Zod-validated environment variables loaded with dotenv
- Server-only Notion, PostHog, HubSpot, and GitHub read helpers
- SUMM AI brand colors and bundled Inter font
- Reusable headers, buttons, cards, tabs, status indicators, dialogs, sidebar, table, pagination, logo, inputs, and dropdowns
- Bee Mode spritesheets ready to use from `public/bee`
- Responsive layout and reduced-motion support

## Bee Mode spritesheets

The existing Auraflow Bee Mode artwork is included in the repository and available directly from the running app:

- [`public/bee/bee-sprite-sheet.png`](public/bee/bee-sprite-sheet.png) — full 8×11 spritesheet; served at `/bee/bee-sprite-sheet.png`
- [`public/bee/bumblebow-extra-animations.png`](public/bee/bumblebow-extra-animations.png) — 8×9 extra-animation spritesheet; served at `/bee/bumblebow-extra-animations.png`

Both files are also stored in `public/bee` so teams can import, copy, or open them without additional access.

## Reusable UI

Import components from one place:

```tsx
import { Button, ButtonLink, Card, StatusIndicator, Table } from '#/components/ui'

export function ComponentGalleryLink() {
  return <ButtonLink to="/core-ui">Browse components</ButtonLink>
}
```

Brand values live as Tailwind theme tokens in `src/styles.css`, for example `bg-brand-60`, `text-brand-100`, `border-gray-30`, and `bg-warning-20`. Reuse these instead of adding one-off hex colors.

Use `ButtonLink` with TanStack Router's `to`, `params`, and `search` properties for routes inside the app. Use a regular anchor only for external websites, downloads, email addresses, or same-page fragments.

## Safe connections

Secrets use unprefixed environment names and are read only inside server-protected functions in `src/integrations`.

- `notion.server.ts` searches all pages explicitly shared with the integration.
- `posthog.server.ts` exposes bounded event-count and top-event reads against SUMM AI's self-hosted PostHog instance.
- `hubspot.server.ts` lists companies with read-only methods.
- `github.server.ts` reads repository details with a fine-grained token.
- `status.ts` returns safe connection states to the browser; it never returns credentials.

The `.env.example` file contains server-only integration settings; office name and time zone use safe built-in defaults in `src/lib/public-env.ts`.

Create dedicated read-only credentials for the hackathon. In Notion, share only the pages teams may read; in HubSpot, grant only read scopes for the CRM objects being shown; in PostHog, use a personal API key with Query Read access limited to the intended project; and in GitHub, use a fine-grained token limited to the required repositories and read permissions. The exported helpers deliberately expose only read operations, not authenticated clients or tokens. Add new PostHog reads as named, parameter-validated server helpers with strict row and time limits—never accept HogQL from a browser or URL parameter.

Before using real data, select only the fields the screen needs. Avoid displaying personal or confidential information on the shared monitor.

## Quality checks

```bash
pnpm format
pnpm lint:fix
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

Run everything that does not modify files with `pnpm check`.

## Project structure

```text
src/
  components/ui/     reusable SUMM AI component library
  integrations/      server-only read connections and safe status endpoint
  routes/             TanStack Start pages
  test/               test setup
  styles.css          Tailwind theme and global styles
public/
  summ-logomark.svg   shared brand asset
```
