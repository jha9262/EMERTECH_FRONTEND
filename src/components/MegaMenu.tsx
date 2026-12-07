import React from 'react';
import { ExternalLink } from 'lucide-react';

export type MegaMenuType = 'products' | 'services' | 'solutions' | 'industries' | null;

interface MegaMenuProps {
  activeMenu: MegaMenuType;
  onClose: () => void;
  onNavigate: (path: string) => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

interface CategoryGroup {
  category: string;
  items: {
    label: string;
    route: string;
    isExternal?: boolean;
    badge?: string;
  }[];
}

interface MenuData {
  heading: string;
  columns: CategoryGroup[][];
}

const MEGA_MENUS_DATA: Record<Exclude<MegaMenuType, null>, MenuData> = {
  products: {
    heading: 'Products',
    columns: [
      // Column 1: Hardware Products
      [
        {
          category: 'Hardware Products',
          items: [
            { label: 'DCN & Process Controller', route: '/hardware/dcn-process-controller/' },
            { label: 'Central Server', route: '/hardware/central-server/' },
            { label: 'Wireless Data Gateway', route: '/hardware/wireless-data-gateway/' },
          ],
        },
      ],
      // Column 2: Software Platforms
      [
        {
          category: 'Software Platforms',
          items: [
            { label: 'Fluxora', route: '/software/fluxora/' },
            { label: 'Equipoise', route: '/software/equipoise/' },
            { label: 'Smolder', route: '/software/smolder/' },
            { label: 'Postern', route: '/software/postern/' },
            { label: 'Clime', route: '/software/clime/' },
            { label: 'Manifest', route: '/software/manifest/' },
            { label: 'Foundry', route: '/software/foundry/' },
            { label: 'Herald', route: '/software/herald/' },
            { label: 'Census', route: '/software/census/' },
          ],
        },
      ],
      // Column 3: Product Resources
      [
        {
          category: 'Product Resources',
          items: [
            { label: 'Software Demo Gallery', route: '/demo/' },
            { label: 'All Software Suite (9 Modules)', route: '/software/' },
            { label: 'Commercial RFQ & Quotes', route: '/contact/' },
          ],
        },
      ],
    ],
  },
  services: {
    heading: 'Services',
    columns: [
      // Column 1: Engineering & Integration
      [
        {
          category: 'Engineering & Integration',
          items: [
            { label: 'Industrial System Integration', route: '/services/' },
            { label: 'Communication Gateway Integration', route: '/services/' },
            { label: 'SCADA & Local Telemetry Setup', route: '/services/' },
          ],
        },
      ],
      // Column 2: Field Engineering
      [
        {
          category: 'Field Engineering',
          items: [
            { label: 'Site Technical Consultation', route: '/services/' },
            { label: 'Hardware Installation & Commissioning', route: '/services/' },
            { label: 'Pilot Testing & Deployment', route: '/services/' },
          ],
        },
      ],
      // Column 3: Technical Support
      [
        {
          category: 'Technical Support',
          items: [
            { label: 'Autonics PID Compatibility Verification', route: '/services/' },
            { label: 'System Configuration & Calibration', route: '/services/' },
            { label: 'Engineering Support & RFQ', route: '/contact/' },
            { label: 'All Engineering Services Overview', route: '/services/' },
          ],
        },
      ],
    ],
  },
  solutions: {
    heading: 'Solutions',
    columns: [
      // Column 1: Heating & Process Control + Industrial Safety
      [
        {
          category: 'Heating & Process Control',
          items: [
            { label: 'Blade Heating & Thermal Uniformity (Fluxora)', route: '/solutions/fluxora/' },
            { label: 'PID Multi-Zone Relay Control', route: '/hardware/dcn-process-controller/' },
          ],
        },
        {
          category: 'Industrial Safety',
          items: [
            { label: 'Fire Alarm Integration & Sirens (Smolder)', route: '/solutions/smolder/' },
            { label: 'Emergency Exit & Door Control (Postern)', route: '/solutions/postern/' },
          ],
        },
      ],
      // Column 2: Energy & Monitoring
      [
        {
          category: 'Energy & Monitoring',
          items: [
            { label: 'Plant Energy & Demand Analytics (Clime)', route: '/solutions/clime/' },
            { label: 'Industrial Telemetry & Modbus Loops (Herald)', route: '/solutions/herald/' },
          ],
        },
      ],
      // Column 3: Manufacturing Operations
      [
        {
          category: 'Manufacturing Operations',
          items: [
            { label: 'Rotor Blade Dynamic Balancing (Equipoise)', route: '/solutions/equipoise/' },
            { label: 'Tool & Asset Calibration Tracking (Manifest)', route: '/solutions/manifest/' },
            { label: 'Shop-Floor ERP & Batch Genealogy (Foundry)', route: '/solutions/foundry/' },
            { label: 'Edge Video Analytics & Safety (Census)', route: '/solutions/census/' },
          ],
        },
      ],
    ],
  },
  industries: {
    heading: 'Industries',
    columns: [
      // Column 1: Manufacturing & Processing + Thermal
      [
        {
          category: 'Wind Blade Composites',
          items: [
            { label: 'Blade Heating & Mould Curing', route: '/software/fluxora/' },
            { label: 'Rotor Blade Mass Balancing', route: '/software/equipoise/' },
          ],
        },
        {
          category: 'Thermal & Process Heating',
          items: [
            { label: 'Autonics PID Telemetry Tap-In', route: '/hardware/dcn-process-controller/' },
            { label: 'Heating Blanket Relay Control', route: '/hardware/specification/' },
          ],
        },
      ],
      // Column 2: Safety & Discrete
      [
        {
          category: 'Plant Safety & Egress',
          items: [
            { label: 'Fire Alarm Integration & Sirens', route: '/software/smolder/' },
            { label: 'Emergency Door Interlocks', route: '/software/postern/' },
          ],
        },
        {
          category: 'Discrete Manufacturing',
          items: [
            { label: 'Tool & Calibration Tracking', route: '/software/manifest/' },
            { label: 'Production Traceability & WIP', route: '/software/foundry/' },
          ],
        },
      ],
      // Column 3: Energy & Connectivity
      [
        {
          category: 'Energy Monitoring',
          items: [
            { label: 'Plant Energy & Peak Demand', route: '/software/clime/' },
          ],
        },
        {
          category: 'Industrial Connectivity',
          items: [
            { label: 'Equipment Telemetry & RS-485', route: '/software/herald/' },
            { label: 'Communication Gateways', route: '/hardware/' },
            { label: 'Supported Industries Overview', route: '/industries/' },
          ],
        },
      ],
    ],
  },
};

export function MegaMenu({ activeMenu, onClose, onNavigate, onMouseEnter, onMouseLeave }: MegaMenuProps) {
  if (!activeMenu) return null;

  const data = MEGA_MENUS_DATA[activeMenu];
  if (!data) return null;

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, route: string, isExternal?: boolean) => {
    if (isExternal || route.endsWith('.pdf')) {
      return;
    }
    e.preventDefault();
    onClose();
    onNavigate(route);
  };

  return (
    <div
      className="absolute top-full left-0 right-0 mt-2.5 rounded-2xl bg-white/98 backdrop-blur-xl border border-slate-200/90 z-50 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.22)] transition-all duration-200"
      role="region"
      aria-label={`${data.heading} Mega Menu`}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-10 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Heading with Orange Accent */}
          <div className="lg:col-span-3">
            <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-bold tracking-tight text-[#0F172A] leading-tight">
              <span className="epam-gradient-text">{data.heading}</span>
            </h2>
            <p className="mt-2 text-xs font-mono uppercase tracking-wider text-slate-500">
              Emertech Industrial Platform
            </p>
          </div>

          {/* Content Columns with Clean Charcoal & Orange Hierarchy */}
          <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {data.columns.map((columnGroups, colIdx) => (
              <div key={colIdx} className="space-y-7 sm:space-y-8">
                {columnGroups.map((group, grpIdx) => (
                  <div key={grpIdx} className="space-y-3">
                    <h3 className="text-[15px] sm:text-[16px] font-semibold text-[#FF6B00] tracking-tight">
                      {group.category}
                    </h3>

                    <ul className="space-y-2">
                      {group.items.map((item, itemIdx) => (
                        <li key={itemIdx}>
                          <a
                            href={item.route}
                            onClick={(e) => handleLinkClick(e, item.route, item.isExternal)}
                            target={item.isExternal ? '_blank' : undefined}
                            rel={item.isExternal ? 'noopener noreferrer' : undefined}
                            className="text-[13.5px] text-slate-600 hover:text-[#FF6B00] transition-colors duration-150 inline-flex items-center group leading-snug"
                          >
                            <span>{item.label}</span>
                            {item.isExternal && (
                              <ExternalLink className="w-3 h-3 ml-1.5 opacity-60 group-hover:opacity-100" />
                            )}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
