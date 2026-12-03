# Page Documentation

Page routing is implemented in `src/App.tsx`; page content is defined by the components in `src/pages/`. Routes below are application routes, including aliases that render the same page.

## Home

- **Route:** `/`
- **Purpose:** Company introduction and overview of hardware, software, applications, industries, and contact options.
- **Main components/data:** `HomePage`, `HeroSection`, `SectionHeading`, `SiteFooter`, software icon factory, `SOFTWARE_PRODUCTS` and product content.
- **Sections:** Hero; hardware/software capability overview; featured hardware; software products; solution/application cards; industry use cases; hardware/software relationship content; closing enquiry section; footer.
- **Actions and links:** Hero CTAs navigate to hardware/catalogue or solution routes according to the active hero slide. Hardware, software, demo, industries, solutions, and contact links use the shared `onNavigate` callback. Carousel controls respond to click, wheel, touch, and keyboard input; links and controls are excluded from click-to-advance handling.
- **API/data:** Static bundled data only; no API request.
- **Navigation:** Site header and mega menus are shared. Home content itself owns a horizontal carousel and vertical slide scrolling.
- **Related pages:** Hardware, software, solutions, demo, industries, contact.

## Hardware Catalogue

- **Routes:** `/products/`, `/hardware/catalogue/`
- **Purpose:** List available hardware families and provide an engineering summary.
- **Main components/data:** `ProductsPage`, `ProductCard`, `CallToAction`, `HARDWARE_PRODUCTS`.
- **Sections:** Breadcrumb and catalogue introduction; featured hardware card; engineering highlights for zero rewiring, current guard, and offline operation; contact CTA.
- **Actions and links:** Product image/title/View Product open `/hardware/dcn-process-controller/`; Specifications opens the product route with `#specifications`; CTA opens contact.
- **API/data:** Static `HARDWARE_PRODUCTS`; no API request.
- **Related pages:** DCN detail, hardware specification, contact.

## DCN & Process Controller Product Detail

- **Routes:** `/hardware/dcn-process-controller/`, `/products/dcn-process-controller/`, `/hardware/central-server/`, `/products/central-server/`
- **Purpose:** Explain the DCN and heating-control platform, its operating model, specifications, and related software.
- **Main components/data:** `DcnHeatControllerPage`, product data from `products.ts`, `SpecificationTable`, `CallToAction`.
- **Sections:** Product hero and brochure link; benefits/features; system architecture; use cases; engineering specifications; related Fluxora software; enquiry CTA.
- **Actions and links:** Contact CTA navigates to `/contact/`; brochure opens the static PDF; Fluxora link navigates to `/software/fluxora/`; standard CTA links to contact/telephone/email as rendered. The central-server aliases are routed to this same component and scroll toward its `central-server` section when present.
- **API/data:** Static product data; no API request.
- **Related pages:** Hardware catalogue, specification page, Fluxora detail, contact.

## Hardware Specification and Engineering Tools

- **Routes:** `/hardware/`, `/hardware/specification/`, `/hardware/specifications/`, `/products/hardware/`, `/products/hardware-specification/`
- **Purpose:** Detailed technical reference and interactive configuration tools for hardware.
- **Main components/data:** `HardwareSpecPage`, `hardware-specs.ts`, `DcnHardwareVisual`, `ConnectivityDiagram`, `ModelCodeBuilder`, `QuoteDrawer`, `CompareModal`, `SpecificationTable`-style content.
- **Sections:** Product overview; hardware/software architecture; selectable product and device categories; connection diagram; grouped specifications and FAQ; compatibility/integration information; related software and documents; contact details.
- **Actions and links:** Section tabs scroll to page sections. Product selector switches the displayed hardware. Specification groups expand/collapse, with expand-all/collapse-all actions. Compare opens a comparison modal. Quote actions open a quote drawer populated with product/device context. Software links navigate to their product routes. Technical document links open a new tab with `noopener noreferrer`; phone/email links invoke device handlers.
- **API/data:** Static hardware specification data; quote drawer submission is simulated locally and has no API integration.
- **Related pages:** Product detail, software detail, contact.

## Software Catalogue

- **Routes:** `/software/`
- **Purpose:** Introduce the software suite and link to each module.
- **Main components/data:** `SoftwarePage`, `SoftwareGrid`, `SoftwareCard`, `CallToAction`, `SOFTWARE_PRODUCTS`.
- **Sections:** Breadcrumb and suite overview; software cards; technical/security capability summary; contact and solutions CTAs.
- **Actions and links:** Cards navigate to each `/software/{slug}/` detail page. Contact CTA goes to `/contact/`; solutions CTA goes to `/solutions/`.
- **API/data:** Static software data; no API request.
- **Related pages:** All software details, solutions, contact.

## Software Detail

- **Routes:** `/software/fluxora/`, `/software/equipoise/`, `/software/smolder/`, `/software/postern/`, `/software/clime/`, `/software/manifest/`, `/software/foundry/`, `/software/herald/`, `/software/census/`
- **Purpose:** Present one software product's use case, capabilities, workflow, applications, technical details, hardware integration, and related products.
- **Main components/data:** `SoftwareDetailPage`, one `SoftwareProduct` selected with `getSoftwareBySlug`, `SoftwareArchitectureVisual`, `CallToAction`, breadcrumbs.
- **Sections:** Product introduction; problem/capability summaries; workflow; applications; technical specifications and integration; related product cards; enquiry CTA.
- **Actions and links:** Contact CTAs open `/contact/`. Related software/hardware links use their configured routes. Breadcrumbs navigate to Home and Software catalogue.
- **API/data:** Static `SOFTWARE_PRODUCTS`; no API request.
- **Related pages:** Software catalogue, hardware product, related software, contact.

## Solutions and Applications

- **Routes:** `/solutions/`; solution aliases below.
- **Purpose:** Map industrial challenges to software and hardware products.
- **Main components/data:** `SolutionsPage`, local solution records, software icons, `CallToAction`.
- **Sections:** Breadcrumb and introduction; solution cards explaining the problem and approach; mapped software/hardware links; closing CTA.
- **Actions and links:** Software links go to the mapped software detail; hardware links go to hardware details; CTA links to contact.
- **API/data:** Static solution records; no API request.
- **Related pages:** Software and hardware detail pages, contact.

Solution paths `/solutions/fluxora/`, `/solutions/equipoise/`, `/solutions/smolder/`, `/solutions/postern/`, `/solutions/clime/`, `/solutions/manifest/`, `/solutions/foundry/`, `/solutions/herald/`, and `/solutions/census/` resolve to matching software details. The aliases `blade-heating`, `blade-balancing`, `fire-siren`, `emergency-doors`, `energy-monitoring`, `asset-tracking`, `production-management`, `long-range-communication`, and `video-analytics` resolve to those same details. `/solutions/dcn-process-controller/` and `/solutions/pid-relay-control/` resolve to the DCN detail. An unknown solution slug currently falls back to the Solutions listing rather than the 404 page.

## Demo Gallery

- **Route:** `/demo/`
- **Purpose:** Show screenshots and workflow examples for the Fluxora monitoring interface.
- **Main components/data:** `DemoPage`, `DEMO_GALLERY_SECTIONS`, `ImageLightbox`.
- **Sections:** Hero and CTAs; demo navigation links; grouped screenshots for dashboards, live process monitoring, trends, batches, and reports; explanatory product notes; final contact/hardware CTAs.
- **Actions and links:** In-page links jump to gallery sections. Screenshot buttons open a lightbox; previous/next controls browse the flattened screenshot list; close button, backdrop, and Escape dismiss it. CTAs navigate to contact or hardware.
- **API/data:** Local screenshot metadata and static assets; no API request.
- **Related pages:** Contact, hardware specification, Fluxora software details.

## Services

- **Route:** `/services/`
- **Purpose:** Describe industrial engineering and deployment services.
- **Main components/data:** `ServicesPage`, `VERIFIED_SERVICES`, `SectionHeading` and shared CTA/navigation components.
- **Sections:** Breadcrumb and services introduction; assurance highlights; service category filters; filtered service cards with scope, deliverables, and requirements; contact/related product CTA.
- **Actions and links:** Category buttons update the visible service set and count. Card CTAs navigate to contact or the relevant hardware route. Mega-menu service links resolve here.
- **API/data:** Static service data; no API request.
- **Related pages:** Contact, hardware, industries.

## Industries

- **Route:** `/industries/`
- **Purpose:** Explain supported industrial sectors and map their needs to relevant products.
- **Main components/data:** `IndustriesPage`, local industry records, breadcrumbs.
- **Sections:** Intro; wind/composites; thermal processing/heating; plant safety; discrete manufacturing/tooling/energy. Each entry has applications/focus and associated product links.
- **Actions and links:** Product links open hardware/software details. “Discuss Your Industry Application” and closing CTA link to contact; services CTA opens `/services/`.
- **API/data:** Static local records; no API request.
- **Related pages:** Hardware/software details, contact, services.

## About

- **Route:** `/about/`
- **Purpose:** Present company background, engineering philosophy, leadership/team, and contact information.
- **Main components/data:** `AboutPage`, `TEAM_MEMBERS`, section headings, CTA.
- **Sections:** Breadcrumb and company introduction; company profile and contact details; engineering principles/quality approach; team cards; contact CTA.
- **Actions and links:** Email addresses use `mailto:`; phone uses `tel:`; contact CTA navigates to `/contact/`.
- **API/data:** Static company and team data; no API request.
- **Related pages:** Contact and services.

## Contact and Enquiry

- **Route:** `/contact/`
- **Purpose:** Provide contact details and collect project enquiries.
- **Main components/data:** `ContactPage`, `ContactForm`, `COMPANY_INFO`, contact validation utilities.
- **Sections:** Breadcrumb and contact introduction; phone/email/location/business hours; enquiry form.
- **Actions and links:** Phone/email links invoke device handlers. The form validates name, email, product interest, inquiry type, and message before attempting delivery. A Status button reveals EmailJS configuration state. Submission shows success on EmailJS success; a delivery failure is displayed inline. There is no automatic mailto fallback in the current form submit path.
- **API/data:** EmailJS SDK when configured; see [API Documentation](./API_DOCUMENTATION.md).
- **Related pages:** Product, software, service, industry, and demo pages all link here.

## Not Found

- **Route:** Any unrecognized path; `/404` also receives the 404 page.
- **Purpose:** Show a not-found message and return users to recognized sections.
- **Main components/data:** `NotFoundPage`.
- **Actions and links:** Buttons navigate to Home, hardware, or contact using `onNavigate`.
- **API/data:** None.
- **Related pages:** Home, hardware, contact.
