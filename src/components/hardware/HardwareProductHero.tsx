import React from 'react';
import { ArrowDown, ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Breadcrumbs } from '../Breadcrumbs';
import { HardwareDetailPageData } from '../../data/hardware-pages';
import { HardwareCapabilityIcon } from './HardwareCapabilityIcon';

interface HardwareProductHeroProps {
  product: HardwareDetailPageData;
  onNavigate: (path: string) => void;
}

const HERO_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Shared content block for the integrated hardware visual caption card.
 */
function HeroMediaCardContent({
  title,
  detail,
  badge,
  mobile = false,
}: {
  title: string;
  detail: string;
  badge: string;
  mobile?: boolean;
}) {
  return (
    <>
      <div className="min-w-0 space-y-0.5 pl-3 border-l-2 border-[#D9531E]">
        <div
          className={`${
            mobile ? 'text-[13.5px]' : 'text-sm'
          } font-semibold text-[#0F172A] tracking-[-0.01em] leading-snug`}
        >
          {title}
        </div>
        <p className="text-xs text-[#475569] leading-relaxed">{detail}</p>
      </div>

      <span
        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-semibold bg-[#FDF4F0] text-[#B84315] border border-[#F5CFC0] shrink-0 ${
          mobile ? 'self-start' : ''
        }`}
      >
        <CheckCircle2 className="w-3.5 h-3.5 text-[#D9531E]" aria-hidden="true" />
        <span>{badge}</span>
      </span>
    </>
  );
}

/**
 * Precision B2B industrial product hero engineered for clarity, hierarchy,
 * refined elevation, and integrated factory photography.
 */
export function HardwareProductHero({ product, onNavigate }: HardwareProductHeroProps) {
  const shouldReduceMotion = useReducedMotion();

  const handleExploreCapabilities = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const targetId = product.secondaryCta?.href.replace('#', '') || 'capabilities';
    const target = document.getElementById(targetId);
    target?.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
  };

  return (
    <section
      id="introduction"
      className="relative overflow-hidden border-b border-slate-200 bg-white pt-6 pb-14 sm:pt-8 sm:pb-18 lg:pb-22"
      aria-labelledby="product-intro-title"
    >
      {/* Subtle precision engineering dot grid background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.42]"
        style={{
          backgroundImage: 'radial-gradient(#CBD5E1 0.85px, transparent 0.85px)',
          backgroundSize: '24px 24px',
          maskImage:
            'radial-gradient(ellipse 75% 70% at 72% 35%, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.25) 60%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 75% 70% at 72% 35%, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.25) 60%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      {/* Soft architectural warmth on right stage */}
      <div
        className="pointer-events-none absolute -top-28 right-0 w-[620px] h-[520px] rounded-full opacity-60 blur-3xl"
        style={{
          background:
            'radial-gradient(circle at 60% 40%, rgba(217, 83, 30, 0.055), rgba(241, 245, 249, 0.5) 55%, transparent 80%)',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        <Breadcrumbs
          dark={false}
          items={[
            { label: 'Hardware', path: '/products/' },
            { label: product.name },
          ]}
          onNavigate={onNavigate}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-center">
          {/* Left Column: Engineering Hierarchy, CTAs & 2x2 Capability Grid */}
          <div className="lg:col-span-6 space-y-7">
            <div className="space-y-4">
              {/* Eyebrow Category + Model Code Specification Pill */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={
                  shouldReduceMotion ? { duration: 0 } : { duration: 0.38, ease: HERO_EASE }
                }
                className="flex flex-wrap items-center gap-2.5"
              >
                <div className="inline-flex items-center gap-2">
                  <span
                    className="w-4 h-[2px] rounded-full bg-[#D9531E]"
                    aria-hidden="true"
                  />
                  <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.15em] text-[#B84315]">
                    {product.categoryLabel}
                  </span>
                </div>

                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-mono font-medium bg-[#F8FAFC] text-[#334155] border border-[#E2E8F0] shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
                  {product.modelBadge}
                </span>
              </motion.div>

              {/* Product Title & Authoritative Tagline */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { duration: 0.44, delay: 0.05, ease: HERO_EASE }
                }
                className="space-y-2"
              >
                <h1
                  id="product-intro-title"
                  className="text-3xl sm:text-4xl lg:text-[42px] xl:text-[44px] font-bold tracking-[-0.03em] text-[#0F172A] leading-[1.08]"
                  style={{ textWrap: 'balance' }}
                >
                  {product.name}
                </h1>
                <p className="text-[17px] sm:text-[19px] font-medium tracking-[-0.015em] text-[#D9531E]">
                  {product.tagline}
                </p>
              </motion.div>

              {/* Description Paragraph */}
              <motion.p
                initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { duration: 0.44, delay: 0.1, ease: HERO_EASE }
                }
                className="text-[15.5px] sm:text-base text-[#475569] leading-[1.65] max-w-[540px]"
              >
                {product.shortDescription}
              </motion.p>

              {/* Refined Primary & Secondary Action Buttons */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { duration: 0.44, delay: 0.14, ease: HERO_EASE }
                }
                className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1.5"
              >
                <a
                  href="/contact/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact/');
                  }}
                  className="preserve-white inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-6 py-3 rounded-lg bg-[#D9531E] hover:bg-[#BF4414] active:bg-[#AA3B10] text-[#FFFFFF] text-[13.5px] font-semibold tracking-[-0.005em] shadow-[0_1px_2px_rgba(15,23,42,0.08),0_8px_18px_-6px_rgba(217,83,30,0.34)] hover:shadow-[0_2px_4px_rgba(15,23,42,0.1),0_12px_24px_-6px_rgba(217,83,30,0.42)] hover:-translate-y-0.5 transition-all duration-200 group"
                >
                  <span className="text-[#FFFFFF]">{product.enquiryCtaLabel}</span>
                  <ArrowRight className="w-4 h-4 text-[#FFFFFF] group-hover:translate-x-0.5 transition-transform duration-200" />
                </a>

                <a
                  href={product.secondaryCta?.href || '#capabilities'}
                  onClick={handleExploreCapabilities}
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-3 rounded-lg bg-white hover:bg-[#F8FAFC] border border-[#CBD5E1] hover:border-[#94A3B8] text-[#0F172A] text-[13.5px] font-semibold tracking-[-0.005em] shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:-translate-y-0.5 transition-all duration-200 group"
                >
                  <span>{product.secondaryCta?.label || 'Explore Capabilities'}</span>
                  <ArrowDown className="w-4 h-4 text-[#D9531E] group-hover:translate-y-0.5 transition-transform duration-200" />
                </a>
              </motion.div>
            </div>

            {/* 2x2 Capability Grid: Clean Architectural Cards with Machined Icon Sockets */}
            <div className="pt-5 space-y-3.5">
              <div className="flex items-center gap-3">
                <h2 className="text-[10.5px] font-mono font-semibold uppercase tracking-[0.16em] text-[#64748B] shrink-0">
                  Key Capabilities
                </h2>
                <span className="h-px flex-1 bg-[#E2E8F0]" aria-hidden="true" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {product.heroCapabilities.map((item, idx) => (
                  <motion.div
                    key={item.title}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { duration: 0.4, delay: 0.16 + idx * 0.05, ease: HERO_EASE }
                    }
                    className="group relative rounded-xl border border-[#E2E8F0] hover:border-[#CBD5E1] bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.03),0_4px_12px_-4px_rgba(15,23,42,0.04)] hover:shadow-[0_4px_10px_rgba(15,23,42,0.05),0_14px_26px_-8px_rgba(15,23,42,0.09)] hover:-translate-y-0.5 transition-all duration-200 flex items-start gap-3.5 overflow-hidden"
                  >
                    {/* Subtle precision top accent line on hover */}
                    <span
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-[#D9531E] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                      aria-hidden="true"
                    />

                    <div className="w-9 h-9 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] group-hover:bg-[#FDF4F0] group-hover:border-[#F5CFC0] text-[#334155] group-hover:text-[#D9531E] flex items-center justify-center shrink-0 transition-colors duration-200">
                      <HardwareCapabilityIcon name={item.icon} className="w-[17px] h-[17px]" />
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-[13.5px] font-semibold tracking-[-0.01em] text-[#0F172A] leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-[12.5px] text-[#64748B] group-hover:text-[#475569] mt-0.5 leading-snug transition-colors duration-200">
                        {item.subtitle}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Architectural Visual Frame + Integrated Floating Info Card */}
          <motion.div
            className="lg:col-span-6"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.5, delay: 0.1, ease: HERO_EASE }
            }
          >
            <div className="group relative rounded-2xl bg-[#F4F6F9] p-2 sm:p-2.5 border border-[#E2E8F0] shadow-[0_20px_50px_-16px_rgba(15,23,42,0.14),0_4px_12px_-4px_rgba(15,23,42,0.05)]">
              <div
                className={`relative rounded-xl overflow-hidden bg-[#0F172A] ${
                  product.heroMedia.aspectClass || 'aspect-[16/11] sm:aspect-[16/12]'
                } ring-1 ring-inset ring-slate-900/10`}
              >
                <img
                  src={product.heroMedia.imageUrl}
                  alt={product.heroMedia.imageAlt || product.name}
                  className={`w-full h-full object-cover ${
                    product.heroMedia.imagePosition || 'object-center'
                  } group-hover:scale-[1.02] transition-transform duration-700 ease-out`}
                />

                {!product.heroMedia.hideOverlay && (
                  <>
                    {/* Subtle directional edge vignette so the floating card integrates cleanly */}
                    <div
                      className="pointer-events-none hidden sm:block absolute inset-0 bg-gradient-to-t from-[#0F172A]/65 via-[#0F172A]/10 to-transparent"
                      aria-hidden="true"
                    />

                    {/* Integrated Floating Info Card (docks beneath image on <640px mobile, floats inset on sm+) */}
                    <div className="hidden sm:flex absolute inset-x-4 bottom-4 rounded-xl bg-white/96 backdrop-blur-md border border-white/80 ring-1 ring-slate-900/[0.06] px-5 py-4 shadow-[0_14px_34px_-8px_rgba(15,23,42,0.22),0_2px_6px_rgba(15,23,42,0.08)] items-center justify-between gap-3">
                      <HeroMediaCardContent
                        title={product.heroMedia.captionTitle || ''}
                        detail={product.heroMedia.captionDetail || ''}
                        badge={product.heroMedia.badge || ''}
                      />
                    </div>
                  </>
                )}
              </div>

              {!product.heroMedia.hideOverlay && (
                /* Mobile Info Card (keeps 100% of photo unobstructed on small phones) */
                <div className="sm:hidden mt-2 rounded-xl bg-white border border-[#E2E8F0] px-4 py-3.5 shadow-[0_2px_8px_rgba(15,23,42,0.05)] flex flex-col gap-2.5">
                  <HeroMediaCardContent
                    title={product.heroMedia.captionTitle || ''}
                    detail={product.heroMedia.captionDetail || ''}
                    badge={product.heroMedia.badge || ''}
                    mobile
                  />
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
