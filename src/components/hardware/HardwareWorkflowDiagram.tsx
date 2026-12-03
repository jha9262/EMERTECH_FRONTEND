import React from 'react';
import {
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
import { HardwareDiagramVariant } from '../../data/hardware-pages';

interface HardwareWorkflowDiagramProps {
  variant: HardwareDiagramVariant;
}

export function HardwareWorkflowDiagram({ variant }: HardwareWorkflowDiagramProps) {
  if (variant === 'process-controller') {
    return (
      <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 sm:p-8 shadow-[0_6px_24px_rgba(15,23,42,0.05)] space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E2E8F0]">
          <div>
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.12em] text-[#EA580C] block">
              Control Loop Diagram
            </span>
            <h3 className="text-base sm:text-lg font-bold text-[#0F172A] mt-0.5">
              PID Panel Retrofit, Safety Cutoff &amp; Batch Control Flow
            </h3>
          </div>
          <span className="text-[11px] font-mono font-semibold text-[#475569] bg-[#F8FAFC] px-3 py-1 rounded-md border border-[#E2E8F0]">
            Zero Panel Rewiring
          </span>
        </div>

        {/* 4-Stage Horizontal Pipeline Diagram */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 items-stretch">
          {/* Stage 1 */}
          <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="w-9 h-9 rounded-lg bg-[#FFF7ED] border border-[#FED7AA] text-[#EA580C] flex items-center justify-center">
                  <Flame className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-mono font-bold text-[#64748B] uppercase">
                  Field Stage
                </span>
              </div>
              <h4 className="text-sm font-bold text-[#0F172A]">
                Existing PID Panels &amp; Heating Blankets
              </h4>
              <p className="mt-1.5 text-xs text-[#475569] leading-relaxed">
                Autonics TK4S/TX4S/TCN4 controllers and multi-zone heating blankets along mould tooling.
              </p>
            </div>
            <div className="mt-4 pt-2.5 border-t border-[#E2E8F0] text-[11px] font-mono text-[#EA580C] font-semibold">
              RS485 A/B Tap-In →
            </div>
          </div>

          {/* Stage 2 */}
          <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="w-9 h-9 rounded-lg bg-[#FFF7ED] border border-[#FED7AA] text-[#EA580C] flex items-center justify-center">
                  <Cpu className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-mono font-bold text-[#64748B] uppercase">
                  Acquisition
                </span>
              </div>
              <h4 className="text-sm font-bold text-[#0F172A]">
                Modbus RTU Daisy-Chain Loop
              </h4>
              <p className="mt-1.5 text-xs text-[#475569] leading-relaxed">
                Polls zone temperature, setpoint, and amperage across up to 32 nodes per loop while locking floor keypads.
              </p>
            </div>
            <div className="mt-4 pt-2.5 border-t border-[#E2E8F0] flex items-center gap-1.5 text-[11px] font-mono text-[#0F172A] font-semibold">
              <Lock className="w-3.5 h-3.5 text-[#F97316]" />
              <span>SOP Keypad Lockout →</span>
            </div>
          </div>

          {/* Stage 3 */}
          <div className="rounded-xl bg-[#FFF7ED]/70 border border-[#FED7AA] p-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="w-9 h-9 rounded-lg bg-[#F97316] text-[#FFFFFF] flex items-center justify-center">
                  <ShieldAlert className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-mono font-bold text-[#EA580C] uppercase">
                  Active Guard
                </span>
              </div>
              <h4 className="text-sm font-bold text-[#0F172A]">
                4-Zone Relay &amp; Overheat Protection
              </h4>
              <p className="mt-1.5 text-xs text-[#475569] leading-relaxed">
                Integrated current sensing guards each 230V / 10A zone and cuts off heating locally in &lt; 50 ms on fault.
              </p>
            </div>
            <div className="mt-4 pt-2.5 border-t border-[#FED7AA] text-[11px] font-mono text-[#EA580C] font-semibold">
              Encrypted LAN Telemetry →
            </div>
          </div>

          {/* Stage 4 */}
          <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="w-9 h-9 rounded-lg bg-[#0F172A] text-[#FFFFFF] flex items-center justify-center">
                  <FileSpreadsheet className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-mono font-bold text-[#64748B] uppercase">
                  Output Stage
                </span>
              </div>
              <h4 className="text-sm font-bold text-[#0F172A]">
                Live Console &amp; Batch QA Certificates
              </h4>
              <p className="mt-1.5 text-xs text-[#475569] leading-relaxed">
                Displays live ramp-soak curves, logs power-blip recovery, and exports signed PDF/Excel cure reports.
              </p>
            </div>
            <div className="mt-4 pt-2.5 border-t border-[#E2E8F0] flex items-center gap-1.5 text-[11px] font-mono text-[#0F172A] font-semibold">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#F97316]" />
              <span>48h Edge Buffer Fallback</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 sm:p-8 shadow-[0_6px_24px_rgba(15,23,42,0.05)] space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E2E8F0]">
        <div>
          <span className="text-[11px] font-mono font-bold uppercase tracking-[0.12em] text-[#EA580C] block">
            Plant LAN System Architecture
          </span>
          <h3 className="text-base sm:text-lg font-bold text-[#0F172A] mt-0.5">
            On-Premises Data Flow, SSL/TLS Security &amp; Client Access
          </h3>
        </div>
        <span className="text-[11px] font-mono font-semibold text-[#0F172A] bg-[#F8FAFC] px-3 py-1 rounded-md border border-[#E2E8F0]">
          Air-Gapped · Zero Internet Required
        </span>
      </div>

      {/* Horizontal 3-Tier Architecture Diagram */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Tier 1: Edge & Network Layer */}
        <div className="lg:col-span-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#EA580C]">
              Tier 01 · Shop-Floor Edge
            </span>
            <Wifi className="w-4 h-4 text-[#F97316]" />
          </div>

          <div className="space-y-2.5">
            <div className="bg-white rounded-lg border border-[#E2E8F0] p-3 flex items-start gap-3">
              <Radio className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" />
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
        </div>

        {/* Tier 2: Central Server Core (Highlighted Navy Card) */}
        <div className="lg:col-span-4 rounded-xl bg-[#0F172A] border border-[#1E293B] p-5 text-[#FFFFFF] flex flex-col justify-between space-y-4 shadow-md">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#F97316]">
                Tier 02 · Central Server Core
              </span>
              <Server className="w-4 h-4 text-[#F97316]" />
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
              <ShieldCheck className="w-3.5 h-3.5 text-[#F97316] shrink-0" />
              <span className="text-[#F8FAFC]">SSL/TLS Keys &amp; DCN Authentication</span>
            </div>
            <div className="rounded-lg bg-[#1E293B] border border-[#334155] px-3 py-2 flex items-center gap-2">
              <Database className="w-3.5 h-3.5 text-[#F97316] shrink-0" />
              <span className="text-[#F8FAFC]">On-Premises Historical Database</span>
            </div>
            <div className="rounded-lg bg-[#1E293B] border border-[#334155] px-3 py-2 flex items-center gap-2">
              <HardDrive className="w-3.5 h-3.5 text-[#F97316] shrink-0" />
              <span className="text-[#F8FAFC]">Auto-Reconnect &amp; Buffer Sync</span>
            </div>
          </div>
        </div>

        {/* Tier 3: Client Consoles & Outputs */}
        <div className="lg:col-span-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#EA580C]">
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
              <FileSpreadsheet className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" />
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
    </div>
  );
}
