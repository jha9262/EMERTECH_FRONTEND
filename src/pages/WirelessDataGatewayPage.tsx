import React from 'react';
import {
  ArrowRight,
  Cable,
  HardDrive,
  Network,
  RefreshCw,
  ShieldCheck,
  Wifi,
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SectionHeading } from '../components/SectionHeading';
import { WIRELESS_DATA_GATEWAY } from '../data/products';

interface WirelessDataGatewayPageProps {
  onNavigate: (path: string) => void;
}

const FEATURE_ICONS = [
  Wifi,
  Cable,
  HardDrive,
  ShieldCheck,
  Network,
  RefreshCw,
] as const;

export function WirelessDataGatewayPage({ onNavigate }: WirelessDataGatewayPageProps) {
  const product = WIRELESS_DATA_GATEWAY;

  return (
    <div className="bg-white text-[#0F172A]">
      {/* 1. Product Hero */}
      <section className="border-b border-slate-200 bg-white py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Breadcrumbs
            dark={false}
            items={[
              { label: 'Hardware', path: '/products/' },
              { label: product.name },
            ]}
            onNavigate={onNavigate}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#EA580C]">
                  {product.category}
                </span>
                <span className="text-slate-300" aria-hidden="true">
                  /
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-mono font-semibold bg-[#FFF7ED] text-[#EA580C] border border-[#FED7AA]">
                  {product.model}
                </span>
              </div>

              <h1
                className="text-3xl sm:text-4xl lg:text-[46px] font-semibold tracking-tight text-[#0F172A] leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                {product.name}
              </h1>

              <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-xl">
                {product.shortDescription}
              </p>

              <div className="pt-2">
                <a
                  href="/contact/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact/');
                  }}
                  className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-[#F97316] hover:bg-[#EA580C] text-[#FFFFFF] text-xs font-semibold uppercase tracking-wider transition-colors shadow-sm"
                >
                  <span>Request a Quote</span>
                  <ArrowRight className="w-4 h-4 ml-2" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-[#0B1220] shadow-[0_16px_40px_rgba(15,23,42,0.10)] aspect-[4/3] sm:aspect-[16/10]">
                <img
                  src={product.imageUrl}
                  alt={product.imageAlt || `${product.name} – ${product.model}`}
                  className="w-full h-full object-cover object-[88%_center]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Product Overview */}
      <section className="border-b border-slate-200 bg-[#F8FAFC] py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="[&_div.mb-10]:mb-6">
            <SectionHeading
              kicker="Product Overview"
              title="Industrial Data Collection & Communication"
            />
          </div>
          <p className="max-w-3xl text-base sm:text-lg text-[#475569] leading-relaxed border-l-2 border-[#F97316] pl-5">
            {product.longDescription}
          </p>
        </div>
      </section>

      {/* 3. Key Features */}
      <section className="bg-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Key Features"
            title="Built for Field Connectivity"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {product.features.map((feature, idx) => {
              const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length];
              return (
                <article
                  key={feature.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-[0_2px_12px_rgba(15,23,42,0.04)] hover:border-[#F97316]/40 hover:shadow-[0_10px_24px_rgba(15,23,42,0.08)] transition-all flex flex-col"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#FFF7ED] border border-[#FED7AA] text-[#EA580C] flex items-center justify-center mb-5 shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#0F172A] tracking-tight">
                    {feature.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">
                    {feature.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
