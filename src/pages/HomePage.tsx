import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Radio,
  Sliders,
  Database,
  Wind,
  Flame,
  ShieldAlert,
  Factory,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Repeat
} from 'lucide-react';
import { HeroSection } from '../components/HeroSection';
import { SectionHeading } from '../components/SectionHeading';
import { getSoftwareIcon } from '../components/IndustrialSoftwareIcons';
import { SiteFooter } from '../components/SiteFooter';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

const TOTAL_SLIDES = 7;
const SLIDE_TITLES = [
  'Hero',
  'Core Capabilities',
  'Featured Hardware',
  'Featured Solutions',
  'Supported Industries',
  'How We Work',
  'Direct Engagement'
];

export function HomePage({ onNavigate }: HomePageProps) {
  // Visual index ranges from 0 to TOTAL_SLIDES + 1 (0 = Clone of Last, 1..7 = Real Slides, 8 = Clone of First)
  const [currentIndex, setCurrentIndex] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const lastTransitionRef = useRef(0);
  const resetTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Derive active real slide index (0 to 6)
  const realSlideIndex = (currentIndex - 1 + TOTAL_SLIDES) % TOTAL_SLIDES;

  // Check reduced motion accessibility
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  // Wrap-around handler when arriving at clones (infinite loop in both directions)
  const handleTransitionEnd = useCallback(() => {
    if (currentIndex === TOTAL_SLIDES + 1) {
      // Reached Clone of Slide 0 (moving forward from Slide 6) -> Teleport to Real Slide 0 (visual index 1)
      setIsTransitioning(false);
      setCurrentIndex(1);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsTransitioning(true);
        });
      });
    } else if (currentIndex === 0) {
      // Reached Clone of Slide 6 (moving backward from Slide 0) -> Teleport to Real Slide 6 (visual index 7)
      setIsTransitioning(false);
      setCurrentIndex(TOTAL_SLIDES);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsTransitioning(true);
        });
      });
    }
  }, [currentIndex]);

  // Fallback safety timer for wrap-around
  useEffect(() => {
    if (currentIndex === 0 || currentIndex === TOTAL_SLIDES + 1) {
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
      resetTimerRef.current = setTimeout(() => {
        handleTransitionEnd();
      }, 750);
    }
    return () => {
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    };
  }, [currentIndex, handleTransitionEnd]);

  // Navigate forward (left-to-right presentation: next slide enters from right)
  const goToNext = useCallback(() => {
    const now = Date.now();
    if (now - lastTransitionRef.current < 750) return;
    lastTransitionRef.current = now;
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev + 1);
  }, []);

  // Navigate backward (previous slide enters from left)
  const goToPrev = useCallback(() => {
    const now = Date.now();
    if (now - lastTransitionRef.current < 750) return;
    lastTransitionRef.current = now;
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev - 1);
  }, []);

  // Navigate directly to a specific real slide (0 to 6)
  const goToSlide = useCallback((targetRealIndex: number) => {
    if (targetRealIndex < 0 || targetRealIndex >= TOTAL_SLIDES) return;
    const now = Date.now();
    if (now - lastTransitionRef.current < 750) return;
    lastTransitionRef.current = now;
    setIsTransitioning(true);
    setCurrentIndex(targetRealIndex + 1);
  }, []);

  // Check anchor hash on initial load
  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      if (window.location.hash === '#products') {
        goToSlide(2);
      }
    }
  }, [goToSlide]);

  // Reset internal vertical scroll of active slide on transition
  useEffect(() => {
    const el = slideRefs.current[currentIndex];
    if (el) {
      el.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [currentIndex]);

  // Mouse wheel navigation: scroll down moves to next slide; scroll up moves to previous slide
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleWheel = (e: WheelEvent) => {
      // Determine dominant direction
      const isHorizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      const delta = isHorizontal ? e.deltaX : e.deltaY;

      // Ignore minimal trackpad noise
      if (Math.abs(delta) < 16) return;

      const now = Date.now();
      // Block rapid gestures during transition animation
      if (now - lastTransitionRef.current < 800) {
        e.preventDefault();
        return;
      }

      const activeEl = slideRefs.current[currentIndex];
      if (activeEl && !isHorizontal) {
        const { scrollTop, scrollHeight, clientHeight } = activeEl;
        const maxScroll = scrollHeight - clientHeight;
        const isScrollable = maxScroll > 12;

        if (delta > 0) {
          // Scrolling down
          if (isScrollable && scrollTop < maxScroll - 8) {
            // Still scrolling through overflowing content within the slide
            return;
          }

          // If on the final slide (realSlideIndex === 6), do not unexpectedly move to first slide!
          if (realSlideIndex === TOTAL_SLIDES - 1) {
            return;
          }

          // At bottom of slide -> advance forward horizontally
          e.preventDefault();
          goToNext();
        } else if (delta < 0) {
          // Scrolling up
          if (isScrollable && scrollTop > 8) {
            // Still scrolling through overflowing content within the slide
            return;
          }
          // At top of slide -> navigate backward horizontally
          e.preventDefault();
          goToPrev();
        }
      } else {
        // Horizontal scroll gesture
        e.preventDefault();
        if (delta > 0) {
          if (realSlideIndex === TOTAL_SLIDES - 1 && activeEl) {
            const { scrollTop, scrollHeight, clientHeight } = activeEl;
            if (scrollHeight - clientHeight > 12 && scrollTop < scrollHeight - clientHeight - 8) {
              return;
            }
          }
          goToNext();
        } else {
          goToPrev();
        }
      }
    };

    container.addEventListener('wheel', handleWheel, { passive: false });
    return () => container.removeEventListener('wheel', handleWheel);
  }, [currentIndex, goToNext, goToPrev]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target.isContentEditable ||
        target.closest('input, textarea, select')
      ) {
        return;
      }

      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === 'ArrowDown') {
        e.preventDefault();
        goToNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp' || e.key === 'ArrowUp') {
        e.preventDefault();
        goToPrev();
      } else if (e.key === 'Home') {
        e.preventDefault();
        goToSlide(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goToSlide(TOTAL_SLIDES - 1);
      } else if (e.key === ' ' || e.key === 'Spacebar') {
        if (!target.closest('a, button, [role="button"]')) {
          e.preventDefault();
          goToNext();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToNext, goToPrev, goToSlide]);

  // Touch swipe navigation (horizontal swipe gesture)
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let startX = 0;
    let startY = 0;
    let startTime = 0;

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      startTime = Date.now();
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (e.changedTouches.length !== 1) return;
      const endX = e.changedTouches[0].clientX;
      const endY = e.changedTouches[0].clientY;
      const deltaX = startX - endX;
      const deltaY = startY - endY;
      const elapsed = Date.now() - startTime;

      // Horizontal swipe gesture detection
      if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2 && elapsed < 800) {
        if (deltaX > 0) {
          // Swiped left -> advance forward to next slide
          goToNext();
        } else {
          // Swiped right -> navigate backward to previous slide
          goToPrev();
        }
      }
    };

    container.addEventListener('touchstart', handleTouchStart, { passive: true });
    container.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      container.removeEventListener('touchstart', handleTouchStart);
      container.removeEventListener('touchend', handleTouchEnd);
    };
  }, [goToNext, goToPrev]);

  // Mouse click navigation (left side goes backward, right side/center advances forward; ignores interactive elements)
  const handleSlideClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // If text was selected by user, do not advance
    const selection = window.getSelection();
    if (selection && selection.toString().length > 0) {
      return;
    }

    const target = e.target as HTMLElement;
    // Don't intercept clicks on links, buttons, form controls, dropdowns, navbar, or control bars
    const isInteractive = target.closest(
      'a, button, input, select, textarea, [role="button"], [role="tab"], [role="link"], [role="menuitem"], label, .interactive, nav, header, aside, .control-bar'
    );
    if (isInteractive) {
      return;
    }

    const clickX = e.clientX;
    const width = window.innerWidth;

    if (clickX < width * 0.35) {
      // Left 35% -> previous slide
      goToPrev();
    } else {
      // Right 65% / center -> next slide
      goToNext();
    }
  };

  // 4 Featured Solutions
  const featuredSolutions = [
    {
      challenge: "Blade Mould Heating & Thermal Uniformity",
      symptom: "Manual thermostat adjustments cause hot-spots, uneven composite resin curing, and risk heater overcurrent burnouts.",
      solution: "Fluxora",
      purpose: "Industrial IoT Blade Heating System",
      route: "/software/fluxora/",
      slug: "fluxora"
    },
    {
      challenge: "Rotor Blade Weight & Center-of-Gravity Deviation",
      symptom: "Unbalanced 3-blade sets generate severe hub vibrations, accelerated bearing wear, and dangerous turbine aerodynamic imbalance.",
      solution: "Equipoise",
      purpose: "Blade Balancing & Mass Distribution",
      route: "/software/equipoise/",
      slug: "equipoise"
    },
    {
      challenge: "Factory Fire Alarm Integration & Siren Staging",
      symptom: "Dispersed smoke detectors lack coordinated siren evacuation alerts, emergency lighting triggers, or ventilation fan cutoffs.",
      solution: "Smolder",
      purpose: "Fire Alarm & Siren Automation",
      route: "/software/smolder/",
      slug: "smolder"
    },
    {
      challenge: "Uncontrolled Peak Power & Low Power Factor Penalty",
      symptom: "Unmonitored heavy induction loads trigger high peak-demand tariff penalties and avoidable energy losses.",
      solution: "Clime",
      purpose: "Plant Energy Monitoring & Demand Analytics",
      route: "/software/clime/",
      slug: "clime"
    }
  ];

  // Render individual slide content by real section index
  const renderSlideContent = (realIndex: number) => {
    switch (realIndex) {
      case 0:
        return <HeroSection onNavigate={onNavigate} />;

      case 1:
        return (
          <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10 w-full">
            <div className="max-w-3xl space-y-3">
              <span className="text-xs font-mono uppercase tracking-widest text-[#00E5E5] font-medium block">
                Core Capabilities
              </span>
              <h2
                className="text-2xl sm:text-3xl lg:text-[38px] font-light tracking-tight text-[#F5F5F7] leading-tight"
                style={{ textWrap: 'balance' }}
              >
                Connecting Industrial Equipment with Intelligent Operations
              </h2>
              <p className="text-base sm:text-[17px] text-[#C2C6D0] leading-relaxed font-normal">
                We bring industrial hardware and software together to support process visibility, control, reporting, and operational workflows.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              <div className="bg-[#0B101B] rounded-xl border border-[#292D36] p-7 shadow-sm hover:border-[#00E5E5]/50 transition-all duration-200 space-y-4 group">
                <div className="w-11 h-11 rounded-lg bg-[#050505] border border-[#292D36] flex items-center justify-center text-[#00E5E5] group-hover:border-[#00E5E5]/40 transition-colors">
                  <Radio className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-medium text-[#F5F5F7]">
                  Industrial Connectivity
                </h3>
                <p className="text-sm text-[#C2C6D0] leading-relaxed font-normal">
                  Connect plant-floor machinery, Modbus RTU sensors, and legacy PID instruments reliably across harsh industrial environments without rewiring.
                </p>
              </div>

              <div className="bg-[#0B101B] rounded-xl border border-[#292D36] p-7 shadow-sm hover:border-[#087BFF]/50 transition-all duration-200 space-y-4 group">
                <div className="w-11 h-11 rounded-lg bg-[#050505] border border-[#292D36] flex items-center justify-center text-[#087BFF] group-hover:border-[#087BFF]/40 transition-colors">
                  <Sliders className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-medium text-[#F5F5F7]">
                  Monitoring &amp; Control
                </h3>
                <p className="text-sm text-[#C2C6D0] leading-relaxed font-normal">
                  Equip operators with responsive browser HMIs, multi-zone temperature regulation, recipe locks, and automated emergency alarm triggers.
                </p>
              </div>

              <div className="bg-[#0B101B] rounded-xl border border-[#292D36] p-7 shadow-sm hover:border-[#A855F7]/50 transition-all duration-200 space-y-4 group">
                <div className="w-11 h-11 rounded-lg bg-[#050505] border border-[#292D36] flex items-center justify-center text-[#A855F7] group-hover:border-[#A855F7]/40 transition-colors">
                  <Database className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-medium text-[#F5F5F7]">
                  Operational Information
                </h3>
                <p className="text-sm text-[#C2C6D0] leading-relaxed font-normal">
                  Self-hosted, 100% offline edge processing that logs telemetry at 1-second intervals and generates audit-ready PDF batch records.
                </p>
              </div>
            </div>
          </section>
        );

      case 2:
        return (
          <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8 w-full" id="products">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <SectionHeading
                kicker="Field Hardware"
                title="Featured Industrial Hardware"
                description="Production-tested edge nodes and control hardware built for high-reliability factory deployment."
              />
              <a
                href="/hardware/specification/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/hardware/specification/');
                }}
                className="text-xs font-medium uppercase tracking-wider text-[#00E5E5] hover:underline flex items-center space-x-1 shrink-0 pb-2"
              >
                <span>View Full Datasheet &amp; Specs</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </a>
            </div>

            <div className="bg-[#0B101B] rounded-2xl border border-[#292D36] p-6 sm:p-8 lg:p-10 shadow-xl hover:border-[#41434A] transition-all">
              <div className="space-y-6">
                <div>
                  <div className="inline-flex items-center space-x-2 text-xs font-mono font-medium tracking-wider text-[#00E5E5] uppercase mb-2">
                    <span>MODEL: EM-DCN-01</span>
                    <span className="text-[#41434A]">|</span>
                    <span>DUAL-CORE ESP32</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-light text-[#F5F5F7] tracking-tight">
                    DCN &amp; Heat Controller
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#C2C6D0] leading-relaxed mt-2.5 font-normal">
                    Ruggedized edge telemetry gateway and multi-zone heating blanket controller. Taps directly into existing Autonics PID controllers over RS-485 Modbus RTU without panel rewiring, providing 4 independent 250V/10A relay channels and CT overcurrent protection.
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div className="bg-[#050505] p-3 rounded-lg border border-[#292D36]">
                    <span className="text-[#969DAA] text-[10px] uppercase font-mono block">Processing</span>
                    <span className="font-medium text-[#F5F5F7]">ESP32 240MHz</span>
                  </div>
                  <div className="bg-[#050505] p-3 rounded-lg border border-[#292D36]">
                    <span className="text-[#969DAA] text-[10px] uppercase font-mono block">Switching</span>
                    <span className="font-medium text-[#F5F5F7]">4x 250V / 10A</span>
                  </div>
                  <div className="bg-[#050505] p-3 rounded-lg border border-[#292D36]">
                    <span className="text-[#969DAA] text-[10px] uppercase font-mono block">Bus Protocol</span>
                    <span className="font-medium text-[#F5F5F7]">Modbus RTU</span>
                  </div>
                  <div className="bg-[#050505] p-3 rounded-lg border border-[#292D36]">
                    <span className="text-[#969DAA] text-[10px] uppercase font-mono block">Network Mode</span>
                    <span className="font-medium text-[#F5F5F7]">100% Offline</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <a
                    href="/hardware/dcn-heat-controller/"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/hardware/dcn-heat-controller/');
                    }}
                    className="group relative inline-flex items-center justify-center p-[1px] rounded-full overflow-hidden transition-all duration-300"
                  >
                    <span className="absolute inset-0 bg-gradient-to-r from-[#00E5E5] via-[#087BFF] to-[#A855F7]" />
                    <span className="relative flex items-center justify-center px-6 py-2.5 rounded-full bg-[#050505] group-hover:bg-[#050505]/70 text-xs font-medium uppercase tracking-wider text-white transition-colors duration-200">
                      <span>View Product Details</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-2 text-[#00E5E5]" />
                    </span>
                  </a>

                  <a
                    href="/contact/"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/contact/');
                    }}
                    className="text-xs text-[#969DAA] hover:text-[#00E5E5] transition-colors ml-auto flex items-center"
                  >
                    <span>Inquire for Custom Hardware (Water/Fuel/Sensors) →</span>
                  </a>
                </div>
              </div>
            </div>
          </section>
        );

      case 3:
        return (
          <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8 w-full">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <SectionHeading
                kicker="Problem-Oriented Discovery"
                title="Featured Industrial Solutions"
                description="Start from the specific operational challenge your facility faces on the plant floor."
              />
              <a
                href="/solutions/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/solutions/');
                }}
                className="text-xs font-medium uppercase tracking-wider text-[#00E5E5] hover:underline flex items-center space-x-1 shrink-0 pb-2"
              >
                <span>Explore All 9 Solutions</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {featuredSolutions.map((item) => (
                <div
                  key={item.challenge}
                  className="bg-[#0B101B] rounded-xl border border-[#292D36] p-6 sm:p-7 shadow-sm hover:border-[#41434A] transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-lg bg-[#050505] border border-[#292D36] text-[#00E5E5] flex items-center justify-center font-bold">
                        {getSoftwareIcon(item.slug, 'w-5 h-5')}
                      </div>
                      <span className="text-xs font-mono font-medium text-[#00E5E5] bg-[#00E5E5]/10 px-2.5 py-1 rounded border border-[#00E5E5]/20">
                        {item.solution}
                      </span>
                    </div>

                    <h3 className="text-lg font-medium text-[#F5F5F7] mb-2 group-hover:text-[#00E5E5] transition-colors">
                      {item.challenge}
                    </h3>

                    <p className="text-sm text-[#C2C6D0] leading-relaxed mb-4 font-normal">
                      {item.symptom}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#292D36] flex items-center justify-between text-xs">
                    <span className="text-[#969DAA]">
                      Platform: <strong className="text-[#F5F5F7] font-medium">{item.purpose}</strong>
                    </span>
                    <a
                      href={item.route}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(item.route);
                      }}
                      className="inline-flex items-center text-[#00E5E5] hover:underline font-medium"
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-[#080D18] rounded-xl border border-[#292D36] p-6 text-[#F5F5F7] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="space-y-1 text-center sm:text-left">
                <h4 className="text-sm font-medium text-white flex items-center justify-center sm:justify-start gap-2">
                  <Sparkles className="w-4 h-4 text-[#00E5E5]" />
                  <span>Looking for the complete industrial software catalogue?</span>
                </h4>
                <p className="text-xs text-[#969DAA]">
                  Explore all 9 modular software platforms including Postern (Doors), Manifest (Tooling), and Census (Edge Video).
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <a
                  href="/demo/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/demo/');
                  }}
                  className="px-4 py-2 text-xs font-medium uppercase tracking-wider text-[#C2C6D0] hover:text-white bg-[#0B101B] hover:bg-[#111A2E] rounded-full border border-[#41434A] transition-colors"
                >
                  See Demo
                </a>
                <a
                  href="/software/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/software/');
                  }}
                  className="px-4 py-2 text-xs font-medium uppercase tracking-wider text-white bg-gradient-to-r from-[#00E5E5]/80 to-[#087BFF]/80 hover:from-[#00E5E5] hover:to-[#087BFF] rounded-full transition-colors"
                >
                  All Software (9) →
                </a>
              </div>
            </div>
          </section>
        );

      case 4:
        return (
          <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8 w-full">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <SectionHeading
                kicker="Supported Sectors"
                title="Industries We Support"
                description="Tailored engineering applications grounded in real operational constraints across core manufacturing sectors."
              />
              <a
                href="/industries/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/industries/');
                }}
                className="text-xs font-medium uppercase tracking-wider text-[#00E5E5] hover:underline flex items-center space-x-1 shrink-0 pb-2"
              >
                <span>View All Industries</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-[#0B101B] rounded-xl p-6 border border-[#292D36] hover:border-[#41434A] transition-all flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-lg bg-[#050505] border border-[#292D36] text-[#00E5E5] flex items-center justify-center font-bold mb-4">
                    <Wind className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-medium text-[#F5F5F7] mb-1.5">
                    Wind Blade Composites
                  </h4>
                  <p className="text-xs text-[#C2C6D0] leading-relaxed">
                    Multi-zone mould heating, exothermic cure monitoring, and 3-blade rotor set center-of-gravity balancing.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#292D36]">
                  <a
                    href="/industries/"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/industries/');
                    }}
                    className="text-xs font-medium text-[#00E5E5] hover:underline inline-flex items-center"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </a>
                </div>
              </div>

              <div className="bg-[#0B101B] rounded-xl p-6 border border-[#292D36] hover:border-[#41434A] transition-all flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-lg bg-[#050505] border border-[#292D36] text-[#087BFF] flex items-center justify-center font-bold mb-4">
                    <Flame className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-medium text-[#F5F5F7] mb-1.5">
                    Thermal &amp; Process Heating
                  </h4>
                  <p className="text-xs text-[#C2C6D0] leading-relaxed">
                    Non-intrusive telemetry tap-in for existing Autonics PID controllers and overcurrent protection on blanket zones.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#292D36]">
                  <a
                    href="/industries/"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/industries/');
                    }}
                    className="text-xs font-medium text-[#00E5E5] hover:underline inline-flex items-center"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </a>
                </div>
              </div>

              <div className="bg-[#0B101B] rounded-xl p-6 border border-[#292D36] hover:border-[#41434A] transition-all flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-lg bg-[#050505] border border-[#292D36] text-[#A855F7] flex items-center justify-center font-bold mb-4">
                    <ShieldAlert className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-medium text-[#F5F5F7] mb-1.5">
                    Plant Safety &amp; Egress
                  </h4>
                  <p className="text-xs text-[#C2C6D0] leading-relaxed">
                    Centralized fire alarm siren staging, automated ventilation dampers, and fail-safe magnetic door locks.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#292D36]">
                  <a
                    href="/industries/"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/industries/');
                    }}
                    className="text-xs font-medium text-[#00E5E5] hover:underline inline-flex items-center"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </a>
                </div>
              </div>

              <div className="bg-[#0B101B] rounded-xl p-6 border border-[#292D36] hover:border-[#41434A] transition-all flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-lg bg-[#050505] border border-[#292D36] text-[#00E5E5] flex items-center justify-center font-bold mb-4">
                    <Factory className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-medium text-[#F5F5F7] mb-1.5">
                    Discrete Manufacturing
                  </h4>
                  <p className="text-xs text-[#C2C6D0] leading-relaxed">
                    Tool calibration expiry enforcement, production lot genealogy, submetering, and edge camera dock analytics.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#292D36]">
                  <a
                    href="/industries/"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/industries/');
                    }}
                    className="text-xs font-medium text-[#00E5E5] hover:underline inline-flex items-center"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </a>
                </div>
              </div>
            </div>
          </section>
        );

      case 5:
        return (
          <section className="bg-[#080D18] border-y border-[#292D36] py-16 sm:py-20 w-full">
            <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
              <SectionHeading
                kicker="The Operational Journey"
                title="How We Works"
                description="A four-stage engineering workflow connecting physical equipment to actionable operational insights."
                align="center"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="bg-[#0B101B] rounded-xl p-6 border border-[#292D36] shadow-sm flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-mono font-medium text-[#00E5E5] bg-[#00E5E5]/10 px-2.5 py-0.5 rounded border border-[#00E5E5]/20 inline-block mb-3">
                      Stage 01
                    </span>
                    <h3 className="text-base font-medium text-[#F5F5F7] mb-2">
                      Understand Operation
                    </h3>
                    <p className="text-xs text-[#C2C6D0] leading-relaxed">
                      Identify process constraints, field sensors, and machinery interfaces across your plant floor.
                    </p>
                  </div>
                </div>

                <div className="bg-[#0B101B] rounded-xl p-6 border border-[#292D36] shadow-sm flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-mono font-medium text-[#087BFF] bg-[#087BFF]/10 px-2.5 py-0.5 rounded border border-[#087BFF]/20 inline-block mb-3">
                      Stage 02
                    </span>
                    <h3 className="text-base font-medium text-[#F5F5F7] mb-2">
                      Connect Equipment
                    </h3>
                    <p className="text-xs text-[#C2C6D0] leading-relaxed">
                      Deploy non-intrusive Modbus RTU/RS485 taps and industrial edge nodes with zero panel rewiring.
                    </p>
                  </div>
                </div>

                <div className="bg-[#0B101B] rounded-xl p-6 border border-[#292D36] shadow-sm flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-mono font-medium text-[#A855F7] bg-[#A855F7]/10 px-2.5 py-0.5 rounded border border-[#A855F7]/20 inline-block mb-3">
                      Stage 03
                    </span>
                    <h3 className="text-base font-medium text-[#F5F5F7] mb-2">
                      Monitor &amp; Manage
                    </h3>
                    <p className="text-xs text-[#C2C6D0] leading-relaxed">
                      Access live browser-based telemetry, multi-zone recipe locks, and localized control workflows.
                    </p>
                  </div>
                </div>

                <div className="bg-[#0B101B] rounded-xl p-6 border border-[#292D36] shadow-sm flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-mono font-medium text-[#00E5E5] bg-[#00E5E5]/10 px-2.5 py-0.5 rounded border border-[#00E5E5]/20 inline-block mb-3">
                      Stage 04
                    </span>
                    <h3 className="text-base font-medium text-[#F5F5F7] mb-2">
                      Act on Information
                    </h3>
                    <p className="text-xs text-[#C2C6D0] leading-relaxed">
                      Generate tamper-evident batch reports, digital certificates, and actionable audit records.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );

      case 6:
        return (
          <div className="w-full flex-1 flex flex-col justify-between">
            <div className="py-12 sm:py-16">
              <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="dark-section relative rounded-2xl bg-gradient-to-b from-[#080D18] to-[#0B101B] border border-[#292D36] p-8 sm:p-14 text-[#F5F5F7] text-center space-y-6 overflow-hidden">
                  <div
                    className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#00E5E5]/10 rounded-full blur-[100px] pointer-events-none"
                    aria-hidden="true"
                  />

                  <div className="relative z-10 space-y-4">
                    <span className="text-xs font-mono uppercase tracking-widest text-[#00E5E5] font-medium block">
                      Direct Engineering Engagement
                    </span>
                    <h2
                      className="text-2xl sm:text-3xl lg:text-[40px] font-light tracking-tight text-white max-w-2xl mx-auto leading-tight"
                      style={{ textWrap: 'balance' }}
                    >
                      Let's Discuss Your Industrial Requirements
                    </h2>
                    <p className="text-base sm:text-[17px] text-[#C2C6D0] max-w-xl mx-auto leading-relaxed font-normal">
                      Whether you need to retrofit composite mould heating, connect factory telemetry, or pilot a localized software platform, our engineering team in Vadodara is ready to help.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                      <a
                        href="/contact/"
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate('/contact/');
                        }}
                        className="group relative inline-flex items-center justify-center p-[1px] rounded-full overflow-hidden transition-all duration-300 shadow-lg hover:shadow-[#00E5E5]/20"
                      >
                        <span className="absolute inset-0 bg-gradient-to-r from-[#00E5E5] via-[#087BFF] to-[#A855F7]" />
                        <span className="relative flex items-center justify-center px-8 py-3 rounded-full bg-[#050505] group-hover:bg-[#050505]/70 text-xs font-medium uppercase tracking-wider text-white transition-colors duration-200">
                          <span>Request a Quote</span>
                          <ArrowRight className="w-3.5 h-3.5 ml-2 text-[#00E5E5] group-hover:translate-x-1 transition-transform" />
                        </span>
                      </a>

                      <a
                        href="/contact/"
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate('/contact/');
                        }}
                        className="inline-flex items-center justify-center px-7 py-3 text-xs font-medium uppercase tracking-wider text-[#C2C6D0] hover:text-white bg-[#050505] hover:bg-[#111A2E] border border-[#41434A] rounded-full transition-colors"
                      >
                        <span>Talk to Our Team</span>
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

  // Render 9 visual slides: 1 clone before, 7 real slides, 1 clone after
  const visualSlides = [
    { id: 'clone-last', realIndex: 6, isClone: true },
    { id: 'slide-0', realIndex: 0, isClone: false },
    { id: 'slide-1', realIndex: 1, isClone: false },
    { id: 'slide-2', realIndex: 2, isClone: false },
    { id: 'slide-3', realIndex: 3, isClone: false },
    { id: 'slide-4', realIndex: 4, isClone: false },
    { id: 'slide-5', realIndex: 5, isClone: false },
    { id: 'slide-6', realIndex: 6, isClone: false },
    { id: 'clone-first', realIndex: 0, isClone: true },
  ];

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full overflow-hidden bg-[#050505] text-[#F5F5F7] select-none-when-navigating"
    >
      {/* =========================================================================
          HORIZONTAL PRESENTATION SLIDER TRACK (Continuous Infinite Loop)
          Translates horizontally along X-axis: transform: translate3d(-X%, 0, 0)
          ========================================================================= */}
      <div
        ref={trackRef}
        onTransitionEnd={handleTransitionEnd}
        className="w-full h-full flex flex-row"
        style={{
          transform: `translate3d(-${currentIndex * 100}%, 0, 0)`,
          transition:
            isTransitioning && !prefersReducedMotion
              ? 'transform 700ms cubic-bezier(0.25, 1, 0.5, 1)'
              : 'none',
        }}
      >
        {visualSlides.map((item, visualIndex) => (
          <div
            key={item.id}
            ref={(el) => {
              slideRefs.current[visualIndex] = el;
            }}
            onClick={handleSlideClick}
            className="w-full min-w-full max-w-full h-full min-h-full max-h-full flex-shrink-0 overflow-y-auto overflow-x-hidden"
            style={{ scrollbarWidth: 'thin' }}
            aria-hidden={item.isClone}
          >
            {item.realIndex === 6 ? (
              <div className="w-full min-h-full flex flex-col justify-start">
                {renderSlideContent(item.realIndex)}
              </div>
            ) : (
              <div className="min-h-full flex flex-col justify-center py-8 sm:py-12">
                {renderSlideContent(item.realIndex)}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* =========================================================================
          FLOATING HORIZONTAL PRESENTATION CONTROLS (Bottom Center Pill)
          Interactive bullets, step buttons, slide titles, and infinite loop badge
          ========================================================================= */}
      <div
        className="control-bar fixed bottom-5 sm:bottom-6 left-1/2 -translate-x-1/2 z-40 flex items-center space-x-3 bg-[#050505]/85 backdrop-blur-md border border-[#292D36]/90 px-4 py-2 rounded-full shadow-2xl pointer-events-auto"
        aria-label="Horizontal Presentation Slider Controls"
      >
        {/* Previous Slide Button */}
        <button
          type="button"
          onClick={goToPrev}
          aria-label="Previous Slide (moves right to left)"
          className="p-1.5 text-[#969DAA] hover:text-[#00E5E5] transition-colors focus:outline-none rounded-full hover:bg-[#0B101B] cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {/* 7 Interactive Slide Position Bullets */}
        <div className="flex items-center space-x-1.5" role="tablist" aria-label="Slide indicators">
          {SLIDE_TITLES.map((title, idx) => {
            const isActive = idx === realSlideIndex;
            return (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Jump to slide ${idx + 1}: ${title}`}
                onClick={(e) => {
                  e.stopPropagation();
                  goToSlide(idx);
                }}
                className="group relative flex items-center justify-center p-1 focus:outline-none rounded-full cursor-pointer"
              >
                <span
                  className={`transition-all duration-300 rounded-full ${
                    isActive
                      ? 'w-6 h-2 bg-gradient-to-r from-[#00E5E5] to-[#FF6B00] shadow-[0_0_10px_rgba(0,229,229,0.5)]'
                      : 'w-2 h-2 bg-[#41434A] group-hover:bg-[#969DAA]'
                  }`}
                />
                {/* Floating Tooltip */}
                <span className="absolute bottom-full mb-3 px-2.5 py-1 text-[11px] font-mono tracking-wide rounded bg-[#0B101B] border border-[#292D36] text-[#F5F5F7] whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity shadow-lg">
                  <span className="text-[#00E5E5] mr-1.5 font-bold">0{idx + 1}</span>
                  {title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Next Slide Button */}
        <button
          type="button"
          onClick={goToNext}
          aria-label="Next Slide (moves left to right)"
          className="p-1.5 text-[#969DAA] hover:text-[#00E5E5] transition-colors focus:outline-none rounded-full hover:bg-[#0B101B] cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        {/* Separator */}
        <span className="text-[#41434A] hidden sm:inline">|</span>

        {/* Current Slide Info & Infinite Loop Badge */}
        <div className="hidden sm:flex items-center space-x-2 text-xs font-mono">
          <span className="text-[#00E5E5] font-semibold">0{realSlideIndex + 1} / 0{TOTAL_SLIDES}</span>
          <span className="text-[#C2C6D0] font-medium">{SLIDE_TITLES[realSlideIndex]}</span>
          <span className="inline-flex items-center gap-1 text-[10px] text-[#00E5E5] bg-[#00E5E5]/10 border border-[#00E5E5]/30 px-1.5 py-0.5 rounded font-mono">
            <Repeat className="w-3 h-3 animate-spin-slow" />
            <span>LOOP</span>
          </span>
        </div>
      </div>
    </div>
  );
}
