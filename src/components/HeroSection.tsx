import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

interface HeroSectionProps {
  onNavigate: (path: string) => void;
}

interface SlideData {
  id: string;
  category: string;
  badge: string;
  headline: React.ReactNode;
  description: string;
  supporting: {
    title: string;
    color: string;
  }[];
  cta: {
    label: string;
    path: string;
  };
}

const SLIDES: SlideData[] = [
  {
    id: 'industrial-connectivity',
    category: 'Industrial Connectivity',
    badge: 'Slide 1 — Industrial Connectivity',
    headline: (
      <>
        Precision Hardware.
        <br />
        <span className="font-normal epam-gradient-text">Intelligent Software.</span>
        <br />
        Engineered for Industry.
      </>
    ),
    description:
      'We build industrial connectivity and process control systems that turn complex operations into clear, actionable intelligence.',
    supporting: [
      { title: 'Industrial Connectivity', color: '#00E5E5' },
      { title: 'Process Monitoring & Control', color: '#087BFF' },
      { title: 'Localized Industrial Software', color: '#FF6B00' },
    ],
    cta: {
      label: 'Explore Products',
      path: '/hardware/',
    },
  },
  {
    id: 'process-monitoring-control',
    category: 'Process Monitoring & Control',
    badge: 'Slide 2 — Process Monitoring & Control',
    headline: (
      <>
        Connect.
        <br />
        <span className="font-normal epam-gradient-text">Monitor.</span>
        <br />
        Control.
      </>
    ),
    description:
      'Connect industrial equipment, monitor real-time process data, and manage operations through integrated hardware and software.',
    supporting: [
      { title: 'Industrial Connectivity', color: '#00E5E5' },
      { title: 'Monitoring & Control', color: '#FF6B00' },
      { title: 'Operational Information', color: '#087BFF' },
    ],
    cta: {
      label: 'Explore Solutions',
      path: '/solutions/',
    },
  },
  {
    id: 'localized-industrial-software',
    category: 'Localized Industrial Software',
    badge: 'Slide 3 — Localized Industrial Software',
    headline: (
      <>
        Intelligent Operations.
        <br />
        <span className="font-normal epam-gradient-text">Built for Industry.</span>
      </>
    ),
    description:
      'Turn plant-floor telemetry into actionable insights, operational visibility, and traceable production records.',
    supporting: [
      { title: 'Edge Processing', color: '#00E5E5' },
      { title: 'Process Visibility', color: '#087BFF' },
      { title: 'Digital Traceability', color: '#FF6B00' },
    ],
    cta: {
      label: 'See Demo',
      path: '/demo/',
    },
  },
];

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Respect reduced-motion accessibility preference
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  // Automatically advance every 5.5 seconds (pause on hover or reduced motion)
  useEffect(() => {
    if (isPaused || prefersReducedMotion) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      handleNext();
    }, 5500);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, prefersReducedMotion, handleNext]);

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    }
  };

  const activeSlide = SLIDES[activeIndex];

  return (
    <section
      className="relative bg-[#020610] text-[#F5F5F7] overflow-hidden py-18 sm:py-24 lg:py-28 border-b border-[#292D36]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="Emertech Industrial Capabilities Showcase"
    >
      {/* Background ambient glows with industrial orange and cyan accents */}
      <div
        className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-[#00E5E5]/15 via-[#087BFF]/15 to-[#FF6B00]/10 rounded-full blur-[130px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#00E5E5]/10 rounded-full blur-[110px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl space-y-6">
          {/* Breadcrumb & Slide Status Badge */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center space-x-2 text-xs font-mono text-[#969DAA]">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/');
                }}
                className="hover:text-[#00E5E5] transition-colors"
              >
                Home
              </a>
              <span>&gt;</span>
              <span className="text-[#C2C6D0]">Industrial Solutions</span>
            </div>

            {/* Industrial category pill with orange highlight */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono bg-[#050505] border border-[#292D36] text-[#969DAA]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B00] animate-pulse" />
              <span className="text-[#F5F5F7] font-medium">{activeSlide.category}</span>
              {isPaused && (
                <span className="text-[10px] text-[#FF6B00] uppercase font-mono tracking-wider ml-1">
                  (Paused)
                </span>
              )}
            </div>
          </div>

          {/* Roller Content Container: Single CSS Grid cell prevents any layout shift */}
          <div className="grid grid-cols-1 grid-rows-1 items-start">
            {SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={slide.id}
                  className={`col-start-1 row-start-1 space-y-5 transition-all duration-500 ease-in-out ${
                    isActive
                      ? 'opacity-100 translate-x-0 pointer-events-auto z-10'
                      : 'opacity-0 pointer-events-none z-0 ' +
                        (idx < activeIndex ? '-translate-x-6' : 'translate-x-6')
                  } ${prefersReducedMotion ? '!translate-x-0 !transition-none' : ''}`}
                  aria-hidden={!isActive}
                >
                  <h1
                    className="home-hero-title text-4xl sm:text-5xl lg:text-[54px] font-light tracking-tight text-white leading-[1.14] min-h-[140px] sm:min-h-[175px] lg:min-h-[195px] flex flex-col justify-start"
                    style={{ textWrap: 'balance' }}
                  >
                    {slide.headline}
                  </h1>

                  <p className="text-base sm:text-[17px] text-[#C2C6D0] leading-relaxed font-normal max-w-xl min-h-[52px]">
                    {slide.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Action Row: Dynamic CTA Button & Tactile Roller Controls */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href={activeSlide.cta.path}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(activeSlide.cta.path);
              }}
              className="group relative inline-flex items-center justify-center p-[1px] rounded-full overflow-hidden transition-all duration-300 shadow-lg hover:shadow-[#00E5E5]/20"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-[#00E5E5] via-[#087BFF] to-[#FF6B00] transition-all duration-300 group-hover:opacity-90" />
              <span className="relative flex items-center justify-center px-7 py-3 rounded-full bg-[#050505] group-hover:bg-[#050505]/60 text-xs font-medium uppercase tracking-wider text-white transition-colors duration-200">
                <span>{activeSlide.cta.label}</span>
                <ArrowRight className="w-3.5 h-3.5 ml-2 text-[#00E5E5] group-hover:translate-x-1 transition-transform" />
              </span>
            </a>

            {/* Pagination Indicators & Manual Step Controls */}
            <div className="flex items-center space-x-3 bg-[#050505] border border-[#292D36] rounded-full px-3.5 py-2 text-xs font-mono shadow-sm">
              <button
                type="button"
                onClick={handlePrev}
                className="p-1 text-[#969DAA] hover:text-[#00E5E5] transition-colors focus:outline-none rounded-full"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {/* 3 Pagination indicators */}
              <div className="flex items-center space-x-1.5" role="tablist" aria-label="Hero carousel pagination">
                {SLIDES.map((s, sIdx) => {
                  const isDotActive = sIdx === activeIndex;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      role="tab"
                      aria-selected={isDotActive}
                      aria-label={`Go to ${s.badge}`}
                      onClick={() => setActiveIndex(sIdx)}
                      className={`transition-all duration-300 rounded-full h-2 focus:outline-none ${
                        isDotActive
                          ? 'w-7 bg-gradient-to-r from-[#FF6B00] to-[#00E5E5]'
                          : 'w-2 bg-[#292D36] hover:bg-[#41434A]'
                      }`}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleNext}
                className="p-1 text-[#969DAA] hover:text-[#00E5E5] transition-colors focus:outline-none rounded-full"
                aria-label="Next slide"
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              <span className="text-[11px] text-[#969DAA] pl-1.5 border-l border-[#292D36]">
                0{activeIndex + 1} / 0{SLIDES.length}
              </span>
            </div>
          </div>

          {/* Supporting Text Pillars with Colored Industrial Dots */}
          <div className="pt-8 border-t border-[#292D36] grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            {activeSlide.supporting.map((item, itemIdx) => (
              <div key={itemIdx} className="flex items-center space-x-2 transition-opacity duration-300">
                <span
                  className="w-1.5 h-1.5 rounded-full shrink-0 transition-colors duration-300"
                  style={{ backgroundColor: item.color }}
                />
                <span className="font-medium text-[#F5F5F7]">{item.title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
