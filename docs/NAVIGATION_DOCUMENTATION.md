# Navigation Documentation

## Router and history

`src/App.tsx` contains the route table. The project does not use React Router; page navigation is handled with native History API calls and a pathname switch. Page components receive `onNavigate(path)`. Most internal anchors prevent the browser's default navigation and call `onNavigate`; the handler creates a same-tab `history.pushState` entry and updates React state. A `popstate` listener reads the new URL and renders the corresponding page.

Direct route entry uses `window.location.pathname`. The app also recognizes a legacy `#/...` route form. Production hosting must serve the SPA document for deep paths to support refresh/direct URL access.

## Route table

| URL(s) | Rendered page |
|---|---|
| `/` | Home |
| `/products/`, `/hardware/catalogue/` | Hardware catalogue |
| `/hardware/`, `/hardware/specification/`, `/hardware/specifications/`, `/products/hardware/`, `/products/hardware-specification/` | Hardware specification/tools |
| `/hardware/dcn-process-controller/`, `/products/dcn-process-controller/`, `/hardware/central-server/`, `/products/central-server/` | DCN & Process Controller detail |
| `/software/` | Software catalogue |
| `/software/{fluxora,equipoise,smolder,postern,clime,manifest,foundry,herald,census}/` | Matching software detail |
| `/solutions/` | Solutions listing |
| `/solutions/{slug}/` | Mapped solution/software detail; see alias rules below |
| `/demo/` | Demo gallery |
| `/services/` | Services |
| `/industries/` | Industries |
| `/about/` | About |
| `/contact/` | Contact |
| `/404` or otherwise unmatched path | Not Found |

Legacy `/hardware/dcn-heat-controller/`, `/products/dcn-heat-controller/`, and `/solutions/dcn-heat-controller/` URLs redirect to the canonical `/hardware/dcn-process-controller/` URL.

### Solution path aliases

Software slugs are accepted directly under `/solutions/`. The following marketing slugs map to their software detail: `blade-heating` → Fluxora, `blade-balancing` → Equipoise, `fire-siren` → Smolder, `emergency-doors` → Postern, `energy-monitoring` → Clime, `asset-tracking` → Manifest, `production-management` → Foundry, `long-range-communication` → Herald, and `video-analytics` → Census. `dcn-process-controller` and `pid-relay-control` render the hardware detail. Unknown `/solutions/{slug}/` values currently return the Solutions listing.

## Internal navigation sources

- **Site header:** Home brand links, primary route links, mobile menu, and Products/Services/Solutions/Industries mega menus. Menus toggle on click/hover and close on outside click or Escape. Internal menu links call `onNavigate`.
- **Site footer:** Hardware, software, solutions, company, demo, contact, telephone, and email links.
- **Breadcrumbs:** Navigate to the supplied parent paths.
- **Cards and CTAs:** Hardware/software/solution/industry cards and calls to action receive a path callback from their page.
- **Page-level actions:** Product selectors, filters, tabs, dialogs, quote forms, and lightbox controls update local UI state instead of navigating unless expressly linked.
- **Hash navigation:** Product specification links use `#specifications`; demo navigation uses same-page section IDs. Central-server aliases target the `central-server` section where available.

## External and device links

- `MegaMenu` supports `isExternal` items and applies `target="_blank"` plus `rel="noopener noreferrer"`; current menu data contains internal paths.
- Hardware document links explicitly open a new tab with `noopener noreferrer`.
- Static brochure links are file links and are not intercepted by internal navigation handlers.
- `mailto:` and `tel:` links invoke installed email/phone handlers.
- Other page-level internal links ordinarily remain in the same tab and create application history entries.

## Browser Back and Forward, scroll behavior

`popstate` updates the custom route state. The original route-change effect in `App.tsx` scrolls to an anchor/central-server section when relevant and otherwise calls `window.scrollTo(0, 0)`. There is no route-entry scroll snapshot in the existing implementation described by this repository state, so the previous scroll position is not reliably restored on Back/Forward. The Home carousel is a special case: its active slide has its own `overflow-y-auto` scroll position while document scroll remains constrained. A complete restoration therefore has to preserve both document position and active Home slide/offset.

The Home slide click handler advances the carousel when a non-interactive area is clicked; links, buttons, and form elements are explicitly ignored. Scrollbar interactions must also be excluded from this click handler to avoid a click-to-advance jump. Normal wheel behavior is handled by the carousel and the active slide's vertical scrolling logic.

The scroll repair is the active engineering task associated with this documentation. Update this section and [Bug Audit Report](./BUG_AUDIT_REPORT.md) with the final implementation and re-test results when that repair is complete.
