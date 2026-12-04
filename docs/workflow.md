# Website session workflow

Status: living — last reviewed 2026-12-04

## Start a session

Use the [shared session rules](../../werkflow-business/docs/workflow.md#establish-the-current-context) to establish repository freshness, clean or dirty state, and active writers. Apply them to the website before editing and to business sources before relying on them.

Open this repo for page implementation. Read the business offer, avatar, acquisition context, and copy standard as the task requires. Use the app's verified release evidence for availability claims.

If a sibling is busy, do not pull, switch, stash, or reset it. Read a completed committed version or report the missing evidence. Do not base current product claims on the app's dirty working tree.

## Review a change

For documentation and skills, follow the [shared review procedure](../../werkflow-business/docs/workflow.md#review-a-change). Check this repo's doc index, relative links and fragments, both skill mirrors, shared-skill parity with business, and the CLAUDE.md import of the local AGENTS.md.

For page implementation, use the root application checks described in [Local design checks](#local-design-checks). Review each page's audience, offer revision, claims, German copy, reading level, accessible interaction, and mobile layout. Do not invent test commands or treat an untested design study as an accepted or deployed page.

Finish with a deletion pass. Remove unused files, duplicate facts, speculative scaffolding, and copy that does not help the reader act.

## Publish separately from the app

Commit and push on your own once the change is not risky. Publication requires authorization for the relevant hosting action. GitHub publication alone does not launch a page.

The Vercel project `werkflow-website` builds every branch as a preview and `main` as production. Production serves werk-flow.app and www.werk-flow.app once the owner has attached them; DNS stays at Namecheap, and only the owner changes it. Merging to `main` therefore publishes the public pages, so a change to `/`, `/impressum` or `/datenschutz` needs the same care as any publication. The design studies are hidden on those domains by `proxy.ts`. The app's main is staging on DEV; its production branch is PROD and provides production release evidence. Its Supabase projects and release procedure remain separate from website delivery.

Record the business revision and product-release evidence used by a published page. After an offer or relevant product change, review affected live pages against those sources. This is an editorial responsibility until a real check is implemented.

## Local design checks

The root application owns every route. Run bun run lint, bun run typecheck, and bun run build from the repository root; there is no second application to build. The [Astra README](../astra/README.md), [Opus README](../opus/README.md), and [Fable README](../fable/README.md) own their design decisions, claim boundaries, and review notes. Review the affected routes on desktop and mobile, including the shared switcher, dialogs, local form validation, workflow tabs, and FAQ. Every enquiry flow is a local simulation and has no submission service.
