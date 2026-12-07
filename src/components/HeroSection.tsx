import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface HeroSectionProps {
  onNavigate: (path: string) => void;
}

const HERO_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const HERO_PILLARS = [
  { title: 'Industrial Connectivity', color: '#00E5E5', glow: 'rgba(0, 229, 229, 0.65)' },
  { title: 'Process Monitoring & Control', color: '#38BDF8', glow: 'rgba(56, 189, 248, 0.65)' },
  { title: 'Localized Industrial Software', color: '#FF6B00', glow: 'rgba(255, 107, 0, 0.75)' },
] as const;

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      className="preserve-white relative w-full min-h-screen min-h-[100dvh] flex items-center bg-[#060D1A] text-[#FFFFFF] overflow-hidden"
      role="region"
      aria-label="Emertech Industrial Capabilities Showcase"
    >
      {/* Full-Bleed 16:9 Industrial Background Photo (High-Contrast Orange Thermal Jackets) */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none">
        <img
          src="/assets/hero-industrial-pipes.jpg"
          alt=""
          role="presentation"
          className="w-full h-full object-cover object-[72%_center] lg:object-center scale-[1.01] contrast-[1.12] saturate-[1.18] brightness-[0.96]"
        />
      </div>

      {/* Smooth Dark-to-Transparent Left-to-Right Gradient (Dark Left for Text, Clear Vibrant Right) */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, rgba(5, 11, 22, 0.94) 0%, rgba(5, 11, 22, 0.84) 30%, rgba(5, 11, 22, 0.52) 52%, rgba(5, 11, 22, 0.18) 72%, rgba(5, 11, 22, 0.03) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Soft Cinematic Vignette & Top Scrim Behind Floating Pill Navbar */}
      <div
        className="absolute inset-0 z-[2] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 68% 52%, transparent 42%, rgba(3, 8, 16, 0.58) 100%), linear-gradient(180deg, rgba(4, 9, 19, 0.55) 0%, transparent 24%, transparent 82%, rgba(4, 9, 19, 0.45) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Subtle Natural Warm Glow on the Orange Thermal Jackets */}
      <div
        className="absolute inset-0 z-[2] pointer-events-none mix-blend-screen"
        style={{
          background:
            'radial-gradient(circle at 78% 54%, rgba(255, 107, 0, 0.14), transparent 50%)',
        }}
        aria-hidden="true"
      />

      {/* Left-Side Typography & Supporting Pillars */}
      <div className="relative z-10 max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 w-full pt-28 pb-16 sm:pt-32 sm:pb-20">
        <div className="max-w-xl xl:max-w-[640px] space-y-6">
          {/* Small Breadcrumb */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.4, ease: HERO_EASE }}
            className="flex items-center space-x-2 text-xs sm:text-[13px] font-mono text-slate-300"
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="text-slate-300 hover:text-[#FF6B00] transition-colors"
            >
              Home
            </a>
            <span className="text-slate-500" aria-hidden="true">
              /
            </span>
            <span className="text-slate-200 font-medium">Industrial Solutions</span>
          </motion.div>

          {/* Large Bold Headline */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              shouldReduceMotion ? { duration: 0 } : { duration: 0.5, delay: 0.05, ease: HERO_EASE }
            }
            className="space-y-4"
          >
            <h1
              className="text-4xl sm:text-5xl lg:text-[54px] xl:text-[58px] font-bold tracking-[-0.025em] text-[#FFFFFF] leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              <span className="block text-[#FFFFFF]">Precision Hardware.</span>
              <span className="block bg-gradient-to-r from-[#FF6B00] via-[#FF7E21] to-[#FF9B42] bg-clip-text text-transparent">
                Intelligent Software.
              </span>
              <span className="block text-[#FFFFFF]">Engineered for Industry.</span>
            </h1>

            {/* Short Description Paragraph (Muted Slate-Gray for Contrast on Dark Left Gradient) */}
            <p className="text-base sm:text-[17px] text-[#B8C4D4] leading-relaxed font-normal max-w-lg">
              We build industrial connectivity and process control systems that turn complex operations into clear, actionable intelligence.
            </p>
          </motion.div>

          {/* Three Small Colored Dots with Labels */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              shouldReduceMotion ? { duration: 0 } : { duration: 0.5, delay: 0.12, ease: HERO_EASE }
            }
            className="pt-6 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-[12.5px]"
          >
            {HERO_PILLARS.map((item) => (
              <div key={item.title} className="flex items-center space-x-2.5">
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{
                    backgroundColor: item.color,
                    boxShadow: `0 0 10px ${item.glow}`,
                  }}
                  aria-hidden="true"
                />
                <span className="font-medium text-[#F8FAFC] tracking-tight">
                  {item.title}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
