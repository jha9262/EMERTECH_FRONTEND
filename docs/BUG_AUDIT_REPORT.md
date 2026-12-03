# Bug Audit Report

## Audit scope and evidence

This report records repository inspection and checks run while preparing the website documentation. It does not claim that every page interaction, mobile breakpoint, external destination, form, or browser console state has been manually verified. The requested scroll/history issue has been identified; implementation and final verification are pending in this documentation-first pass.

## Findings

| Severity | Finding | Root cause / evidence | Files | State |
|---|---|---|---|---|
| High | Back/Forward may return pages at the top instead of their prior scroll offset. | The custom route-change effect in `App.tsx` calls `window.scrollTo(0, 0)` whenever `currentPath` changes and no per-history-entry scroll snapshot is saved/restored. | `src/App.tsx` | Identified; fix pending. |
| High | Home history restoration must include carousel state. | The Home route is a fixed-height horizontal carousel; vertical position is held by the active slide element, not only `window.scrollY`. A route change unmounts Home and loses its component/DOM scroll state. | `src/App.tsx`, `src/pages/HomePage.tsx` | Identified; fix pending. |
| Medium | Clicking a non-interactive area in a Home slide advances the carousel, so scrollbar track/thumb interactions need explicit exclusion. | A click handler is attached to each slide and maps non-interactive clicks to previous/next slide actions. It excludes anchors/buttons/forms but does not identify scrollbar-originated interactions. | `src/pages/HomePage.tsx` | Identified; fix pending. |
| Medium | Routing is custom and duplicated in click handlers rather than using a router library. | `App.tsx` has hand-written route matching, history calls, and pathname normalization; pages and shared links each prevent default and call `onNavigate`. | `src/App.tsx`, navigation components/pages | Existing architecture; docs recorded. |
| Medium | Contact submission depends on runtime EmailJS configuration. | When any required key is missing, submit reports an inline configuration error; it does not fall back to the mailto utility. | `src/components/ContactForm.tsx`, `src/utils/product-utils.ts` | Configuration requirement documented; verify deployment secrets. |
| Medium | Hardware quote form currently reports local simulated success. | `QuoteDrawer` validates fields then uses `setTimeout` to mark a request submitted; there is no request to a backend or CRM. | `src/components/hardware/QuoteDrawer.tsx` | Behavior documented; business/API integration is not implemented. |
| Low | Unknown solution slugs show the Solutions listing instead of Not Found. | The `/solutions/*` branch explicitly returns `<SolutionsPage />` for an unmapped slug. | `src/App.tsx` | Existing behavior; document only. |
| Low | TypeScript check currently fails in the working tree. | `npm run lint` reported `TS2322` in `src/components/SiteHeader.tsx`: a `CZXCX` property is not valid on the header element. `SiteHeader.tsx` has pre-existing uncommitted changes and was not modified during the documentation pass. | `src/components/SiteHeader.tsx` | Reported, not changed. |

## Checks performed

- `npm run build`: passed; Vite produced the production bundle. The build emitted a chunk-size advisory for the main bundle.
- `npm run lint`: failed with the `SiteHeader.tsx` type error noted above.
- `git diff --check`: passed during the scroll fix work before it was interrupted; re-run after subsequent changes.
- A headless browser sequence previously exercised Home → hardware detail → Back → Forward and observed the Home slide offset restored and the detail page offset restored. The working tree was subsequently reset/interrupted before the changes could be retained; this check is not evidence for the current checked-out source. Re-run after final implementation.
- Product listing → detail Back/Forward was attempted, but the synthetic scroll was issued before layout settled; observed offsets were inconsistent, so this is not counted as a pass. Re-run with a stable user-like scroll and confirm actual offsets before claiming coverage.

## Files involved in the requested scroll repair

- `src/App.tsx`: route history, route-change scroll behavior, destination restoration.
- `src/pages/HomePage.tsx`: active slide scroll location and click-to-advance handling.

## Remaining verification

- Implement history-entry snapshots, preserving document scroll and Home slide/offset; distinguish new route navigation from `popstate` restoration.
- Verify Home → product detail → Back → Forward and listing → detail → Back → Forward with settled layout.
- Verify direct route load, refresh, hash links, mouse wheel, scrollbar thumb drag, and interactive click behavior.
- Run production build and TypeScript check again; the existing `SiteHeader.tsx` type error must be resolved or reported explicitly.
- Continue the broader audit with route-by-route interaction, form, responsive, and console checks; documentation alone is not a full functional sign-off.
