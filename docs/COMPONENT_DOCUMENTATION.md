# Component Documentation

This document describes exported reusable components and the main route-level composition. Page-level route behavior is detailed in [Page Documentation](./PAGE_DOCUMENTATION.md).

## Site shell and navigation

| Component | Responsibility | Props / dependencies |
|---|---|---|
| `SiteHeader` | Sticky desktop navigation, mobile navigation, mega-menu state, outside-click and Escape handling. | `currentPath?: string`, `onNavigate?: (path: string) => void`; composes `BrandLogo` and `MegaMenu`. |
| `MegaMenu` | Renders grouped product, service, solution, and industry routes; handles internal navigation and external-item attributes. | `activeMenu`, `onClose`, `onNavigate`, optional mouse enter/leave callbacks. Menu data is local to the component. |
| `SiteFooter` | Company info and grouped site links. | Optional `onNavigate`; uses `COMPANY_INFO` and `formatPhoneForHref`. |
| `BrandLogo` | Shared logo/wordmark link. | Optional `compact` flag. |
| `Breadcrumbs` | Breadcrumb row with navigable parent items. | `items`, `onNavigate`, optional `dark`. Each item has a label and optional path. |

## Page content building blocks

| Component | Responsibility | Props / dependencies |
|---|---|---|
| `HeroSection` | Home hero carousel content, copy, artwork, and CTA navigation. | `onNavigate`; uses product/company content and local hero state. |
| `SectionHeading` | Reusable kicker/title/description heading. | Optional kicker, required title, optional description/alignment and styling options. |
| `CallToAction` | Shared enquiry/contact, brochure, phone, and email CTA block. | `onNavigate`; reads `COMPANY_INFO`. |
| `FeatureCard` | Displays a reusable feature title, description, and icon block. | Feature title/description/icon and optional style props. |
| `ProductCard` | Product family summary with product and specification links. | `product: ProductFamily`, `onNavigate`. |
| `ProductGrid` | Maps product data into `ProductCard` entries. | `products`, `onNavigate`. |
| `SoftwareCard` | Software product card linking to its configured detail route. | Software item and navigation callback. |
| `SoftwareGrid` | Maps software data into software cards. | `softwareList`, `onNavigate`. |
| `SpecificationTable` | Renders grouped specification sections and optional notice text. | `sections`, optional `notice`. |
| `ContactForm` | Validates and submits contact enquiries with EmailJS; exposes configuration status and success/error states. | Optional `initialProduct`; uses EmailJS and contact utility functions. |

## Product and technical visuals

| Component | Responsibility | Props / dependencies |
|---|---|---|
| `IndustrialSoftwareIcons` exports | Custom SVG marks for the nine software brands and `getSoftwareIcon(slug, className)` lookup. | `IconProps` include className/size and SVG props. Unknown slug behavior is defined by the lookup implementation. |
| `SimplifiedEcosystemDiagram` | Static overview of industrial data flow. | No props. |
| `BladeHeatingSchematic` | Static heating/monitoring process diagram. | No props. |
| `SoftwareArchitectureVisual` | Software-specific architecture illustration. | `slug`. |
| `DcnHardwareVisual` | DCN product visual. | No props. |
| `ConnectivityDiagram` | Interactive connectivity diagram with selectable nodes. | Local active node state; no external props. |
| `ModelCodeBuilder` | Interactive hardware model code selector and copy/request actions. | `onRequestQuoteWithCode(code)`. |
| `QuoteDrawer` | Modal drawer with quote form, validation, close/reset, and simulated success. | `isOpen`, `onClose`, optional `initialProduct`, optional `initialDeviceNotes`. No API dependency. |
| `CompareModal` | Hardware comparison modal and quote handoff. | `isOpen`, `onClose`, `onRequestQuote`; compare selection is local. |

## Demo component

| Component | Responsibility | Props / dependencies |
|---|---|---|
| `ImageLightbox` | Full-screen screenshot viewer with previous/next and close interactions. | `isOpen`, current screenshot/index, list/count and callbacks from `DemoPage`; keyboard and backdrop handling are local. |

## Route-level components

Route components are in `src/pages/`. `App` supplies `onNavigate` to pages that link to other application routes. `HomePage`, `ProductsPage`, `DcnHeatControllerPage`, `HardwareSpecPage`, `SoftwarePage`, `SoftwareDetailPage`, `SolutionsPage`, `DemoPage`, `ServicesPage`, `IndustriesPage`, `AboutPage`, `ContactPage`, and `NotFoundPage` are documented individually in the page guide.

## Data and utility dependencies

- `products.ts`: hardware product family and company details.
- `hardware-specs.ts`: detailed hardware groups, values, labels, and supporting records.
- `software.ts`: software product entries, related products, and slug lookup.
- `services.ts`, `team.ts`, `demo-screenshots.ts`: page-specific static datasets.
- `product-utils.ts`: contact validation, email/phone URL formatting, mailto generation, and other shared product helpers; tests live beside it.
