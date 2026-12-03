# Storefront Completion Implementation Plan

**Goal:** Complete product discovery, persistent favorites, and multi-product WhatsApp enquiries without replacing the existing visual design or photographs.

**Architecture:** Keep server-rendered page headings and product data. Add a client catalog and a shared browser-local store for favorites and quote lines. Validate stored data against the catalog before displaying or exporting it. No customer account, payment, or backend is introduced.

**Tech Stack:** Next.js App Router, React, TypeScript, existing CSS, Playwright.

## Constraints

- Preserve existing colors, typefaces, room scenes, footer credit, and product row layout.
- Add compact controls only where the requested actions need them.
- Keep original image assets unchanged.
- Never send a WhatsApp message automatically; expose a link for the visitor.
- Working hours approved for selection: Monday–Saturday 09:00–19:00; Sunday closed.

## 1. Browser regression coverage

- [x] Add tests in `tests/catalog.spec.ts` for Turkish search, room filtering, clearing filters, persisted favorites, selected finishes, quantity edits, removal, empty results, corrupt storage recovery, and mobile overflow.
- [x] Run against the existing build and confirm missing feature failures.

## 2. Browser-local selections

- [x] Create `lib/selections.ts`: versioned validated storage model, catalog-aware favorites, quote lines keyed by product and finish, quantity bounds, and WhatsApp message generation.
- [x] Create `components/use-selections.ts`: hydration-safe subscription with `useSyncExternalStore`, same-tab and cross-tab notifications, and in-memory fallback when storage is blocked.
- [x] Create `components/product-actions.tsx`: shared favorite and quote controls, screen-reader feedback, current finish support.

## 3. Catalog and enquiry flow

- [x] Create `components/catalog.tsx`: controlled search, room filter, favorites-only switch, result count, reset, empty state, existing room sections and rows.
- [x] Create `components/quote-list.tsx`: selected products, finish and quantity inputs, remove and clear actions, WhatsApp link with every line and finish.
- [x] Use the catalog from `app/katalog/page.tsx`; reuse actions in `components/product-detail.tsx` and reset product-local finish when route changes.
- [x] Add responsive CSS using existing tokens. Keep footer signature and main page composition intact.
- [x] Set approved working hours in `content/site.ts`.

## 4. Verification and handoff

- [x] Run lint, typecheck, production build, browser behavior tests, dependency audit, and diff checks.
- [x] Inspect 320px, 390px, and desktop screenshots before updating only intentionally changed visual baselines.
- [x] Document scripts and browser-local persistence in README. Commit and push the completed changes to the already-authorized GitHub repository after checks pass.

## Verification results

- ESLint and TypeScript passed.
- Production build generated all routes successfully.
- Playwright: 39 passed, 1 intentionally skipped mobile-only check in the desktop project.
- Narrow-phone and desktop screenshots inspected; existing colors, typography, photo assets, and footer signature preserved.
- `pnpm audit` and `pnpm peers check`: no known vulnerabilities or peer issues.
- Read-only code review: no actionable findings.
