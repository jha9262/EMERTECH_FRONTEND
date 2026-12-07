import React from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Mail,
  Phone,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { COMPANY_INFO } from '../../data/products';
import { HardwareDetailPageData } from '../../data/hardware-pages';
import { formatPhoneForHref } from '../../utils/product-utils';
import { HardwareCapabilityIcon } from './HardwareCapabilityIcon';
import { HardwareProductHero } from './HardwareProductHero';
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
      {/* 1. Unified Product Hero */}
      {customHero ?? (
        <HardwareProductHero product={product} onNavigate={onNavigate} />
      )}

      {/* 2. Product Overview */}
      <section
        id="overview"
        className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-14 sm:py-18"
        aria-labelledby="overview-heading"
      >
        <motion.div
          className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10"
          initial={shouldReduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={SECTION_REVEAL}
        >
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-[#B84315] block">
              PRODUCT OVERVIEW
            </span>
            <h2
              id="overview-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]"
            >
              {product.overview.heading}
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed border-l-2 border-[#D9531E] pl-4">
              {product.overview.summary}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 sm:p-7 shadow-[0_6px_22px_rgba(15,23,42,0.04)] space-y-4">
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

            <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 sm:p-7 shadow-[0_6px_22px_rgba(15,23,42,0.04)] space-y-4">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#D9531E] shrink-0" />
                <h3 className="text-base sm:text-lg font-bold text-[#0F172A]">
                  {product.overview.valueTitle}
                </h3>
              </div>
              <ul className="space-y-2.5 text-sm text-[#334155]">
                {product.overview.values.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-[#D9531E] shrink-0 mt-1" />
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
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <motion.div
            className="max-w-3xl space-y-2.5"
            initial={shouldReduceMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={SECTION_REVEAL}
          >
            <span className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-[#B84315] block">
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
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : { y: -4, transition: { duration: 0.18, ease: AERO_EASE } }
                }
                className="group rounded-xl border border-[#E2E8F0] bg-white p-6 shadow-[0_2px_8px_rgba(15,23,42,0.03)] hover:border-[#CBD5E1] hover:shadow-[0_12px_28px_-8px_rgba(15,23,42,0.09)] transition-all duration-200 flex flex-col"
              >
                <div className="w-10 h-10 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-[#334155] group-hover:bg-[#FDF4F0] group-hover:text-[#D9531E] group-hover:border-[#F5CFC0] flex items-center justify-center mb-4 shrink-0 transition-colors duration-200">
                  <HardwareCapabilityIcon name={cap.icon} className="w-5 h-5" />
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
        className="bg-[#F4F6F9] border-b border-[#E2E8F0] py-12 sm:py-16"
        aria-labelledby="how-it-works-heading"
      >
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <motion.div
            className="max-w-3xl space-y-2"
            initial={shouldReduceMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={SECTION_REVEAL}
          >
            <span className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-[#B84315] block">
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

          <HardwareWorkflowDiagram
            variant={product.howItWorks.diagramVariant}
            steps={product.howItWorks.steps}
          />
        </div>
      </section>

      {/* 5. Technical Specifications */}
      <section
        id="specifications"
        className="bg-white border-b border-[#E2E8F0] py-14 sm:py-20"
        aria-labelledby="specs-heading"
      >
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <motion.div
            className="max-w-3xl space-y-2.5"
            initial={shouldReduceMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={SECTION_REVEAL}
          >
            <span className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-[#B84315] block">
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
            <CheckCircle2 className="w-4 h-4 text-[#D9531E] shrink-0 mt-0.5" />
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
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <motion.div
            className="max-w-3xl space-y-2.5"
            initial={shouldReduceMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={SECTION_REVEAL}
          >
            <span className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-[#B84315] block">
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
                <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#B84315] block">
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
          <div className="preserve-white rounded-2xl bg-[#0A1628] text-[#FFFFFF] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 shadow-md">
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
                  className="inline-flex items-center gap-1.5 hover:text-[#D9531E] transition-colors font-mono"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D9531E]" />
                  <span>{COMPANY_INFO.phone}</span>
                </a>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-[#D9531E] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#D9531E]" />
                  <span>{COMPANY_INFO.email}</span>
                </a>
              </div>
            </div>

            <a
              href="/contact/"
              onClick={(e) => handleRouteLink(e, '/contact/')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#D9531E] hover:bg-[#BF4414] text-[#FFFFFF] text-xs sm:text-sm font-semibold tracking-wide transition-colors duration-200 shrink-0 group shadow-[0_8px_18px_-6px_rgba(217,83,30,0.35)]"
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
