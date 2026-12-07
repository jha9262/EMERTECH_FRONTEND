import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Database,
  FileSpreadsheet,
  Flame,
  HardDrive,
  Laptop,
  Lock,
  Monitor,
  Network,
  Radio,
  Router,
  Server,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  Tablet,
  Wifi,
} from 'lucide-react';
import { HardwareDiagramVariant, WorkflowStepItem } from '../../data/hardware-pages';

interface HardwareWorkflowDiagramProps {
  variant: HardwareDiagramVariant;
  steps?: WorkflowStepItem[];
}

interface PipelineStage {
  stageLabel: string;
  title: string;
  description: string;
  footerLabel: string;
  footerIcon?: 'lock' | 'sliders' | 'shield' | 'radio';
  highlighted?: boolean;
  highlightBadge?: string;
  icon: React.ReactNode;
}

const PROCESS_CONTROLLER_STAGES: PipelineStage[] = [
  {
    stageLabel: 'Field Stage',
    title: 'Existing PID Panels & Heating Blankets',
    description:
      'Autonics TK4S/TX4S/TCN4 controllers and multi-zone heating blankets along mould tooling.',
    footerLabel: 'RS485 A/B Tap-In',
    icon: <Flame className="w-[17px] h-[17px]" />,
  },
  {
    stageLabel: 'Acquisition',
    title: 'Modbus RTU Daisy-Chain Loop',
    description:
      'Polls zone temperature, setpoint, and amperage across up to 32 nodes per loop while locking floor keypads.',
    footerLabel: 'SOP Keypad Lockout',
    footerIcon: 'lock',
    icon: <Cpu className="w-[17px] h-[17px]" />,
  },
  {
    stageLabel: 'Active Guard',
    title: '4-Zone Relay & Overheat Protection',
    description:
      'Integrated current sensing guards each 230V / 10A zone and cuts off heating locally in < 50 ms on fault.',
    footerLabel: 'Encrypted LAN Telemetry',
    highlighted: true,
    highlightBadge: '< 50 ms Cutoff',
    icon: <ShieldAlert className="w-[17px] h-[17px]" />,
  },
  {
    stageLabel: 'Output Stage',
    title: 'Live Console & Batch QA Certificates',
    description:
      'Displays live ramp-soak curves, logs power-blip recovery, and exports signed PDF/Excel cure reports.',
    footerLabel: '48h Edge Buffer Fallback',
    footerIcon: 'sliders',
    icon: <FileSpreadsheet className="w-[17px] h-[17px]" />,
  },
];

const WIRELESS_GATEWAY_STAGES: PipelineStage[] = [
  {
    stageLabel: 'Field Devices',
    title: 'Meters, PLCs & Industrial Sensors',
    description:
      'Energy meters, switches, and controllers connected via up to 4 RS-485 ports, RS-232, and 16 DI/DO.',
    footerLabel: 'Modbus / PROFIBUS',
    icon: <Cpu className="w-[17px] h-[17px]" />,
  },
  {
    stageLabel: 'Edge Buffer',
    title: '64 GB Local Store-and-Forward',
    description:
      'Industrial-grade local storage caches readings during outages and signs payloads with TLS & AES-256.',
    footerLabel: 'Secure Boot Verified',
    footerIcon: 'shield',
    highlighted: true,
    highlightBadge: '64 GB Buffer',
    icon: <HardDrive className="w-[17px] h-[17px]" />,
  },
  {
    stageLabel: 'Wireless Uplink',
    title: 'Wi-Fi, GPRS, Ethernet & BLE 5.0',
    description:
      'Multi-path backhaul automatically streams telemetry via MQTT(S), HTTP(S), or UDP with seamless failover.',
    footerLabel: 'Encrypted Tunnel',
    icon: <Wifi className="w-[17px] h-[17px]" />,
  },
  {
    stageLabel: 'Platform Tier',
    title: 'Central Server, SCADA & FOTA',
    description:
      'Ingests live telemetry, replays outage backlogs automatically, and supports remote OTA firmware updates.',
    footerLabel: 'Zero Telemetry Loss',
    footerIcon: 'radio',
    icon: <Server className="w-[17px] h-[17px]" />,
  },
];

function FooterBadgeIcon({ kind }: { kind?: PipelineStage['footerIcon'] }) {
  switch (kind) {
    case 'lock':
      return <Lock className="w-3.5 h-3.5 text-[#D9531E] shrink-0" />;
    case 'sliders':
      return <SlidersHorizontal className="w-3.5 h-3.5 text-[#D9531E] shrink-0" />;
    case 'shield':
      return <ShieldCheck className="w-3.5 h-3.5 text-[#D9531E] shrink-0" />;
    case 'radio':
      return <Radio className="w-3.5 h-3.5 text-[#D9531E] shrink-0" />;
    default:
      return null;
  }
}

/**
 * Compact, synchronized operational sequence bar showing Step 01..04 without
 * duplicating multi-line stage descriptions.
 */
function CompactExecutionSequence({
  steps,
  activeIndex,
  onHoverStep,
  highlightedIndex,
}: {
  steps: WorkflowStepItem[];
  activeIndex: number | null;
  onHoverStep: (index: number | null) => void;
  highlightedIndex?: number;
}) {
  if (steps.length === 0) return null;

  return (
    <div className="pt-6 border-t border-[#E2E8F0]">
      <div className="flex items-center justify-between gap-2 mb-4">
        <span className="text-[10.5px] font-mono font-semibold uppercase tracking-[0.15em] text-[#64748B]">
          Execution Sequence
        </span>
        <span className="hidden sm:inline text-[11px] font-mono text-[#64748B]">
          Hover any step to inspect stage
        </span>
      </div>

      <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-6">
        {steps.map((step, idx) => {
          const isHighlighted =
            activeIndex === idx || (activeIndex === null && highlightedIndex === idx);
          const isLast = idx === steps.length - 1;

          return (
            <div
              key={step.step}
              onMouseEnter={() => onHoverStep(idx)}
              onMouseLeave={() => onHoverStep(null)}
              className={`relative rounded-xl border px-4 py-3 transition-all duration-200 cursor-default ${
                isHighlighted
                  ? 'bg-white border-[#D9531E]/45 shadow-[0_6px_18px_-6px_rgba(217,83,30,0.16)]'
                  : 'bg-[#F8FAFC] border-[#E2E8F0] hover:bg-white hover:border-[#CBD5E1]'
              }`}
            >
              {/* Desktop horizontal connector segment between step cards */}
              {!isLast && (
                <div
                  className="hidden lg:flex items-center absolute -right-6 top-1/2 -translate-y-1/2 w-6 justify-center pointer-events-none"
                  aria-hidden="true"
                >
                  <span className="h-px w-full bg-[#CBD5E1]" />
                </div>
              )}

              <div className="flex items-center justify-between gap-2 mb-1">
                <span
                  className={`inline-flex items-center gap-1.5 text-[10.5px] font-mono font-semibold uppercase tracking-wider ${
                    isHighlighted ? 'text-[#B84315]' : 'text-[#64748B]'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isHighlighted ? 'bg-[#D9531E]' : 'bg-[#94A3B8]'
                    }`}
                  />
                  Step {step.step}
                </span>
              </div>

              <div className="text-[13px] font-semibold text-[#0F172A] leading-snug">
                {step.title}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Connected left-to-right 4-stage industrial control flow with elevated active safety stage.
 */
function StagePipelineDiagram({
  eyebrow,
  title,
  badge,
  stages,
  steps,
}: {
  eyebrow: string;
  title: string;
  badge: string;
  stages: PipelineStage[];
  steps: WorkflowStepItem[];
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const defaultHighlightedIdx = stages.findIndex((s) => s.highlighted);

  return (
    <div className="rounded-2xl bg-white border border-[#E2E8F0] p-5 sm:p-7 lg:p-8 shadow-[0_12px_36px_-14px_rgba(15,23,42,0.08),0_2px_8px_rgba(15,23,42,0.03)] space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-[#E2E8F0]">
        <div>
          <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.15em] text-[#B84315] block">
            {eyebrow}
          </span>
          <h3 className="text-base sm:text-lg font-bold tracking-[-0.015em] text-[#0F172A] mt-0.5">
            {title}
          </h3>
        </div>

        <span className="inline-flex items-center gap-1.5 self-start sm:self-center text-[11px] font-mono font-semibold text-[#334155] bg-[#F8FAFC] px-3 py-1 rounded-full border border-[#E2E8F0] shrink-0">
          <CheckCircle2 className="w-3.5 h-3.5 text-[#D9531E]" aria-hidden="true" />
          <span>{badge}</span>
        </span>
      </div>

      {/* Connected 4-Stage Left -> Right Flow */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-3 lg:gap-6 items-stretch overflow-visible">
        {stages.map((stage, idx) => {
          const isLast = idx === stages.length - 1;
          const isActiveGuard = Boolean(stage.highlighted);
          const isHovered = activeIndex === idx;
          const isAccentConnector =
            isActiveGuard || stages[idx + 1]?.highlighted || isHovered;

          return (
            <React.Fragment key={stage.stageLabel}>
              <div
                onMouseEnter={() => setActiveIndex(idx)}
                onMouseLeave={() => setActiveIndex(null)}
                className={`relative rounded-xl p-4 sm:p-5 flex flex-col justify-between transition-all duration-200 ${
                  isActiveGuard
                    ? 'bg-white border border-[#D9531E]/50 ring-1 ring-[#D9531E]/12 shadow-[0_14px_34px_-10px_rgba(15,23,42,0.12),0_4px_12px_-4px_rgba(217,83,30,0.12)] lg:-translate-y-0.5'
                    : isHovered
                      ? 'bg-white border border-[#CBD5E1] shadow-[0_10px_24px_-8px_rgba(15,23,42,0.09)]'
                      : 'bg-[#FAFBFC] border border-[#E2E8F0] hover:bg-white hover:border-[#CBD5E1] hover:shadow-[0_8px_20px_-8px_rgba(15,23,42,0.08)]'
                }`}
              >
                {/* Machined safety rail along top edge for Active Guard / Highlighted stage */}
                {isActiveGuard && (
                  <span
                    className="pointer-events-none absolute inset-x-0 top-0 h-[3px] rounded-t-xl bg-[#D9531E]"
                    aria-hidden="true"
                  />
                )}

                <div>
                  <div className="flex items-center justify-between gap-2 mb-3.5">
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                        isActiveGuard
                          ? 'bg-[#D9531E] text-[#FFFFFF] shadow-[0_4px_10px_-2px_rgba(217,83,30,0.35)]'
                          : idx === stages.length - 1
                            ? 'bg-[#0F172A] text-[#FFFFFF]'
                            : 'bg-white border border-[#E2E8F0] text-[#D9531E] shadow-[0_1px_2px_rgba(15,23,42,0.04)]'
                      }`}
                    >
                      {stage.icon}
                    </div>

                    <div className="text-right">
                      <span
                        className={`text-[10px] font-mono font-bold uppercase tracking-[0.12em] block ${
                          isActiveGuard ? 'text-[#B84315]' : 'text-[#64748B]'
                        }`}
                      >
                        {stage.stageLabel}
                      </span>
                      {stage.highlightBadge && (
                        <span className="mt-0.5 inline-flex items-center gap-1 text-[10px] font-mono font-semibold text-[#B84315] bg-[#FDF4F0] border border-[#F5CFC0] px-1.5 py-0.5 rounded">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#D9531E]" />
                          {stage.highlightBadge}
                        </span>
                      )}
                    </div>
                  </div>

                  <h4 className="text-[14px] font-bold tracking-[-0.01em] text-[#0F172A] leading-snug">
                    {stage.title}
                  </h4>

                  <p className="mt-1.5 text-[12.5px] text-[#475569] leading-relaxed">
                    {stage.description}
                  </p>
                </div>

                {/* Handoff / Protocol Footer */}
                <div
                  className={`mt-4 pt-2.5 border-t flex items-center justify-between gap-2 text-[11px] font-mono font-semibold ${
                    isActiveGuard
                      ? 'border-[#F5CFC0] text-[#B84315]'
                      : 'border-[#E2E8F0] text-[#334155]'
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5 truncate">
                    <FooterBadgeIcon kind={stage.footerIcon} />
                    <span>{stage.footerLabel}</span>
                  </span>
                  {!isLast && (
                    <ArrowRight
                      className={`w-3.5 h-3.5 shrink-0 ${
                        isActiveGuard ? 'text-[#D9531E]' : 'text-[#94A3B8]'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                </div>

                {/* Desktop Left -> Right Flow Connector Node */}
                {!isLast && (
                  <div
                    className="hidden lg:flex items-center justify-center absolute -right-6 top-1/2 -translate-y-1/2 w-6 z-10 pointer-events-none"
                    aria-hidden="true"
                  >
                    <span
                      className={`absolute inset-x-0 h-[1.5px] ${
                        isAccentConnector ? 'bg-[#D9531E]/45' : 'bg-[#CBD5E1]'
                      }`}
                    />
                    <span
                      className={`relative w-5 h-5 rounded-full bg-white border flex items-center justify-center shadow-[0_2px_6px_rgba(15,23,42,0.08)] ${
                        isAccentConnector ? 'border-[#D9531E]/55' : 'border-[#CBD5E1]'
                      }`}
                    >
                      <ArrowRight
                        className={`w-3 h-3 ${
                          isAccentConnector ? 'text-[#D9531E]' : 'text-[#64748B]'
                        }`}
                      />
                    </span>
                  </div>
                )}
              </div>

              {/* Mobile / Tablet Vertical Flow Connector */}
              {!isLast && (
                <div
                  className="lg:hidden flex items-center justify-center py-0.5 pointer-events-none"
                  aria-hidden="true"
                >
                  <span className="w-6 h-6 rounded-full bg-white border border-[#CBD5E1] flex items-center justify-center shadow-xs">
                    <ArrowDown className="w-3.5 h-3.5 text-[#D9531E]" />
                  </span>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Integrated Compact 4-Step Execution Sequence */}
      <CompactExecutionSequence
        steps={steps}
        activeIndex={activeIndex}
        onHoverStep={setActiveIndex}
        highlightedIndex={defaultHighlightedIdx >= 0 ? defaultHighlightedIdx : undefined}
      />
    </div>
  );
}

export function HardwareWorkflowDiagram({
  variant,
  steps = [],
}: HardwareWorkflowDiagramProps) {
  const [serverStepIndex, setServerStepIndex] = useState<number | null>(null);

  if (variant === 'process-controller') {
    return (
      <StagePipelineDiagram
        eyebrow="Control Loop Diagram"
        title="PID Panel Retrofit, Safety Cutoff & Batch Control Flow"
        badge="Zero Panel Rewiring"
        stages={PROCESS_CONTROLLER_STAGES}
        steps={steps}
      />
    );
  }

  if (variant === 'wireless-gateway') {
    return (
      <StagePipelineDiagram
        eyebrow="Telemetry Bridge Architecture"
        title="RS-485 Field Acquisition, Encrypted Tunnel & 64 GB Store-and-Forward"
        badge="Zero Rewiring · Auto Failover"
        stages={WIRELESS_GATEWAY_STAGES}
        steps={steps}
      />
    );
  }

  return (
    <div className="rounded-2xl bg-white border border-[#E2E8F0] p-5 sm:p-7 lg:p-8 shadow-[0_12px_36px_-14px_rgba(15,23,42,0.08),0_2px_8px_rgba(15,23,42,0.03)] space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-[#E2E8F0]">
        <div>
          <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.15em] text-[#B84315] block">
            Plant LAN System Architecture
          </span>
          <h3 className="text-base sm:text-lg font-bold tracking-[-0.015em] text-[#0F172A] mt-0.5">
            On-Premises Data Flow, SSL/TLS Security &amp; Client Access
          </h3>
        </div>
        <span className="inline-flex items-center gap-1.5 self-start sm:self-center text-[11px] font-mono font-semibold text-[#0F172A] bg-[#F8FAFC] px-3 py-1 rounded-full border border-[#E2E8F0]">
          <CheckCircle2 className="w-3.5 h-3.5 text-[#D9531E]" aria-hidden="true" />
          <span>Air-Gapped · Zero Internet Required</span>
        </span>
      </div>

      {/* Connected Horizontal 3-Tier Architecture Diagram */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-stretch overflow-visible">
        {/* Tier 1: Edge & Network Layer */}
        <div className="relative lg:col-span-4 rounded-xl bg-[#FAFBFC] border border-[#E2E8F0] p-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#B84315]">
              Tier 01 · Shop-Floor Edge
            </span>
            <Wifi className="w-4 h-4 text-[#D9531E]" />
          </div>

          <div className="space-y-2.5">
            <div className="bg-white rounded-lg border border-[#E2E8F0] p-3 flex items-start gap-3">
              <Radio className="w-4 h-4 text-[#D9531E] shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-bold text-[#0F172A]">DCN Field Nodes</div>
                <p className="text-[11px] text-[#475569] mt-0.5">
                  PIDs, energy meters, crane loadcells, tilt sensors &amp; safety interlocks.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-lg border border-[#E2E8F0] p-3 flex items-start gap-3">
              <Router className="w-4 h-4 text-[#0F172A] shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-bold text-[#0F172A]">Plant Router &amp; CAT 5+ APs</div>
                <p className="text-[11px] text-[#475569] mt-0.5">
                  Dedicated LAN backbone (~100 m AP spacing) with zero external internet exposure.
                </p>
              </div>
            </div>
          </div>

          <div
            className="hidden lg:flex items-center justify-center absolute -right-6 top-1/2 -translate-y-1/2 w-6 z-10 pointer-events-none"
            aria-hidden="true"
          >
            <span className="absolute inset-x-0 h-[1.5px] bg-[#D9531E]/45" />
            <span className="relative w-5 h-5 rounded-full bg-white border border-[#D9531E]/55 flex items-center justify-center shadow-xs">
              <ArrowRight className="w-3 h-3 text-[#D9531E]" />
            </span>
          </div>
        </div>

        {/* Tier 2: Central Server Core (Highlighted Navy Card) */}
        <div className="preserve-white relative lg:col-span-4 rounded-xl bg-[#0F172A] border border-[#1E293B] p-5 text-[#FFFFFF] flex flex-col justify-between space-y-4 shadow-[0_14px_34px_-10px_rgba(15,23,42,0.3)]">
          <span
            className="pointer-events-none absolute inset-x-0 top-0 h-[3px] rounded-t-xl bg-[#D9531E]"
            aria-hidden="true"
          />
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#F28B61]">
                Tier 02 · Central Server Core
              </span>
              <Server className="w-4 h-4 text-[#D9531E]" />
            </div>
            <h4 className="text-base font-bold text-[#FFFFFF]">
              Local Server (Fanless SBC / PC)
            </h4>
            <p className="text-xs text-[#CBD5E1] mt-1 leading-relaxed">
              Executes application logic, authenticates DCNs, and persists all plant records on-site.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-2 text-[11px]">
            <div className="rounded-lg bg-[#1E293B] border border-[#334155] px-3 py-2 flex items-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D9531E] shrink-0" />
              <span className="text-[#F8FAFC]">SSL/TLS Keys &amp; DCN Authentication</span>
            </div>
            <div className="rounded-lg bg-[#1E293B] border border-[#334155] px-3 py-2 flex items-center gap-2">
              <Database className="w-3.5 h-3.5 text-[#D9531E] shrink-0" />
              <span className="text-[#F8FAFC]">On-Premises Historical Database</span>
            </div>
            <div className="rounded-lg bg-[#1E293B] border border-[#334155] px-3 py-2 flex items-center gap-2">
              <HardDrive className="w-3.5 h-3.5 text-[#D9531E] shrink-0" />
              <span className="text-[#F8FAFC]">Auto-Reconnect &amp; Buffer Sync</span>
            </div>
          </div>

          <div
            className="hidden lg:flex items-center justify-center absolute -right-6 top-1/2 -translate-y-1/2 w-6 z-10 pointer-events-none"
            aria-hidden="true"
          >
            <span className="absolute inset-x-0 h-[1.5px] bg-[#D9531E]/45" />
            <span className="relative w-5 h-5 rounded-full bg-white border border-[#D9531E]/55 flex items-center justify-center shadow-xs">
              <ArrowRight className="w-3 h-3 text-[#D9531E]" />
            </span>
          </div>
        </div>

        {/* Tier 3: Client Consoles & Outputs */}
        <div className="lg:col-span-4 rounded-xl bg-[#FAFBFC] border border-[#E2E8F0] p-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#B84315]">
              Tier 03 · Plant Access &amp; QA
            </span>
            <Network className="w-4 h-4 text-[#0F172A]" />
          </div>

          <div className="space-y-2.5">
            <div className="bg-white rounded-lg border border-[#E2E8F0] p-3 flex items-start gap-3">
              <div className="flex items-center gap-1 text-[#0F172A] shrink-0 mt-0.5">
                <Monitor className="w-3.5 h-3.5" />
                <Laptop className="w-3.5 h-3.5" />
                <Tablet className="w-3.5 h-3.5" />
              </div>
              <div>
                <div className="text-xs font-bold text-[#0F172A]">Zero-Install Browser UI</div>
                <p className="text-[11px] text-[#475569] mt-0.5">
                  Office PCs, maintenance laptops &amp; shop-floor tablets via plant LAN.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-lg border border-[#E2E8F0] p-3 flex items-start gap-3">
              <FileSpreadsheet className="w-4 h-4 text-[#D9531E] shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-bold text-[#0F172A]">Batch QA &amp; Role Logs</div>
                <p className="text-[11px] text-[#475569] mt-0.5">
                  Operator-tagged Adobe PDF (.pdf) &amp; Microsoft Excel (.xlsx) report exports.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Compact 4-Step Execution Sequence */}
      <CompactExecutionSequence
        steps={steps}
        activeIndex={serverStepIndex}
        onHoverStep={setServerStepIndex}
      />
    </div>
  );
}
