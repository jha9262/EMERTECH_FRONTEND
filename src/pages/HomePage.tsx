import {
  ArrowRight,
  RadioTower,
  SlidersHorizontal,
  LineChart,
  Wind,
  Flame,
  ShieldAlert,
  Factory,
  Check,
  Search,
  Cable,
  Activity,
  TrendingUp,
  Thermometer,
  Scale,
  DoorOpen,
  Zap,
  Package
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { HeroSection } from '../components/HeroSection';
import { SectionHeading } from '../components/SectionHeading';
import { SiteFooter } from '../components/SiteFooter';
import { DcnHardwareVisual } from '../components/hardware/DcnHardwareVisual';
import { HARDWARE_PRODUCTS_DATA } from '../data/hardware-specs';
import { WIRELESS_DATA_GATEWAY } from '../data/products';

const AERO_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const SECTION_INTRO_VARIANTS = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: AERO_EASE },
  },
};

const HARDWARE_CARDS = {
  dcnProcessController: {
    id: 'dcn-process-controller',
    category: 'Industrial Controllers',
    badge: 'Industrial Hardware',
    name: 'DCN & Process Controller',
    description:
      'Industrial monitoring and control platform linking existing PID temperature controllers to local edge infrastructure with SOP-locked recipes and overheat protection.',
    highlights: [
      'Zero PID rewiring (Autonics TK4S / Modbus RTU)',
      'SOP-locked profiles & keypad lockout',
      'Active blanket-level overheat protection',
      '100% offline local server & PDF/Excel reports',
    ],
    route: '/hardware/dcn-process-controller/',
    imageUrl: '/assets/hero-industrial-heating.png',
    imageAlt: 'DCN & Process Controller industrial blade heating installation',
    imagePosition: 'object-center',
  },
  dcnEdgeNode: {
    id: 'dcn-edge-node',
    category: 'Industrial Edge Gateways',
    badge: HARDWARE_PRODUCTS_DATA.dcn.modelCode,
    name: HARDWARE_PRODUCTS_DATA.dcn.name,
    description:
      'Industrial edge gateway that collects telemetry from PID controllers and energy meters over RS-485 Modbus RTU, caching data locally for continuous operation.',
    highlights: [
      'RS-485 Modbus RTU communication',
      'Multi-drop connectivity (up to 32 devices)',
      'Industrial 2.4 GHz Wi-Fi connectivity',
      '48h local telemetry buffer · 24V DC power',
    ],
    route: '/hardware/specification/',
  },
  wirelessDataGateway: {
    id: 'wireless-data-gateway',
    category: 'Industrial Edge Gateways',
    badge: WIRELESS_DATA_GATEWAY.model || 'DCN Series',
    name: 'Wireless Data Gateway – DCN Series',
    description: WIRELESS_DATA_GATEWAY.shortDescription,
    highlights: [
      'Wi-Fi, Optional GPRS, Ethernet & Optional BLE 5.0',
      'Up to 4 RS-485 Ports, RS-232 & Digital I/O',
      '64 GB Local Storage',
      'TLS & AES-256 Security · OTA Updates',
    ],
    route: '/hardware/wireless-data-gateway/',
    imageUrl: WIRELESS_DATA_GATEWAY.imageUrl,
    imageAlt: WIRELESS_DATA_GATEWAY.imageAlt || 'Wireless Data Gateway – DCN Series',
    imagePosition: 'object-[88%_center]',
  },
};

const INDUSTRIES_SECTORS = [
  {
    title: 'Industrial Connectivity & Edge Gateways',
    description:
      'Connect industrial equipment, sensors and controllers, and securely deliver field data to cloud or SCADA platforms.',
    icon: RadioTower,
    circleClass:
      'bg-gradient-to-br from-[#9F67FF] to-[#7C3AED] shadow-[0_10px_20px_rgba(124,58,237,0.28)]',
    glowClass: 'bg-[#8B5CF6]/35',
    dividerClass: 'bg-[#8B5CF6]',
  },
  {
    title: 'Discrete Manufacturing',
    description:
      'Tool calibration tracking, batch traceability, energy submetering, and loading-bay camera analytics.',
    icon: Factory,
    circleClass:
      'bg-gradient-to-br from-[#FF8C42] to-[#F97316] shadow-[0_10px_20px_rgba(249,115,22,0.28)]',
    glowClass: 'bg-[#F97316]/35',
    dividerClass: 'bg-[#F97316]',
  },
  {
    title: 'Wind Blade Composites',
    description:
      'Multi-zone mould heating, cure tracking, and automated 3-blade weighing & balancing for precision composites.',
    icon: Wind,
    circleClass:
      'bg-gradient-to-br from-[#38BDF8] to-[#2563EB] shadow-[0_10px_20px_rgba(37,99,235,0.28)]',
    glowClass: 'bg-[#3B82F6]/35',
    dividerClass: 'bg-[#3B82F6]',
  },
  {
    title: 'Thermal & Process Heating',
    description:
      'Direct connection to existing Autonics PID panels with live overcurrent protection on every heating blanket.',
    icon: Flame,
    circleClass:
      'bg-gradient-to-br from-[#FF8C42] to-[#F97316] shadow-[0_10px_20px_rgba(249,115,22,0.28)]',
    glowClass: 'bg-[#F97316]/35',
    dividerClass: 'bg-[#F97316]',
  },
  {
    title: 'Plant Safety & Egress',
    description:
      'Centralized fire-alarm siren staging, automated ventilation cutoffs, and fail-safe emergency door release.',
    icon: ShieldAlert,
    circleClass:
      'bg-gradient-to-br from-[#10E09A] to-[#059669] shadow-[0_10px_20px_rgba(5,150,105,0.26)]',
    glowClass: 'bg-[#10B981]/35',
    dividerClass: 'bg-[#10B981]',
  },
];

const HOW_WE_WORK_HEADING_VARIANTS = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: AERO_EASE },
  },
};

const CORE_CAPABILITIES = [
  {
    title: 'Industrial Connectivity',
    description:
      'Connect machines, sensors, controllers and industrial equipment through reliable communication systems.',
    icon: RadioTower,
    circleClass:
      'bg-gradient-to-br from-[#9F67FF] to-[#7C3AED] shadow-[0_12px_24px_rgba(124,58,237,0.32)]',
    glowClass: 'bg-[#8B5CF6]/35',
    dividerClass: 'bg-[#8B5CF6]',
  },
  {
    title: 'Monitoring & Control',
    description:
      'Monitor equipment, manage processes and control industrial operations through intuitive dashboards.',
    icon: SlidersHorizontal,
    circleClass:
      'bg-gradient-to-br from-[#FF7849] to-[#F97316] shadow-[0_12px_24px_rgba(249,115,22,0.32)]',
    glowClass: 'bg-[#F97316]/35',
    dividerClass: 'bg-[#F97316]',
  },
  {
    title: 'Operational Intelligence',
    description:
      'Turn operational data into useful insights through reports, trends and performance analysis.',
    icon: LineChart,
    circleClass:
      'bg-gradient-to-br from-[#2EE59D] to-[#10B981] shadow-[0_12px_24px_rgba(16,185,129,0.30)]',
    glowClass: 'bg-[#10B981]/35',
    dividerClass: 'bg-[#10B981]',
  },
];

const HOW_WE_WORK_STAGES = [
  {
    number: '01',
    title: 'DISCOVER',
    description:
      'Understand client processes, equipment and operational requirements.',
    icon: Search,
    ringClass: 'border-[#F97316]',
    iconClass: 'text-[#EA580C]',
    badgeBgClass: 'bg-[#F97316]',
  },
  {
    number: '02',
    title: 'INTEGRATE',
    description:
      'Connect industrial machines, controllers, sensors and existing systems.',
    icon: Cable,
    ringClass: 'border-[#3B82F6]/60',
    iconClass: 'text-[#2563EB]',
    badgeBgClass: 'bg-[#2563EB]',
  },
  {
    number: '03',
    title: 'MONITOR',
    description:
      'Access live operational data, track performance and manage connected equipment.',
    icon: Activity,
    ringClass: 'border-[#8B5CF6]/60',
    iconClass: 'text-[#7C3AED]',
    badgeBgClass: 'bg-[#7C3AED]',
  },
  {
    number: '04',
    title: 'IMPROVE',
    description:
      'Use reports, historical data and operational insights to improve decisions.',
    icon: TrendingUp,
    ringClass: 'border-[#10B981]/60',
    iconClass: 'text-[#059669]',
    badgeBgClass: 'bg-[#059669]',
  },
];

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const shouldReduceMotion = useReducedMotion();
  const featuredSolutions = [
    {
      title: 'Fluxora — Blade Mould Heating',
      description:
        'Monitors, controls, and records blade-heating cycles with SOP-locked profiles and active overheat protection.',
      route: '/software/fluxora/',
      icon: Thermometer,
    },
    {
      title: 'Equipoise — Blade Weight & Balancing',
      description:
        'Weighs, tilt-checks, and auto-balances windmill blades while matching balanced 3-blade rotor sets.',
      route: '/software/equipoise/',
      icon: Scale,
    },
    {
      title: 'Smolder — Fire & Siren Control',
      description:
        'Coordinates smoke detection, staged evacuation sirens, and automated emergency alerts from one central panel.',
      route: '/software/smolder/',
      icon: Flame,
    },
    {
      title: 'Postern — Emergency Door Control',
      description:
        'Releases emergency exit doors automatically during fire or disaster events while restricting normal access.',
      route: '/software/postern/',
      icon: DoorOpen,
    },
    {
      title: 'Clime — Energy Monitoring',
      description:
        'Monitors heavy induction loads in real time to avoid peak-demand penalties and optimise energy use.',
      route: '/software/clime/',
      icon: Zap,
    },
    {
      title: 'Manifest — Asset Tracking',
      description:
        'Tracks equipment, tools, and calibration status across the plant from physical location to full history.',
      route: '/software/manifest/',
      icon: Package,
    },
  ];

  // Render individual slide content by real section index
  const renderSlideContent = (realIndex: number) => {
    switch (realIndex) {
      case 0:
        return <HeroSection onNavigate={onNavigate} />;

      case 1:
        return (
          <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10 w-full">
            <div className="max-w-3xl space-y-2.5">
              <span className="text-xs font-mono font-medium uppercase tracking-widest text-[#00E5E5] block">
                Core Capabilities
              </span>
              <h2
                className="text-2xl sm:text-3xl lg:text-[38px] font-semibold tracking-tight text-[#0F172A] leading-tight"
                style={{ textWrap: 'balance' }}
              >
                Connecting Industrial Equipment with Intelligent Operations
              </h2>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed font-normal">
                We bring industrial hardware and software together to support process visibility, control, reporting, and operational workflows.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {CORE_CAPABILITIES.map((cap) => {
                const Icon = cap.icon;
                return (
                  <article
                    key={cap.title}
                    className="bg-white rounded-[20px] border border-[#E2E8F0]/80 p-8 sm:p-10 shadow-[0_10px_30px_rgba(15,23,42,0.05)] hover:shadow-[0_18px_40px_rgba(15,23,42,0.09)] hover:-translate-y-1 transition-all duration-200 flex flex-col justify-start h-full group"
                  >
                    <div className="relative w-16 h-16 shrink-0">
                      <span
                        className={`absolute -inset-1.5 rounded-full blur-lg opacity-45 group-hover:opacity-65 transition-opacity duration-200 pointer-events-none ${cap.glowClass}`}
                        aria-hidden="true"
                      />
                      <div
                        className={`relative w-16 h-16 rounded-full flex items-center justify-center group-hover:scale-105 transition-transform duration-200 ${cap.circleClass}`}
                      >
                        <Icon className="w-7 h-7 text-[#FFFFFF]" strokeWidth={1.8} />
                      </div>
                    </div>

                    <h3 className="mt-8 text-xl font-bold tracking-tight text-[#0F172A]">
                      {cap.title}
                    </h3>

                    <span
                      className={`mt-4 mb-5 block w-10 h-[2.5px] rounded-full ${cap.dividerClass}`}
                      aria-hidden="true"
                    />

                    <p className="text-sm sm:text-[15px] text-[#64748B] leading-relaxed font-normal">
                      {cap.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </section>
        );

      case 2: {
        const renderHardwareCard = (
          card: typeof HARDWARE_CARDS.dcnProcessController | typeof HARDWARE_CARDS.dcnEdgeNode,
          delayIndex: number,
          desktopGridPosClass: string,
        ) => {
          const hasImage = 'imageUrl' in card && Boolean(card.imageUrl);
          return (
            <motion.a
              key={card.id}
              href={card.route}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(card.route);
              }}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.58,
                delay: 0.1 + delayIndex * 0.1,
                ease: AERO_EASE,
              }}
              whileHover={
                shouldReduceMotion
                  ? undefined
                  : { y: -5, transition: { duration: 0.22, ease: AERO_EASE } }
              }
              className={`${desktopGridPosClass} bg-white rounded-2xl border border-[#E2E8F0] shadow-[0_6px_24px_rgba(15,23,42,0.05)] hover:border-[#F97316]/45 hover:shadow-[0_18px_40px_rgba(15,23,42,0.10)] transition-[border-color,box-shadow] duration-200 overflow-hidden flex flex-col h-full group cursor-pointer`}
            >
              {/* Product Photograph or Actual Hardware Render */}
              <div className="relative h-48 sm:h-52 w-full overflow-hidden border-b border-[#E2E8F0] bg-gradient-to-br from-[#0F172A] via-[#172542] to-[#0B1120] shrink-0 flex items-center justify-center">
                {hasImage ? (
                  <img
                    src={(card as typeof HARDWARE_CARDS.dcnProcessController).imageUrl}
                    alt={(card as typeof HARDWARE_CARDS.dcnProcessController).imageAlt}
                    className={`w-full h-full object-cover ${
                      (card as typeof HARDWARE_CARDS.dcnProcessController).imagePosition
                    } group-hover:scale-[1.04] transition-transform duration-500 ease-out`}
                  />
                ) : (
                  <div className="scale-[0.38] sm:scale-[0.41] origin-center shrink-0 pointer-events-none group-hover:scale-[0.40] sm:group-hover:scale-[0.43] transition-transform duration-500 ease-out">
                    <DcnHardwareVisual />
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex flex-col flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#64748B]">
                    {card.category}
                  </span>
                  <span className="inline-flex items-center text-[11px] font-mono font-bold tracking-wide text-[#EA580C] bg-[#FFF7ED] border border-[#FED7AA] rounded-md px-2.5 py-0.5 uppercase">
                    {card.badge}
                  </span>
                </div>

                <h4 className="text-lg sm:text-xl font-bold tracking-tight text-[#0F172A] leading-snug">
                  {card.name}
                </h4>

                <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">
                  {card.description}
                </p>

                {/* Four Specification Highlights */}
                <div className="mt-5 pt-4 border-t border-[#E2E8F0]">
                  <p className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#64748B] mb-2.5">
                    Key Specifications
                  </p>
                  <ul className="space-y-2">
                    {card.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs sm:text-[13px] font-medium text-[#334155] leading-snug"
                      >
                        <Check className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Link */}
                <div className="mt-auto pt-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#EA580C]">
                  <span>View Full Specifications</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                </div>
              </div>
            </motion.a>
          );
        };

        return (
          <section
            className="bg-[#EDF3F5] border-y border-[#E2E8F0] py-12 sm:py-16 w-full"
            id="products"
          >
            <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
              {/* Section Introduction */}
              <motion.header
                className="max-w-3xl space-y-2.5"
                initial={shouldReduceMotion ? false : 'hidden'}
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                variants={SECTION_INTRO_VARIANTS}
              >
                <p className="text-xs font-mono font-bold tracking-[0.14em] text-[#EA580C] uppercase">
                  INDUSTRIAL HARDWARE
                </p>
                <h2
                  className="text-2xl sm:text-3xl lg:text-[38px] font-semibold tracking-tight text-[#0F172A] leading-tight"
                  style={{ textWrap: 'balance' }}
                >
                  Industrial Hardware for Connected Operations
                </h2>
                <p className="text-sm sm:text-base text-[#475569] leading-relaxed font-normal">
                  Purpose-built controllers and industrial gateways for equipment integration, process control and reliable data communication.
                </p>
              </motion.header>

              {/* Category-Grouped Responsive Grid: 3 Columns on Desktop, Category Blocks on Tablet/Mobile */}
              <div className="lg:grid lg:grid-cols-3 lg:gap-x-6 lg:gap-y-4 lg:items-stretch">
                {/* Category A: Industrial Controllers */}
                <div className="space-y-4 lg:contents">
                  <motion.div
                    className="lg:col-start-1 lg:row-start-1 flex items-center gap-2.5 pb-1"
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.5, ease: AERO_EASE }}
                  >
                    <span className="w-1 h-5 rounded-full bg-[#F97316] shrink-0" aria-hidden="true" />
                    <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-[#0F172A]">
                      Category A · Industrial Controllers
                    </h3>
                  </motion.div>

                  {renderHardwareCard(HARDWARE_CARDS.dcnProcessController, 0, 'lg:col-start-1 lg:row-start-2')}
                </div>

                {/* Category B: Industrial Edge Gateways */}
                <div className="space-y-4 mt-10 lg:mt-0 lg:contents">
                  <motion.div
                    className="lg:col-start-2 lg:col-span-2 lg:row-start-1 flex items-center gap-2.5 pb-1"
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.5, delay: 0.08, ease: AERO_EASE }}
                  >
                    <span className="w-1 h-5 rounded-full bg-[#F97316] shrink-0" aria-hidden="true" />
                    <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-[#0F172A]">
                      Category B · Industrial Edge Gateways
                    </h3>
                  </motion.div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:contents">
                    {renderHardwareCard(HARDWARE_CARDS.dcnEdgeNode, 1, 'lg:col-start-2 lg:row-start-2')}
                    {renderHardwareCard(HARDWARE_CARDS.wirelessDataGateway, 2, 'lg:col-start-3 lg:row-start-2')}
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      }

      case 3:
        return (
          <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10 w-full">
            <SectionHeading
              kicker="FEATURED SOLUTIONS"
              title="Solve specific plant-floor challenges"
              description="Purpose-built edge systems for the problems that actually cost you time and money."
              align="center"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredSolutions.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.route}
                    href={item.route}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.route);
                    }}
                    className="bg-white rounded-xl border border-[#E2E8F0] px-7 py-9 sm:px-8 sm:py-10 shadow-[0_4px_20px_rgba(15,23,42,0.04)] hover:border-[#CBD5E1] hover:shadow-[0_14px_32px_rgba(15,23,42,0.08)] hover:-translate-y-1 transition-all duration-200 flex flex-col items-center text-center h-full group cursor-pointer"
                  >
                    <div className="mb-5 flex items-center justify-center">
                      <Icon
                        className="w-10 h-10 text-[#F97316] group-hover:text-[#EA580C] group-hover:scale-105 transition-all duration-200"
                        strokeWidth={1.6}
                      />
                    </div>

                    <h3 className="text-lg font-semibold tracking-tight text-[#0F172A] leading-snug">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm text-[#64748B] leading-relaxed max-w-[280px]">
                      {item.description}
                    </p>

                    <div className="mt-auto pt-7 inline-flex items-center gap-2.5">
                      <span className="w-6 h-6 rounded-full border border-[#CBD5E1] text-[#0F172A] flex items-center justify-center group-hover:border-[#F97316] group-hover:bg-[#F97316] group-hover:text-[#FFFFFF] transition-colors duration-200">
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-200" />
                      </span>
                      <span className="text-[13px] font-semibold text-[#0F172A] group-hover:text-[#EA580C] transition-colors duration-200">
                        Learn more
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>

            <div className="flex justify-center pt-1">
              <a
                href="/solutions/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/solutions/');
                }}
                className="text-xs font-mono font-semibold uppercase tracking-wider text-[#EA580C] hover:underline inline-flex items-center gap-1.5"
              >
                <span>Explore all 9 solutions</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </section>
        );

      case 4:
        return (
          <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8 w-full">
            <motion.div
              variants={SECTION_INTRO_VARIANTS}
              initial={shouldReduceMotion ? false : 'hidden'}
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="flex flex-col md:flex-row md:items-end justify-between gap-4 [&_div.mb-10]:mb-0"
            >
              <SectionHeading
                kicker="SUPPORTED SECTORS"
                title="Industries We Support"
                description="Practical hardware and software built for real shop-floor conditions."
              />
              <a
                href="/industries/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/industries/');
                }}
                className="text-xs font-mono font-medium uppercase tracking-wider text-[#00E5E5] hover:underline flex items-center space-x-1 shrink-0 pb-1"
              >
                <span>View All Industries</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </a>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {INDUSTRIES_SECTORS.map((sector, idx) => {
                const Icon = sector.icon;
                return (
                  <motion.a
                    key={sector.title}
                    href="/industries/"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/industries/');
                    }}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { duration: 0.5, ease: AERO_EASE, delay: idx * 0.07 }
                    }
                    whileHover={
                      shouldReduceMotion
                        ? undefined
                        : { y: -3, transition: { duration: 0.2, ease: AERO_EASE } }
                    }
                    className="bg-white rounded-[18px] border border-[#E2E8F0]/85 p-5 sm:p-6 shadow-[0_8px_24px_rgba(15,23,42,0.045)] hover:shadow-[0_14px_32px_rgba(15,23,42,0.08)] hover:border-[#CBD5E1] transition-[border-color,box-shadow] duration-200 flex flex-col justify-start h-full group cursor-pointer"
                  >
                    <div className="relative w-12 h-12 shrink-0">
                      <span
                        className={`absolute -inset-1 rounded-full blur-md opacity-40 group-hover:opacity-65 group-hover:scale-110 transition-all duration-200 pointer-events-none ${sector.glowClass}`}
                        aria-hidden="true"
                      />
                      <div
                        className={`relative w-12 h-12 rounded-full flex items-center justify-center group-hover:scale-105 transition-transform duration-200 ${sector.circleClass}`}
                      >
                        <Icon className="w-[22px] h-[22px] text-[#FFFFFF]" strokeWidth={1.85} />
                      </div>
                    </div>

                    <h3 className="mt-5 text-[17px] font-bold tracking-tight leading-snug text-[#0F172A] group-hover:text-[#0F172A] transition-colors duration-200">
                      {sector.title}
                    </h3>

                    <span
                      className={`mt-2.5 mb-3 block w-9 h-[2.5px] rounded-full transition-colors duration-200 ${sector.dividerClass}`}
                      aria-hidden="true"
                    />

                    <p className="text-[14.5px] text-[#64748B] leading-relaxed font-normal">
                      {sector.description}
                    </p>
                  </motion.a>
                );
              })}
            </div>
          </section>
        );

      case 5:
        return (
          <section className="bg-[#080D18] border-y border-[#292D36] py-12 sm:py-16 w-full">
            <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
              <motion.div
                initial={shouldReduceMotion ? false : 'hidden'}
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                variants={HOW_WE_WORK_HEADING_VARIANTS}
              >
                <SectionHeading
                  kicker="The Operational Journey"
                  title="How We Work"
                  description="A clear four-step process that connects your shop-floor machines to live dashboards and audit reports."
                  align="center"
                />
              </motion.div>

              <div className="relative">
                {/* Desktop: Continuous Horizontal Connecting Line (spans exact centers of markers 01 to 04) */}
                <div
                  className="hidden lg:block absolute top-7 left-[12.5%] right-[12.5%] h-[2px] bg-[#CBD5E1]/70 rounded-full overflow-hidden z-0 pointer-events-none"
                  aria-hidden="true"
                >
                  <motion.div
                    className="h-full w-full bg-gradient-to-r from-[#F97316] via-[#FB923C] to-[#F97316]/80 origin-left"
                    initial={shouldReduceMotion ? false : { scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.95, delay: 0.15, ease: AERO_EASE }}
                  />
                </div>

                {/* Connected Workflow Nodes: Horizontal on Desktop, Vertical on Mobile */}
                <ol className="grid grid-cols-1 lg:grid-cols-4 lg:gap-0">
                  {HOW_WE_WORK_STAGES.map((stage, idx) => {
                    const Icon = stage.icon;
                    const isLast = idx === HOW_WE_WORK_STAGES.length - 1;
                    const nodeDelay = 0.12 + idx * 0.22;

                    return (
                      <li
                        key={stage.number}
                        className={`relative flex flex-row items-start gap-5 lg:flex-col lg:items-center lg:text-center lg:px-5 ${
                          isLast ? 'pb-0' : 'pb-9 lg:pb-0'
                        }`}
                      >
                        {/* Mobile: Vertical Connecting Line Segment between current and next marker */}
                        {!isLast && (
                          <div
                            className="lg:hidden absolute left-[27px] top-7 -bottom-7 w-[2px] bg-[#CBD5E1]/70 overflow-hidden z-0 pointer-events-none"
                            aria-hidden="true"
                          >
                            <motion.div
                              className="w-full h-full bg-gradient-to-b from-[#F97316] to-[#FB923C]/80 origin-top"
                              initial={shouldReduceMotion ? false : { scaleY: 0 }}
                              whileInView={{ scaleY: 1 }}
                              viewport={{ once: true, amount: 0.2 }}
                              transition={{
                                duration: 0.4,
                                delay: nodeDelay + 0.08,
                                ease: AERO_EASE,
                              }}
                            />
                          </div>
                        )}

                        <motion.div
                          className="relative z-10 flex flex-row items-start gap-5 lg:flex-col lg:items-center lg:gap-0 group w-full"
                          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{
                            duration: 0.55,
                            delay: nodeDelay,
                            ease: AERO_EASE,
                          }}
                        >
                          {/* Circular Icon + Number Marker */}
                          <div className="relative shrink-0">
                            <div
                              className={`w-14 h-14 rounded-full bg-white border-2 ${stage.ringClass} shadow-[0_6px_18px_rgba(15,23,42,0.08)] flex items-center justify-center transition-transform duration-300 group-hover:scale-105`}
                            >
                              <Icon className={`w-5 h-5 ${stage.iconClass}`} />
                            </div>
                            <span
                              className={`absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full ${stage.badgeBgClass} text-[#FFFFFF] text-[10px] font-mono font-bold flex items-center justify-center shadow-sm ring-2 ring-[#EDF3F5]`}
                            >
                              {stage.number}
                            </span>
                          </div>

                          {/* Heading & Description Underneath Marker (beside on mobile) */}
                          <div className="pt-0.5 lg:pt-0 lg:mt-6">
                            <h3 className="text-base sm:text-[17px] font-semibold tracking-tight text-[#0F172A]">
                              {stage.number} — {stage.title}
                            </h3>
                            <p className="mt-2 text-sm text-[#475569] leading-relaxed lg:max-w-[260px] lg:mx-auto">
                              {stage.description}
                            </p>
                          </div>
                        </motion.div>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          </section>
        );

      case 6:
        return (
          <div className="w-full flex-1 flex flex-col justify-between">
            <div className="py-8 sm:py-12">
              <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="dark-section relative rounded-2xl bg-gradient-to-b from-[#080D18] to-[#0B101B] border border-[#292D36] p-8 sm:p-12 lg:p-14 text-[#F5F5F7] text-center space-y-6 overflow-hidden shadow-sm">
                  <div
                    className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#00E5E5]/10 rounded-full blur-[100px] pointer-events-none"
                    aria-hidden="true"
                  />

                  <div className="relative z-10 space-y-4">
                    <span className="text-xs font-mono uppercase tracking-widest text-[#00E5E5] font-semibold block">
                      Direct Engineering Engagement
                    </span>
                    <h2
                      className="text-2xl sm:text-3xl lg:text-[40px] font-semibold tracking-tight text-white max-w-2xl mx-auto leading-tight"
                      style={{ textWrap: 'balance' }}
                    >
                      Let's Discuss Your Industrial Requirements
                    </h2>
                    <p className="text-sm sm:text-base text-[#C2C6D0] max-w-xl mx-auto leading-relaxed font-normal">
                      Whether you need to retrofit composite mould heating, connect factory telemetry, or pilot a localized software platform, our engineering team in Vadodara is ready to help.
                    </p>

                    <div className="flex justify-center pt-3">
                      <a
                        href="/contact/"
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate('/contact/');
                        }}
                        className="group inline-flex items-center justify-center w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#F97316] hover:bg-[#EA580C] text-[#FFFFFF] text-xs font-semibold uppercase tracking-wider shadow-sm hover:shadow-md transition-all duration-200"
                      >
                        <span>TALK TO OUR TEAM</span>
                        <ArrowRight className="w-3.5 h-3.5 ml-2 group-hover:translate-x-1 transition-transform" />
                      </a>
                    </div>
                  </div>
                </div>
              </section>
            </div>

            <SiteFooter onNavigate={onNavigate} />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="relative w-full bg-[#050505] text-[#F5F5F7]">
      {Array.from({ length: 7 }, (_, realIndex) => (
        <div
          key={realIndex}
          className={`w-full min-h-[calc(100vh-64px)] min-h-[calc(100dvh-64px)] flex flex-col justify-center py-6 sm:py-10 ${
            realIndex === 0 ? 'home-hero-background' : ''
          }`}
        >
          {renderSlideContent(realIndex)}
        </div>
      ))}
    </div>
  );
}
