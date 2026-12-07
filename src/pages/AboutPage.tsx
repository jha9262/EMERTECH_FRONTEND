import React from 'react';
import { BrandLogo } from '../components/BrandLogo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SectionHeading } from '../components/SectionHeading';
import { CallToAction } from '../components/CallToAction';
import { SimplifiedEcosystemDiagram } from '../components/IndustrialVisuals';
import { COMPANY_INFO } from '../data/products';
import { MapPin, Mail, Phone } from 'lucide-react';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="space-y-16 pb-16 bg-[#050505] text-[#F5F5F7]">
      {/* Header */}
      <section className="bg-[#020610] border-b border-[#292D36] py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <Breadcrumbs
            dark={true}
            items={[{ label: 'About Us' }]}
            onNavigate={onNavigate}
          />
          <div className="max-w-3xl">
            <span className="text-xs font-mono uppercase tracking-widest text-[#00E5E5] font-bold mb-2 block">
              CORPORATE OVERVIEW
            </span>
            <h1 className="text-3xl sm:text-4xl font-light tracking-tight text-[#F5F5F7]">
              About Emertech Electronics Systems
            </h1>
            <p className="mt-2 text-sm sm:text-base text-[#C2C6D0] leading-relaxed font-light">
              Based in the industrial manufacturing hub of Vadodara, Gujarat, Emertech Electronics Systems is an industrial hardware and software company delivering specialized hardware products and connected operational intelligence.
            </p>
          </div>
        </div>
      </section>

      {/* Corporate Narrative & Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-2xl font-light text-[#F5F5F7] leading-tight">
              Engineering Hardware. Connecting Intelligence.
            </h2>
            <p className="text-sm text-[#C2C6D0] leading-relaxed">
              At Emertech Electronics Systems, we focus on engineering hardware and software that solves real manufacturing friction. Founded with deep domain experience in industrial electronics, edge computing, and process automation, we believe in straightforward technology that works reliably without fragile external dependencies.
            </p>
            <p className="text-sm text-[#C2C6D0] leading-relaxed">
              Our engineering portfolio bridges two major business capabilities: <strong className="text-[#F5F5F7] font-semibold">Industrial Hardware</strong> centered on the DCN &amp; Process Controller platform (featuring rugged ESP32 edge nodes and on-premises Single Board Computer servers), and <strong className="text-[#F5F5F7] font-semibold">Industrial Software Solutions</strong> spanning 9 dedicated platforms including Fluxora (IoT blade heating), Equipoise (blade balancing), Smolder (fire &amp; siren control), Postern (emergency door control), Clime (energy monitoring), Manifest (asset tracking), Foundry (production ERP), Herald (long-range gateway), and Census (video analytics).
            </p>

            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 bg-[#0B101B] rounded-xl border border-[#292D36]">
                <span className="text-xs font-mono font-bold text-[#00E5E5] uppercase block mb-1.5">
                  Offline-First Architecture
                </span>
                <p className="text-sm text-[#C2C6D0] leading-relaxed">
                  Shop-floor systems cannot stop when external networks fluctuate. Our local servers and DCN nodes run 100% independently on your plant network.
                </p>
              </div>

              <div className="p-5 bg-[#0B101B] rounded-xl border border-[#292D36]">
                <span className="text-xs font-mono font-bold text-[#00E5E5] uppercase block mb-1.5">
                  Non-Invasive Integration
                </span>
                <p className="text-sm text-[#C2C6D0] leading-relaxed">
                  We build edge hardware that connects to your existing PID controllers without rewiring or replacing working panels.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Vadodara Operations Card */}
          <div className="lg:col-span-5 bg-[#0B101B] text-[#F5F5F7] rounded-2xl p-8 border border-[#292D36] space-y-6">
            <div className="flex items-center space-x-3">
              <BrandLogo compact />
              <div>
                <h3 className="font-bold text-base text-[#F5F5F7]">Emertech Electronics Systems</h3>
                <span className="text-xs font-mono text-[#969DAA]">Engineering &amp; Manufacturing Center</span>
              </div>
            </div>

            <div className="space-y-3.5 text-xs text-[#C2C6D0]">
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-[#00E5E5] mt-0.5 shrink-0" />
                <span>Vadodara, Gujarat, India — Western India's premier heavy electrical and mechanical equipment hub.</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-[#00E5E5] shrink-0" />
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-[#00E5E5] transition-colors underline-offset-2 hover:underline">
                  {COMPANY_INFO.email}
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-[#00E5E5] shrink-0" />
                <a href={`tel:${COMPANY_INFO.phone.replace(/[\s-]/g, '')}`} className="hover:text-[#00E5E5] transition-colors font-mono">
                  {COMPANY_INFO.phone}
                </a>
              </div>
            </div>

            <div className="pt-4 border-t border-[#292D36] space-y-2 text-xs">
              <span className="text-[#00E5E5] font-mono text-xs uppercase tracking-wide block">
                Engineering Approach
              </span>
              <p className="text-[#969DAA] leading-relaxed text-xs sm:text-sm">
                Every specification is backed by tested shop-floor performance—no vendor lock-in, just reliable hardware and software ready for production.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* System Integration Visual */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <SectionHeading
          kicker="System Synergy"
          title="Hardware &amp; Software Integration Architecture"
          description="How Emertech hardware and software combine to give plant operators complete operational control."
        />
        <SimplifiedEcosystemDiagram />
      </section>

      {/* CTA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <CallToAction
          title="Connect with Our Engineering Desk"
          subtitle="Learn more about our Vadodara manufacturing capabilities, schedule a technical consultation, or discuss custom product development."
          onNavigate={onNavigate}
        />
      </div>
    </div>
  );
}
