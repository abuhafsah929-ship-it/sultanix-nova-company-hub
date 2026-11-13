# SULTANIX AI Studio — Foundation checkpoint 1A

An isolated product module at `/apps/ai-studio`. The marketing product page remains `/products/ai-studio`.

## Working in this checkpoint

- English/Arabic interface with route-carried `?lang=en` / `?lang=ar`, local `lang`/`dir`, and self-hosted Arabic font.
- A prominent seven-link **AI Studio sections** strip above screen content at every width, an additional desktop sidebar from 901 CSS pixels, a labelled optional mobile menu/dialog, and scoped product styles.
- Three explicitly synthetic sample projects.
- Create, edit, delete, search and filter temporary project metadata.
- Project state exists only in the mounted React provider. Reloading or leaving the Studio resets it. No local/session-storage persistence of project content and no backend request.
- Overview, Projects, Files, Usage, Settings and unavailable-capability previews for Assistant/Writing.
- User-entered project names are not automatically translated.

## Opening and navigating the development preview

Open **`/apps/ai-studio?lang=en`** or **`/apps/ai-studio?lang=ar`** on the development preview host. The port root `/` intentionally remains the existing company homepage; `/products/ai-studio` is its unchanged marketing/detail page, not the application.

All seven destinations—Overview, AI Assistant, Writing Studio, Projects, Files, Usage and Settings—use the same link renderer and destination list. Immediately below the top header and above the main page heading, **AI Studio sections** presents all seven as labelled links at **every width, including normal desktop sizes**. No menu is needed. The visible **Navigation review 2** badge and `data-preview-revision="foundation-nav-r2"` identify this correction in both rendered HTML and the hydrated interface. At 901px and wider the sidebar also remains visible. The labelled **Menu** is an optional additional drawer route on smaller views. Arabic has equivalent labels and RTL layout. Assistant/Writing screens remain explicit unavailable-capability previews, not live AI.

When a sandbox uses a traffic access gate, an unauthenticated bare preview URL can return **Missing traffic access token** before reaching this app. Use the preview opened by Arena and its **Open in new tab** control, then the `/apps/ai-studio?lang=en` path. Do not disable the gate or request/copy credentials to bypass it. A successful in-sandbox request is not proof that the authenticated preview delivered the same page to a remote user.

Navigation regression coverage includes actual link clicks and destination contents, browser back/forward, reloads, active links and embedded desktop-panel widths—not only opening each route independently. Inspect first-screen screenshots of the running build at normal desktop sizes as well. Label headless Chromium checks honestly: they are not a normal headed Google Chrome window or verification of the user's browser.

## Deliberately unavailable

Real authentication, accounts, cloud persistence, file uploads/downloads, AI responses, drafting, image/video generation, provider billing, payments, agents and collaboration. No fake login or impersonated account. Planned workspace cards are not working studios. No API keys, cloud accounts or network service integrations added.

The usage view describes this application preview; it is not an Arena credit counter or a supplier billing balance.

## Route and website isolation

Thin routes live under `src/routes/apps/`. Existing root layout selects Studio chrome by the exact matched route ID `/apps/ai-studio`, never a loose string prefix. The existing per-request QueryClient remains unchanged. Studio styling is route-linked; no global theme/body changes. Portal surfaces have the same explicit product marker and language. Corporate brand assets are reused through `src/components/brand.tsx` without edits.

The only intended existing-file changes are `src/routes/__root.tsx` and the router-generated `src/routeTree.gen.ts`. The latter must never be hand-edited. Existing catalogue facts/status, routes, styles, assets, manifests, lockfile and configuration stay untouched.

## Security boundary — not yet a secure personal workspace

Folder separation is not a security sandbox. Before real data or live services, a separately reviewed Foundation checkpoint must provide supported authentication, server/database ownership checks, Row Level Security, session/cache isolation, private storage, validation, deletion and restore controls. A UI-only project limit is a demo limit, not server-enforced quota protection.

Follow the repository's managed schema, gateway, secrets and generated-file rules. Do not add migrations by hand. Do not connect a paid provider. All future paid execution requires explicit approval, server-side budget reservations and actual usage reconciliation.

Preview routes contain synthetic data only and use noindex metadata. Noindex is not authentication or a release/access gate. Do not push, publish or deploy without separate approval. No real personal/customer information should be entered. Product-level loading/error states do not expose raw error data. Root error reporting remains unchanged; future private-data code must sanitise errors before reporting.

## Review gate

Stop at checkpoint 1A for review. Authentication and account isolation are pending; do not mark the complete Foundation or any AI module finished. No progress to Stage 2 without approval.
