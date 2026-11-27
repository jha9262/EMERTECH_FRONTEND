import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ArrowRight } from 'lucide-react';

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
  cta?: {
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

  const activeSlide = SLIDES[activeIndex];

  return (
    <section
      className="relative bg-[#020610] text-[#F5F5F7] overflow-hidden py-12 sm:py-16 lg:py-20"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Emertech Industrial Capabilities Showcase"
    >
      {/* Background ambient glows with industrial orange and cyan accents */}
      <div
        className="hero-ambient-glow absolute top-1/2 right-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-[#00E5E5]/15 via-[#087BFF]/15 to-[#FF6B00]/10 rounded-full blur-[130px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="hero-ambient-glow absolute top-0 right-0 w-[400px] h-[400px] bg-[#00E5E5]/10 rounded-full blur-[110px] pointer-events-none"
        aria-hidden="true"
      />

      {/* Right 50% Hero Background Image (Industrial Heating Blanket) */}
      <div
        className="hero-media-wrapper absolute inset-y-0 right-0 w-full lg:w-1/2 pointer-events-none overflow-hidden z-0"
      >
        <img
          src="/assets/hero-industrial-heating.png"
          alt=""
          role="presentation"
          className="w-full h-full object-cover transition-opacity duration-300 opacity-20 sm:opacity-30 lg:opacity-100"
          style={{
            objectPosition: 'center 60%',
            maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.5) 12%, black 28%, black 100%)',
            WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.5) 12%, black 28%, black 100%)',
          }}
        />

        {/* Desktop Left-Edge Blend: Soft gradient dissolving image into the left pale blue-gray panel */}
        <div
          className="hidden lg:block absolute inset-y-0 left-0 w-32 xl:w-48 pointer-events-none"
          style={{
            background: 'linear-gradient(to right, #eaf3f7 0%, rgba(234, 243, 247, 0.5) 45%, rgba(234, 243, 247, 0) 100%)',
          }}
        />

        {/* Mobile / Tablet Overlay: Ensures 100% text readability and prevents visual collision */}
        <div
          className="lg:hidden absolute inset-0 pointer-events-none"
          style={{
            background: 'linear-gradient(to right, #eaf3f7 35%, rgba(234, 243, 247, 0.85) 75%, rgba(234, 243, 247, 0.55) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl lg:max-w-xl xl:max-w-2xl space-y-6">
          {/* Breadcrumb */}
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
            <span className="text-[#41434A]">/</span>
            <span className="text-[#C2C6D0]">Industrial Solutions</span>
          </div>

          {/* Roller Content Container: Single CSS Grid cell prevents any layout shift */}
          <div className="grid grid-cols-1 grid-rows-1 items-start">
            {SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={slide.id}
                  className={`col-start-1 row-start-1 space-y-4 transition-all duration-500 ease-in-out ${
                    isActive
                      ? 'opacity-100 translate-x-0 pointer-events-auto z-10'
                      : 'opacity-0 pointer-events-none z-0 ' +
                        (idx < activeIndex ? '-translate-x-6' : 'translate-x-6')
                  } ${prefersReducedMotion ? '!translate-x-0 !transition-none' : ''}`}
                  aria-hidden={!isActive}
                >
                  <h1
                    className="home-hero-title text-4xl sm:text-5xl lg:text-[54px] font-light tracking-tight text-white leading-[1.12] min-h-[120px] sm:min-h-[150px] lg:min-h-[175px] flex flex-col justify-start"
                    style={{ textWrap: 'balance' }}
                  >
                    {slide.headline}
                  </h1>

                  <p className="text-base sm:text-[17px] text-[#C2C6D0] leading-relaxed font-normal max-w-2xl min-h-[48px]">
                    {slide.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Action Row: Primary CTA Button */}
          {activeSlide.cta && (
            <div className="pt-1">
              <a
                href={activeSlide.cta.path}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(activeSlide.cta!.path);
                }}
                className="group relative inline-flex items-center justify-center p-[1px] rounded-full overflow-hidden transition-all duration-300 shadow-md hover:shadow-[#00E5E5]/20"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-[#00E5E5] via-[#087BFF] to-[#FF6B00] transition-all duration-300 group-hover:opacity-90" />
                <span className="relative flex items-center justify-center px-7 py-3 rounded-full bg-[#050505] group-hover:bg-[#050505]/60 text-xs font-medium uppercase tracking-wider text-white transition-colors duration-200">
                  <span>{activeSlide.cta.label}</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-2 text-[#00E5E5] group-hover:translate-x-1 transition-transform" />
                </span>
              </a>
            </div>
          )}

          {/* Supporting Text Pillars with Colored Industrial Dots */}
          <div className="pt-6 border-t border-[#292D36]/70 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            {activeSlide.supporting.map((item, itemIdx) => (
              <div key={itemIdx} className="flex items-center space-x-2.5 transition-opacity duration-300">
                <span
                  className="w-2 h-2 rounded-full shrink-0 transition-colors duration-300 shadow-xs"
                  style={{ backgroundColor: item.color }}
                />
                <span className="font-medium text-[#F5F5F7] tracking-tight">{item.title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
