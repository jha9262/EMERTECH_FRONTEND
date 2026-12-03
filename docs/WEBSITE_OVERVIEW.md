# Website Overview

## Purpose and status

This repository contains the Emertech Electronics Systems public marketing and product information site. It is a client-rendered React single-page application; product and page content is primarily bundled TypeScript data. The site has no application server, database, sign-in flow, or first-party API service in this repository.

## Technology

- React 19 with TypeScript and Vite 8.
- Tailwind CSS 4 through the Vite plugin, plus shared rules in `src/index.css`.
- Lucide React icons and custom SVG icon components.
- EmailJS browser SDK for the Contact form when its environment configuration is present.
- Node test runner with `tsx` for the utility test file.

The declared `@google/genai` dependency is not imported by the current `src/` application code. It is not an active integration documented as a website API.

## Application entry and flow

1. `index.html` is Vite's document entry point.
2. `src/main.tsx` imports the global stylesheet and mounts `<App />` with React's `createRoot` inside `React.StrictMode`.
3. `src/App.tsx` reads the initial pathname (or a legacy `#/...` hash path), listens for `popstate`, chooses a page by pathname, and renders the common `SiteHeader` and page content. Non-home pages also receive a common `SiteFooter`; the Home page renders its own footer as part of its carousel content.
4. Page content is composed from reusable components and data in `src/data/`.

## Routing architecture

There is no React Router dependency or declarative router configuration. `App.tsx` implements route matching with pathname comparisons, `history.pushState`, and a `popstate` listener. Pages receive an `onNavigate(path)` callback. Internal anchors generally call this callback after preventing default navigation. This creates same-tab history entries and allows browser Back/Forward to change the rendered page; direct route delivery also depends on the hosting server returning the SPA entry document for deep paths.

Path aliases and solution-to-software aliases are described in [Navigation Documentation](./NAVIGATION_DOCUMENTATION.md). The current scroll implementation is also custom: see the navigation and bug audit docs for the scroll state and restoration behavior found during inspection.

## Repository map

```text
src/
  App.tsx                 Route matching, browser history, shell, page titles
  main.tsx                React mount and global CSS import
  index.css               Global base and shared visual overrides
  pages/                  Route-level page components
  components/             Shared site, form, visual, and navigation components
  components/hardware/    Hardware specification interactions and diagrams
  components/demo/        Screenshot image viewer
  data/                   Product, service, software, team, and demo content
  utils/                  Shared product/contact helpers and unit tests
public/                   Static images, brochure, robots.txt, and sitemap.xml
docs/                     Project and behavior documentation
```

## Data flow

- Hardware catalogue and detail content is defined in `src/data/products.ts` and `src/data/hardware-specs.ts`.
- Software solution descriptions and cross-links live in `src/data/software.ts`; `getSoftwareBySlug` is used by route resolution.
- Services, team profiles, and demo screenshots are held in `services.ts`, `team.ts`, and `demo-screenshots.ts`.
- Page components own transient UI state such as menus, selected filters, open dialogs, active tabs, and lightbox index.
- Form values are held locally in the form component. The contact form uses EmailJS; the hardware quote drawer currently displays a simulated successful submission and does not call a server.

## Styling and scrolling

Tailwind utility classes supply most component layout. `src/index.css` defines base typography and shared color overrides. The Home page is presented as a horizontal slide carousel with per-slide vertical overflow; most other pages use document scrolling. The Contact form, quote drawer, compare modal, mobile menu, and image lightbox also have local overflow behavior for their own content. Those local dialog/menu scroll areas are intentional and should not be confused with route-level page scroll.

## Development commands

```bash
npm run dev       # Vite development server, configured for port 3000
npm run lint      # TypeScript check (tsc --noEmit)
npm run build     # Production bundle in dist/
npx tsx --test src/utils/product-utils.test.ts
```

The command outcomes observed during this audit are recorded in [Bug Audit Report](./BUG_AUDIT_REPORT.md).
