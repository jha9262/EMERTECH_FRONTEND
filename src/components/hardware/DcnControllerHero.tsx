import React from 'react';
import {
  ArrowDown,
  ArrowRight,
  FileSpreadsheet,
  Lock,
  ShieldAlert,
  SlidersHorizontal,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Breadcrumbs } from '../Breadcrumbs';

interface DcnControllerHeroProps {
  onNavigate: (path: string) => void;
}

const HERO_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const HERO_CAPABILITIES = [
  {
    title: 'PID Integration',
    subtitle: 'Autonics & Modbus RTU',
    icon: SlidersHorizontal,
  },
  {
    title: 'Process Management',
    subtitle: 'SOP keypad enforcement',
    icon: Lock,
  },
  {
    title: 'Thermal Protection',
    subtitle: 'Overheat protection',
    icon: ShieldAlert,
  },
  {
    title: 'Digital Records',
    subtitle: 'Automated PDF & Excel reporting',
    icon: FileSpreadsheet,
  },
] as const;

export function DcnControllerHero({ onNavigate }: DcnControllerHeroProps) {
  const shouldReduceMotion = useReducedMotion();

  const handleExploreCapabilities = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById('capabilities');
    target?.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
  };

  return (
    <section
      id="introduction"
      className="border-b border-[#E2E8F0] bg-white py-8 sm:py-12 lg:py-14"
      aria-labelledby="product-intro-title"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        <Breadcrumbs
          dark={false}
          items={[
            { label: 'Hardware', path: '/products/' },
            { label: 'DCN & Process Controller' },
          ]}
          onNavigate={onNavigate}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Structured Intro, CTAs & Capability Grid */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3.5">
              {/* Separated Category & Hardware Badge */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={
                  shouldReduceMotion ? { duration: 0 } : { duration: 0.4, ease: HERO_EASE }
                }
                className="flex flex-wrap items-center gap-2.5"
              >
                <span className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#EA580C]">
                  INDUSTRIAL PROCESS CONTROLLERS
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-mono font-semibold bg-[#F8FAFC] text-[#475569] border border-[#E2E8F0]">
                  HC-4Z-230V-SOP
                </span>
              </motion.div>

              {/* Product Title & Headline */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { duration: 0.45, delay: 0.05, ease: HERO_EASE }
                }
                className="space-y-1.5"
              >
                <h1
                  id="product-intro-title"
                  className="text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight text-[#0F172A] leading-tight"
                  style={{ textWrap: 'balance' }}
                >
                  DCN &amp; Process Controller
                </h1>
                <p className="text-base sm:text-lg lg:text-[19px] font-semibold tracking-tight text-[#EA580C]">
                  Intelligent Control. Reliable Operations.
                </p>
              </motion.div>

              {/* Description */}
              <motion.p
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { duration: 0.45, delay: 0.1, ease: HERO_EASE }
                }
                className="text-sm sm:text-[15.5px] text-[#475569] leading-relaxed max-w-xl"
              >
                Bring existing industrial temperature controllers into a unified system for process monitoring, recipe management and equipment protection.
              </motion.p>

              {/* Primary & Secondary CTAs */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { duration: 0.45, delay: 0.15, ease: HERO_EASE }
                }
                className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1"
              >
                <a
                  href="/contact/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact/');
                  }}
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-2.5 rounded-lg bg-[#F97316] hover:bg-[#EA580C] text-[#FFFFFF] text-xs font-semibold uppercase tracking-wider transition-colors duration-200 shadow-sm group"
                >
                  <span className="text-[#FFFFFF]">REQUEST TECHNICAL ENQUIRY</span>
                  <ArrowRight className="w-4 h-4 text-[#FFFFFF] group-hover:translate-x-1 transition-transform duration-200" />
                </a>

                <a
                  href="#capabilities"
                  onClick={handleExploreCapabilities}
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-2.5 rounded-lg bg-[#F8FAFC] hover:bg-[#EDF3F5] border border-[#CBD5E1] hover:border-[#F97316] text-[#0F172A] text-xs font-semibold uppercase tracking-wider transition-colors duration-200 group"
                >
                  <span>EXPLORE CAPABILITIES</span>
                  <ArrowDown className="w-4 h-4 text-[#EA580C] group-hover:translate-y-0.5 transition-transform duration-200" />
                </a>
              </motion.div>
            </div>

            {/* Technical Highlights: 4 Compact Capability Blocks */}
            <div className="pt-4 border-t border-[#E2E8F0] space-y-3">
              <p className="text-[11px] font-mono font-bold uppercase tracking-[0.12em] text-[#64748B]">
                KEY PRODUCT CAPABILITIES
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {HERO_CAPABILITIES.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.title}
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { duration: 0.4, delay: 0.18 + idx * 0.06, ease: HERO_EASE }
                      }
                      whileHover={
                        shouldReduceMotion
                          ? undefined
                          : { y: -3, transition: { duration: 0.18, ease: HERO_EASE } }
                      }
                      className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] hover:bg-white hover:border-[#F97316] p-3.5 shadow-[0_2px_8px_rgba(15,23,42,0.03)] hover:shadow-[0_10px_22px_rgba(15,23,42,0.07)] transition-[border-color,box-shadow,background-color] duration-200 flex items-start gap-3"
                    >
                      <div className="w-9 h-9 rounded-lg bg-[#FFF7ED] border border-[#FED7AA] text-[#EA580C] flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[13px] font-bold text-[#0F172A] leading-snug">
                          {item.title}
                        </div>
                        <p className="text-xs text-[#475569] mt-0.5 leading-snug">
                          {item.subtitle}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Industrial Application Visual with Refined Caption */}
          <motion.div
            className="lg:col-span-6"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.5, delay: 0.12, ease: HERO_EASE }
            }
          >
            <div className="rounded-2xl overflow-hidden border border-[#E2E8F0] bg-white shadow-[0_14px_34px_rgba(15,23,42,0.08)] hover:border-[#F97316]/60 transition-colors duration-200">
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#0F172A]">
                <img
                  src="/assets/hero-industrial-heating.png"
                  alt="DCN & Process Controller installed on industrial composite blade heating blankets"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="p-4 sm:p-5 bg-[#F8FAFC] border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <div className="text-sm font-bold text-[#0F172A]">
                    Shop-Floor Thermal Control Retrofit
                  </div>
                  <p className="text-xs text-[#475569] mt-0.5 leading-relaxed">
                    Direct RS485 interface for multi-zone mould heating panels and active blanket protection.
                  </p>
                </div>
                <span className="inline-flex items-center self-start sm:self-center text-[11px] font-mono font-semibold text-[#EA580C] bg-[#FFF7ED] border border-[#FED7AA] rounded px-2.5 py-1 shrink-0">
                  Zero Rewiring
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
