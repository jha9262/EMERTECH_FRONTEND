import React from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Database,
  FileCheck2,
  Flame,
  HardDrive,
  Lock,
  Mail,
  Monitor,
  Network,
  Phone,
  RefreshCw,
  Server,
  ShieldCheck,
  SlidersHorizontal,
  Users,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Breadcrumbs } from '../Breadcrumbs';
import { COMPANY_INFO } from '../../data/products';
import {
  CapabilityItem,
  HardwareDetailPageData,
} from '../../data/hardware-pages';
import { formatPhoneForHref } from '../../utils/product-utils';
import { HardwareWorkflowDiagram } from './HardwareWorkflowDiagram';

interface HardwareDetailTemplateProps {
  product: HardwareDetailPageData;
  onNavigate: (path: string) => void;
  customHero?: React.ReactNode;
}

const AERO_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const SECTION_REVEAL = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: AERO_EASE },
  },
};

function CapabilityIcon({ name }: { name: CapabilityItem['icon'] }) {
  const iconClass = 'w-5 h-5';
  switch (name) {
    case 'sliders':
      return <SlidersHorizontal className={iconClass} />;
    case 'lock':
      return <Lock className={iconClass} />;
    case 'shield':
      return <ShieldCheck className={iconClass} />;
    case 'flame':
      return <Flame className={iconClass} />;
    case 'database':
      return <Database className={iconClass} />;
    case 'fileCheck':
      return <FileCheck2 className={iconClass} />;
    case 'server':
      return <Server className={iconClass} />;
    case 'network':
      return <Network className={iconClass} />;
    case 'users':
      return <Users className={iconClass} />;
    case 'monitor':
      return <Monitor className={iconClass} />;
    case 'refresh':
      return <RefreshCw className={iconClass} />;
    case 'hardDrive':
      return <HardDrive className={iconClass} />;
  }
}

function CentralServerHeroCard({
  captionTitle,
  captionDetail,
}: {
  captionTitle: string;
  captionDetail: string;
}) {
  return (
    <div className="rounded-2xl border border-[#CBD5E1] bg-[#0F172A] text-[#FFFFFF] p-6 sm:p-8 shadow-[0_16px_40px_rgba(15,23,42,0.12)] space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#1E293B]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#F97316] text-[#FFFFFF] flex items-center justify-center shrink-0">
            <Server className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#F97316] block">
              Local Server Host
            </span>
            <h2 className="text-base sm:text-lg font-bold text-[#FFFFFF]">
              {captionTitle}
            </h2>
          </div>
        </div>
        <span className="text-[11px] font-mono font-semibold text-[#F8FAFC] bg-[#1E293B] border border-[#334155] rounded-md px-2.5 py-1">
          100% On-Premise
        </span>
      </div>

      <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
        {captionDetail}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="rounded-xl bg-[#1E293B] border border-[#334155] p-3.5 space-y-1">
          <div className="flex items-center gap-2 font-semibold text-[#FFFFFF]">
            <ShieldCheck className="w-4 h-4 text-[#F97316] shrink-0" />
            <span>SSL/TLS &amp; DCN Auth</span>
          </div>
          <p className="text-[11.5px] text-[#CBD5E1] leading-relaxed">
            Certificate-verified node handshakes and role-based user access.
          </p>
        </div>

        <div className="rounded-xl bg-[#1E293B] border border-[#334155] p-3.5 space-y-1">
          <div className="flex items-center gap-2 font-semibold text-[#FFFFFF]">
            <Database className="w-4 h-4 text-[#F97316] shrink-0" />
            <span>On-Premises Database</span>
          </div>
          <p className="text-[11.5px] text-[#CBD5E1] leading-relaxed">
            Stores recipe profiles, batch cycles, and audit logs locally.
          </p>
        </div>

        <div className="rounded-xl bg-[#1E293B] border border-[#334155] p-3.5 space-y-1">
          <div className="flex items-center gap-2 font-semibold text-[#FFFFFF]">
            <Monitor className="w-4 h-4 text-[#F97316] shrink-0" />
            <span>Multi-Device Browser UI</span>
          </div>
          <p className="text-[11.5px] text-[#CBD5E1] leading-relaxed">
            Serves plant desktops, maintenance laptops, and floor tablets.
          </p>
        </div>

        <div className="rounded-xl bg-[#1E293B] border border-[#334155] p-3.5 space-y-1">
          <div className="flex items-center gap-2 font-semibold text-[#FFFFFF]">
            <HardDrive className="w-4 h-4 text-[#F97316] shrink-0" />
            <span>Fanless Heatsink SBC</span>
          </div>
          <p className="text-[11.5px] text-[#CBD5E1] leading-relaxed">
            Rugged industrial metal chassis built for plant-floor uptime.
          </p>
        </div>
      </div>
    </div>
  );
}

export function HardwareDetailTemplate({
  product,
  onNavigate,
  customHero,
}: HardwareDetailTemplateProps) {
  const shouldReduceMotion = useReducedMotion();

  const handleRouteLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    if (href.startsWith('#')) {
      const target = document.getElementById(href.slice(1));
      target?.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
      return;
    }
    onNavigate(href);
  };

  return (
    <div className="bg-white text-[#0F172A]">
      {/* 1. Product Introduction */}
      {customHero ?? (
        <section
          id="introduction"
          className="border-b border-[#E2E8F0] bg-white py-10 sm:py-16"
          aria-labelledby="product-intro-title"
        >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Breadcrumbs
            dark={false}
            items={[
              { label: 'Hardware', path: '/products/' },
              { label: product.name },
            ]}
            onNavigate={onNavigate}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              className="lg:col-span-6 space-y-5"
              initial={shouldReduceMotion ? false : 'hidden'}
              animate="visible"
              variants={SECTION_REVEAL}
            >
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-xs font-mono font-bold uppercase tracking-[0.14em] text-[#EA580C]">
                  {product.categoryLabel}
                </span>
                <span className="text-[#CBD5E1]" aria-hidden="true">
                  /
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-mono font-semibold bg-[#FFF7ED] text-[#EA580C] border border-[#FED7AA]">
                  {product.modelBadge}
                </span>
              </div>

              <h1
                id="product-intro-title"
                className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-[#0F172A] leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                {product.name}
              </h1>

              <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-xl">
                {product.shortDescription}
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
                <a
                  href="/contact/"
                  onClick={(e) => handleRouteLink(e, '/contact/')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#F97316] hover:bg-[#EA580C] text-[#FFFFFF] text-xs sm:text-sm font-semibold uppercase tracking-wider transition-colors duration-200 shadow-sm group"
                >
                  <span className="text-[#FFFFFF]">{product.enquiryCtaLabel}</span>
                  <ArrowRight className="w-4 h-4 text-[#FFFFFF] group-hover:translate-x-1 transition-transform duration-200" />
                </a>

                {product.secondaryCta && (
                  <a
                    href={product.secondaryCta.href}
                    onClick={(e) => handleRouteLink(e, product.secondaryCta!.href)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#F8FAFC] hover:bg-[#EDF3F5] border border-[#CBD5E1] text-[#0F172A] text-xs sm:text-sm font-semibold transition-colors duration-200"
                  >
                    <span>{product.secondaryCta.label}</span>
                  </a>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4 pt-5 border-t border-[#E2E8F0]">
                {product.heroHighlights.map((item) => (
                  <div key={item.label}>
                    <div className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#64748B]">
                      {item.label}
                    </div>
                    <div className="text-sm font-semibold text-[#0F172A] mt-0.5">
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="lg:col-span-6"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 0.55, delay: 0.08, ease: AERO_EASE }
              }
            >
              {product.heroMedia.type === 'image' && product.heroMedia.imageUrl ? (
                <div className="rounded-2xl overflow-hidden border border-[#E2E8F0] bg-[#FFFFFF] shadow-[0_16px_40px_rgba(15,23,42,0.08)]">
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#0F172A]">
                    <img
                      src={product.heroMedia.imageUrl}
                      alt={product.heroMedia.imageAlt || product.name}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <div className="p-4 sm:p-5 bg-[#F8FAFC] border-t border-[#E2E8F0]">
                    <div className="text-sm font-bold text-[#0F172A]">
                      {product.heroMedia.captionTitle}
                    </div>
                    <p className="text-xs sm:text-[13px] text-[#475569] mt-0.5">
                      {product.heroMedia.captionDetail}
                    </p>
                  </div>
                </div>
              ) : (
                <CentralServerHeroCard
                  captionTitle={product.heroMedia.captionTitle}
                  captionDetail={product.heroMedia.captionDetail}
                />
              )}
            </motion.div>
          </div>
        </div>
        </section>
      )}

      {/* 2. Product Overview */}
      <section
        id="overview"
        className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-14 sm:py-16"
        aria-labelledby="overview-heading"
      >
        <motion.div
          className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10"
          initial={shouldReduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={SECTION_REVEAL}
        >
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.14em] text-[#EA580C] block">
              Product Overview
            </span>
            <h2
              id="overview-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]"
            >
              {product.overview.heading}
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed border-l-2 border-[#F97316] pl-4">
              {product.overview.summary}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 sm:p-7 shadow-[0_4px_18px_rgba(15,23,42,0.04)] space-y-4">
              <div className="flex items-center gap-2.5">
                <AlertCircle className="w-5 h-5 text-[#64748B] shrink-0" />
                <h3 className="text-base sm:text-lg font-bold text-[#0F172A]">
                  {product.overview.challengeTitle}
                </h3>
              </div>
              <ul className="space-y-2.5 text-sm text-[#475569]">
                {product.overview.challenges.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#64748B] shrink-0 mt-2" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 sm:p-7 shadow-[0_4px_18px_rgba(15,23,42,0.04)] space-y-4">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#F97316] shrink-0" />
                <h3 className="text-base sm:text-lg font-bold text-[#0F172A]">
                  {product.overview.valueTitle}
                </h3>
              </div>
              <ul className="space-y-2.5 text-sm text-[#334155]">
                {product.overview.values.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-[#F97316] shrink-0 mt-1" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 3. Key Capabilities */}
      <section
        id="capabilities"
        className="bg-white py-14 sm:py-20 border-b border-[#E2E8F0]"
        aria-labelledby="capabilities-heading"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <motion.div
            className="max-w-3xl space-y-2.5"
            initial={shouldReduceMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={SECTION_REVEAL}
          >
            <span className="text-xs font-mono font-bold uppercase tracking-[0.14em] text-[#EA580C] block">
              Key Capabilities
            </span>
            <h2
              id="capabilities-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]"
            >
              {product.capabilitiesHeading}
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              {product.capabilitiesSubtitle}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {product.capabilities.map((cap, idx) => (
              <motion.article
                key={cap.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { duration: 0.45, delay: idx * 0.05, ease: AERO_EASE }
                }
                className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-[0_4px_18px_rgba(15,23,42,0.04)] hover:border-[#F97316]/50 transition-colors duration-200 flex flex-col"
              >
                <div className="w-11 h-11 rounded-xl bg-[#FFF7ED] border border-[#FED7AA] text-[#EA580C] flex items-center justify-center mb-4 shrink-0">
                  <CapabilityIcon name={cap.icon} />
                </div>
                <h3 className="text-lg font-bold text-[#0F172A] tracking-tight leading-snug">
                  {cap.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">
                  {cap.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. How It Works */}
      <section
        id="how-it-works"
        className="bg-[#EDF3F5] border-b border-[#E2E8F0] py-14 sm:py-20"
        aria-labelledby="how-it-works-heading"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <motion.div
            className="max-w-3xl space-y-2.5"
            initial={shouldReduceMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={SECTION_REVEAL}
          >
            <span className="text-xs font-mono font-bold uppercase tracking-[0.14em] text-[#EA580C] block">
              How It Works
            </span>
            <h2
              id="how-it-works-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]"
            >
              {product.howItWorks.heading}
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              {product.howItWorks.subtitle}
            </p>
          </motion.div>

          <HardwareWorkflowDiagram variant={product.howItWorks.diagramVariant} />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {product.howItWorks.steps.map((step, idx) => (
              <motion.div
                key={step.step}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { duration: 0.45, delay: idx * 0.06, ease: AERO_EASE }
                }
                className="rounded-xl bg-white border border-[#E2E8F0] p-5 shadow-[0_4px_16px_rgba(15,23,42,0.04)] space-y-2"
              >
                <span className="inline-block text-[11px] font-mono font-bold text-[#EA580C] bg-[#FFF7ED] border border-[#FED7AA] px-2.5 py-0.5 rounded">
                  Step {step.step}
                </span>
                <h3 className="text-base font-bold text-[#0F172A] leading-snug pt-0.5">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-[13.5px] text-[#475569] leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Technical Specifications */}
      <section
        id="specifications"
        className="bg-white border-b border-[#E2E8F0] py-14 sm:py-20"
        aria-labelledby="specs-heading"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <motion.div
            className="max-w-3xl space-y-2.5"
            initial={shouldReduceMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={SECTION_REVEAL}
          >
            <span className="text-xs font-mono font-bold uppercase tracking-[0.14em] text-[#EA580C] block">
              Technical Specifications
            </span>
            <h2
              id="specs-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]"
            >
              {product.specifications.heading}
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              {product.specifications.subtitle}
            </p>
          </motion.div>

          <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 flex items-start gap-3 text-xs sm:text-[13px] text-[#475569]">
            <CheckCircle2 className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" />
            <span>{product.specifications.notice}</span>
          </div>

          <div className="space-y-6">
            {product.specifications.groups.map((group) => (
              <div
                key={group.groupTitle}
                className="rounded-2xl border border-[#E2E8F0] bg-white overflow-hidden shadow-[0_4px_18px_rgba(15,23,42,0.035)]"
              >
                <div className="bg-[#F8FAFC] px-6 py-4 border-b border-[#E2E8F0] flex items-center justify-between gap-2">
                  <h3 className="text-sm sm:text-base font-bold text-[#0F172A]">
                    {group.groupTitle}
                  </h3>
                  <span className="text-[11px] font-mono font-semibold text-[#64748B]">
                    {group.items.length} Specifications
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <tbody>
                      {group.items.map((row) => (
                        <tr
                          key={row.parameter}
                          className="border-b border-[#E2E8F0] last:border-b-0 hover:bg-[#F8FAFC]/70 transition-colors"
                        >
                          <th
                            scope="row"
                            className="w-full sm:w-5/12 block sm:table-cell px-6 pt-3.5 pb-1 sm:py-4 text-xs sm:text-sm font-semibold text-[#334155] align-top"
                          >
                            {row.parameter}
                          </th>
                          <td className="w-full sm:w-7/12 block sm:table-cell px-6 pb-3.5 pt-0.5 sm:py-4 align-top">
                            <div className="text-xs sm:text-sm font-mono font-semibold text-[#0F172A]">
                              {row.value}
                            </div>
                            {row.notes && (
                              <div className="text-xs text-[#64748B] mt-1 leading-relaxed">
                                {row.notes}
                              </div>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Applications */}
      <section
        id="applications"
        className="bg-[#F8FAFC] py-14 sm:py-20"
        aria-labelledby="applications-heading"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <motion.div
            className="max-w-3xl space-y-2.5"
            initial={shouldReduceMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={SECTION_REVEAL}
          >
            <span className="text-xs font-mono font-bold uppercase tracking-[0.14em] text-[#EA580C] block">
              Applications
            </span>
            <h2
              id="applications-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]"
            >
              {product.applications.heading}
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              {product.applications.subtitle}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {product.applications.items.map((app) => (
              <div
                key={app.title}
                className="rounded-2xl bg-white border border-[#E2E8F0] p-6 sm:p-7 shadow-[0_4px_18px_rgba(15,23,42,0.04)] space-y-2.5"
              >
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#EA580C] block">
                  {app.sector}
                </span>
                <h3 className="text-lg font-bold text-[#0F172A] tracking-tight">
                  {app.title}
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {app.description}
                </p>
              </div>
            ))}
          </div>

          {/* Integrated Enquiry Callout */}
          <div className="rounded-2xl bg-[#0F172A] text-[#FFFFFF] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 shadow-md">
            <div className="space-y-2 max-w-2xl">
              <h3 className="text-lg sm:text-xl font-bold text-[#FFFFFF]">
                {product.applications.enquiryHeading}
              </h3>
              <p className="text-sm text-[#CBD5E1] leading-relaxed">
                {product.applications.enquiryDescription}
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-xs text-[#CBD5E1]">
                <a
                  href={formatPhoneForHref(COMPANY_INFO.phone)}
                  className="inline-flex items-center gap-1.5 hover:text-[#F97316] transition-colors font-mono"
                >
                  <Phone className="w-3.5 h-3.5 text-[#F97316]" />
                  <span>{COMPANY_INFO.phone}</span>
                </a>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-[#F97316] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#F97316]" />
                  <span>{COMPANY_INFO.email}</span>
                </a>
              </div>
            </div>

            <a
              href="/contact/"
              onClick={(e) => handleRouteLink(e, '/contact/')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#F97316] hover:bg-[#EA580C] text-[#FFFFFF] text-xs sm:text-sm font-semibold uppercase tracking-wider transition-colors duration-200 shrink-0 group"
            >
              <span className="text-[#FFFFFF]">
                {product.applications.enquiryButtonLabel}
              </span>
              <ArrowRight className="w-4 h-4 text-[#FFFFFF] group-hover:translate-x-1 transition-transform duration-200" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
