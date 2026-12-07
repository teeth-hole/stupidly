<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Stupidly UI architecture

- Organize UI by feature using the project's FSD structure. Put public-facing feature components under `src/features/frontend/<feature>/` and admin feature components under `src/features/admin/<feature>/`.
- Within each feature, put the screen layout in `screens/Layout.tsx`, feature UI pieces in `components/`, React hooks in `hooks/`, and API calls and other helpers in `utility/`. Add these folders as the feature needs them.
- Use shadcn/ui as the component foundation for both public and admin screens. Keep the shared shadcn components in `src/component/ui/`.
- Build feature components by importing and composing the relevant shadcn components. Keep feature-specific styles, labels, state, and actions in the feature component.
- For example, `src/features/frontend/feed/components/LikeButton.tsx` composes the shadcn `Button` from `src/component/ui/button.tsx` and adds the reaction count, selected state, and click behavior. The feed renders `LikeButton`. Admin screens compose their own feature components the same way.

## Stupidly implementation and API

- Use the simplest readable implementation that meets the feature requirements. Reuse existing code and add abstractions only when they solve a concrete problem.
- Access database-backed data through HTTP APIs from both public and admin screens. Put request validation and HTTP responses in Next.js Route Handlers, business rules in Services, and Prisma queries in Repositories.
- Let the Service decide which database operations to perform and whether the operation is allowed. Keep the Prisma queries and transaction handling in the Repository. Use one transaction when a business rule must check data and write atomically.
- Match API route folders and URL segments to their feature folders. For example, `src/features/frontend/feed/` maps to `src/app/api/frontend/feed/route.ts` and `/api/frontend/feed`. Apply the same convention to `src/features/admin/<feature>/` and `/api/admin/<feature>`.
- Use TanStack Query in feature hooks for client API reads and writes. After a successful mutation, invalidate the affected query keys when the data needs to be refetched.

## Git workflow

- Commit one cohesive feature, fix, or documentation change at a time. Split unrelated changes into separate commits.
- Use `type(scope): description` for each commit subject. Choose a scope that names the affected feature or area, such as `feat(admin): add the dashboard` or `fix(auth): refresh the session after login`.
