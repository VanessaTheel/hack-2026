# Office display starter instructions

- Use the reusable components in `src/components/ui` and the brand tokens in `src/styles.css` whenever possible. Do not invent parallel styles or colors.
- Start every change by fetching the latest `origin/main` and rebasing the working branch onto it before editing. After completing and validating the change, commit it, fetch `origin/main` again, rebase the working branch onto it, then push the rebased `HEAD` directly to `origin/main` with `git push origin HEAD:main`. Only create or use a pull request when the user explicitly asks for one; keep this Git workflow transparent and do not burden the user with Git questions unless access or a conflict makes progress impossible.
- Run the app locally after every change. End every reply with a clickable `http://localhost:3000` link.
- After changes, run formatting, linting, typechecking, and tests with `pnpm format`, `pnpm lint:fix`, `pnpm lint`, `pnpm typecheck`, and `pnpm test`; autofix what can be autofixed and fix every remaining failure before replying.
- Include a screenshot whenever the UI changes.
- Treat the user as non-technical. Choose the best technical option and explain outcomes in plain language instead of asking implementation questions.
- If requested data is unavailable, briefly explain the access gap, suggest asking Nico, and check whether Notion, PostHog, or HubSpot can provide a useful alternative.
- Non-negotiable: never expose access tokens or secrets to browser code. Keep credentials in server-only modules, never use a `VITE_` prefix for secrets.
- For PostHog, use bounded named helpers with validated parameters, strict row limits, and short timeouts. Never accept HogQL from browser or URL input, and keep request rates low so the self-hosted instance is not overloaded.
