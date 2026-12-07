export type HardwareDiagramVariant =
  | 'process-controller'
  | 'central-server'
  | 'wireless-gateway';

export type HardwareIconName =
  | 'sliders'
  | 'lock'
  | 'shield'
  | 'shieldAlert'
  | 'flame'
  | 'database'
  | 'fileCheck'
  | 'fileSpreadsheet'
  | 'server'
  | 'network'
  | 'users'
  | 'monitor'
  | 'refresh'
  | 'hardDrive'
  | 'wifi';

export interface CapabilityItem {
  id: string;
  title: string;
  description: string;
  icon: HardwareIconName;
}

export interface HeroCapabilityCard {
  title: string;
  subtitle: string;
  icon: HardwareIconName;
}

export interface WorkflowStepItem {
  step: string;
  title: string;
  description: string;
}

export interface SpecRowItem {
  parameter: string;
  value: string;
  notes?: string;
}

export interface SpecGroupItem {
  groupTitle: string;
  items: SpecRowItem[];
}

export interface ApplicationItem {
  title: string;
  sector: string;
  description: string;
}

export interface HardwareDetailPageData {
  slug: string;
  categoryLabel: string;
  name: string;
  tagline: string;
  modelBadge: string;
  shortDescription: string;
  enquiryCtaLabel: string;
  secondaryCta?: {
    label: string;
    href: string;
  };
  heroHighlights: {
    label: string;
    value: string;
  }[];
  heroCapabilities: HeroCapabilityCard[];
  heroMedia: {
    type: 'image' | 'diagram';
    imageUrl?: string;
    imageAlt?: string;
    imagePosition?: string;
    aspectClass?: string;
    hideOverlay?: boolean;
    captionTitle?: string;
    captionDetail?: string;
    badge?: string;
  };
  overview: {
    heading: string;
    summary: string;
    challengeTitle: string;
    challenges: string[];
    valueTitle: string;
    values: string[];
  };
  capabilitiesHeading: string;
  capabilitiesSubtitle: string;
  capabilities: CapabilityItem[];
  howItWorks: {
    heading: string;
    subtitle: string;
    diagramVariant: HardwareDiagramVariant;
    steps: WorkflowStepItem[];
  };
  specifications: {
    heading: string;
    subtitle: string;
    notice: string;
    groups: SpecGroupItem[];
  };
  applications: {
    heading: string;
    subtitle: string;
    items: ApplicationItem[];
    enquiryHeading: string;
    enquiryDescription: string;
    enquiryButtonLabel: string;
  };
}

export const DCN_PROCESS_CONTROLLER_PAGE: HardwareDetailPageData = {
  slug: 'dcn-process-controller',
  categoryLabel: 'Industrial Process Controllers',
  name: 'DCN & Process Controller',
  tagline: 'Intelligent Control. Reliable Operations.',
  modelBadge: 'HC-4Z-230V-SOP',
  shortDescription:
    'Bring existing industrial temperature controllers into a unified system for process monitoring, recipe management and equipment protection.',
  enquiryCtaLabel: 'Request Technical Enquiry',
  secondaryCta: {
    label: 'Explore Capabilities',
    href: '#capabilities',
  },
  heroHighlights: [
    { label: 'PID Integration', value: 'Autonics & Modbus RTU' },
    { label: 'Process Lock', value: 'SOP Keypad Enforcement' },
    { label: 'Thermal Safety', value: '< 50 ms Overheat Cutoff' },
    { label: 'Batch Records', value: 'Automated PDF & Excel' },
  ],
  heroCapabilities: [
    {
      title: 'PID Integration',
      subtitle: 'Autonics & Modbus RTU',
      icon: 'sliders',
    },
    {
      title: 'Process Management',
      subtitle: 'SOP keypad enforcement',
      icon: 'lock',
    },
    {
      title: 'Thermal Protection',
      subtitle: 'Overheat protection',
      icon: 'shieldAlert',
    },
    {
      title: 'Digital Records',
      subtitle: 'Automated PDF & Excel reporting',
      icon: 'fileSpreadsheet',
    },
  ],
  heroMedia: {
    type: 'image',
    imageUrl: '/assets/hero-industrial-heating.png',
    imageAlt:
      'DCN & Process Controller installed on multi-zone mould heating panels with orange thermal blankets',
    imagePosition: 'object-center',
    captionTitle: 'Shop-Floor Thermal Control Retrofit',
    captionDetail:
      'Direct RS485 interface for multi-zone mould heating panels and active blanket protection.',
    badge: 'Zero Rewiring',
  },
  overview: {
    heading: 'Centralized Control for Shop-Floor Heating & Process Panels',
    summary:
      'Industrial mould curing and thermal process lines traditionally rely on standalone PID panels monitored manually with paper logbooks. The Emertech DCN & Process Controller interfaces directly with existing Autonics and compatible Modbus RTU controllers over RS485—enforcing validated heating recipes, watching blanket electrical draw continuously, and automating compliance documentation.',
    challengeTitle: 'Operational Gaps Addressed',
    challenges: [
      'Temperatures visible only at individual machine panels and recorded manually on paper sheets.',
      'Panel alarms easily drowned out by shop-floor noise, leaving abnormal blanket current unnoticed until failure.',
      'Manual keypad overrides on active PID controllers causing cure deviations and audit rejections.',
      'Lost cycle timing and manual recalculations after brief plant power interruptions.',
    ],
    valueTitle: 'Measured Customer Value',
    values: [
      'Zero PID panel rewiring: preserves factory contactors, safety relays, and existing Autonics cabinets.',
      'Active per-blanket current sensing halts power immediately upon overcurrent or thermal runaway.',
      'Automated SOP recipe locking eliminates unauthorized setpoint adjustments on the production floor.',
      'Tamper-resistant batch cure reports compile peak temperatures, soak duration, and cycle kWh automatically.',
    ],
  },
  capabilitiesHeading: 'Industrial Process Control Capabilities',
  capabilitiesSubtitle:
    'Built to link existing factory thermal panels with closed-loop protection and traceable process execution.',
  capabilities: [
    {
      id: 'zero-rewire-pid',
      title: 'Zero-Rewiring PID Controller Integration',
      description:
        'Connects non-intrusively to existing Autonics TK4S, TX4S, TCN4, TC4S, and compatible Modbus RTU controllers via looped RS485 A/B terminals.',
      icon: 'sliders',
    },
    {
      id: 'sop-keypad-lock',
      title: 'SOP-Locked Recipe Governance',
      description:
        'Once a supervisor initiates a validated thermal recipe, front-panel PID keypads are automatically locked against unauthorized floor edits.',
      icon: 'lock',
    },
    {
      id: 'overheat-protection',
      title: 'Per-Blanket Overheat & Current Cutoff',
      description:
        'Continuously measures current draw across each heating blanket and trips the zone relay within 50 ms upon abnormal draw or thermal runaway.',
      icon: 'shield',
    },
    {
      id: 'multi-zone-switching',
      title: 'Multi-Zone Heating Blanket Control',
      description:
        'Coordinates 4 isolated heavy-duty relay zones rated up to 10 A at 230V AC per zone (40 A aggregate module capacity) with dedicated fault LEDs.',
      icon: 'flame',
    },
    {
      id: 'offline-buffering',
      title: 'Continuous Local Buffering & Recovery',
      description:
        'Stores time-stamped heating logs locally for up to 48 hours if plant wireless links drop and preserves cycle timers across brief power blips.',
      icon: 'database',
    },
    {
      id: 'qa-traceability',
      title: 'Audit-Ready Batch Traceability',
      description:
        'Logs operator ID, blanket assignment, soak curves, and energy usage (kWh), exporting standardized Adobe PDF and Microsoft Excel QA certificates.',
      icon: 'fileCheck',
    },
  ],
  howItWorks: {
    heading: 'Closed-Loop Process Control Workflow',
    subtitle:
      'From existing shop-floor PID terminals to active blanket protection and certified batch completion.',
    diagramVariant: 'process-controller',
    steps: [
      {
        step: '01',
        title: 'Connect Existing PID & Blankets',
        description:
          'Edge controller hardware wires directly onto RS485 A/B terminals of existing Autonics or Modbus RTU PIDs and blanket power feeds with zero cabinet rebuilding.',
      },
      {
        step: '02',
        title: 'Enforce SOP Recipe & Lock Keypads',
        description:
          'Upon profile selection, target ramp-soak parameters are dispatched over Modbus RTU and physical controller keypads are locked against manual tampering.',
      },
      {
        step: '03',
        title: 'Monitor Zones & Guard Overheat',
        description:
          'Internal current transformers monitor blanket electrical loads in real time; any overcurrent or runaway deviation trips that heating zone in under 50 ms.',
      },
      {
        step: '04',
        title: 'Record Cycle & Export QA Certificates',
        description:
          'Continuous zone temperatures, power-interruption timestamps, and energy metrics compile into tamper-resistant PDF and Excel inspection reports.',
      },
    ],
  },
  specifications: {
    heading: 'Verified Controller & Process Specifications',
    subtitle:
      'Parameters drawn strictly from verified Emertech Electronics Systems documentation for the DCN & Process Controller and Multi-Zone Heat Controller modules.',
    notice:
      'Specifications below reflect verified engineering parameters for existing PID retrofit, DCN process interfacing, and the 4-Zone Heat Controller module (HC-4Z-230V-SOP).',
    groups: [
      {
        groupTitle: 'Controller Interfacing & Protocols',
        items: [
          {
            parameter: 'Supported PID Controllers',
            value: 'Autonics TK4S, TX4S, TCN4, TC4S & compatible Modbus RTU PIDs',
            notes: 'No replacement or rewiring of existing PID cabinets required',
          },
          {
            parameter: 'Fieldbus Communication',
            value: 'RS485 Half-Duplex Modbus RTU (9600–115200 bps)',
            notes: 'Looped daisy-chain topology supporting up to 32 nodes per bus',
          },
          {
            parameter: 'Profile Enforcement',
            value: 'Digital SOP keypad lockout over RS485',
            notes: 'Prevents manual setpoint overrides while heating recipe is active',
          },
          {
            parameter: 'Cycle Telemetry Interval',
            value: '1 s setpoint/temp polling · 500 ms per-zone load reporting',
            notes: 'Tracks process temperature, setpoint, duty cycle, and fault status',
          },
        ],
      },
      {
        groupTitle: 'Multi-Zone Relay Output & Protection (HC-4Z-230V-SOP)',
        items: [
          {
            parameter: 'Isolated Heating Channels',
            value: '4 heavy-duty mechanical / SSR relay outputs',
            notes: 'Independent control per blanket zone with external Form-C fault interlock option',
          },
          {
            parameter: 'Switching Voltage & Load',
            value: '230V AC ± 10% (50/60 Hz) · 10 A per zone (2.3 kW/zone)',
            notes: '40 A aggregate switching capacity across all 4 zones',
          },
          {
            parameter: 'Thermal Runaway Cutoff Time',
            value: '< 50 ms local hardware trip',
            notes: 'Active integrated CTs monitor blanket current and halt heating independently of network state',
          },
          {
            parameter: 'Local Diagnostics & Alerts',
            value: 'Piezo buzzer + multi-color zone fault LEDs + 1,000-event log',
            notes: 'Non-volatile EEPROM retains fault & trip records locally',
          },
        ],
      },
      {
        groupTitle: 'Electrical, Mechanical & Environmental',
        items: [
          {
            parameter: 'Node Control Supply / Consumption',
            value: '24V DC (18V – 36V DC range), < 5 W (2.8 W typical)',
            notes: 'Built-in reverse polarity diode clamp; 35 mm DIN-rail (EN 50022) / flange mount',
          },
          {
            parameter: 'Plant Wireless & Buffer',
            value: 'Wi-Fi 802.11 b/g/n (2.4 GHz) w/ SMA antenna · 48-hour offline buffer',
            notes: 'Zero cycle data loss during temporary LAN dropouts',
          },
          {
            parameter: 'Operating Ambient Range',
            value: '0°C to +55°C (full 40 A load) · 10% to 90% RH non-condensing',
            notes: 'Passive convection cooling with heatsink fins (fanless chassis)',
          },
          {
            parameter: 'Audit Export Formats',
            value: 'Adobe PDF (.pdf) & Microsoft Excel (.xlsx)',
            notes: 'Includes zone peak temps, soak times, thermal curves, and cycle energy (kWh)',
          },
        ],
      },
    ],
  },
  applications: {
    heading: 'Industrial Process Applications',
    subtitle:
      'Engineered for demanding thermal curing and distributed heating workflows where process repeatability and safety are critical.',
    items: [
      {
        title: 'Wind Turbine Blade Mould Heating',
        sector: 'Renewable Energy & Wind Composites',
        description:
          'Coordinated multi-zone temperature ramp, soak, and cooling supervision across 70 m to 100 m+ wind blade tooling with per-blanket current protection.',
      },
      {
        title: 'Composite & Fiberglass Curing Lines',
        sector: 'Structural & Marine Composites',
        description:
          'Enforces repeatable resin curing profiles without handwritten clipboards, capturing tamper-resistant thermal compliance sheets for quality audits.',
      },
      {
        title: 'Multi-Zone Heating Blanket Retrofits',
        sector: 'Thermal Process Manufacturing',
        description:
          'Upgrades legacy Autonics PID cabinets with remote setpoint lockouts, centralized alarm visibility, and automated overcurrent cutoff.',
      },
      {
        title: 'Batch Energy & Process Cost Tracking',
        sector: 'Utility & Operations Management',
        description:
          'Pairs PID thermal cycles with Schneider and Selec Modbus energy meters to attribute cumulative kWh consumption directly to finished batches.',
      },
    ],
    enquiryHeading: 'Planning a PID Panel Retrofit or Thermal Control Deployment?',
    enquiryDescription:
      'Share your controller models, heating zone count, and panel specifications with our engineering team in Vadodara.',
    enquiryButtonLabel: 'Contact Engineering Team',
  },
};

export const CENTRAL_SERVER_PAGE: HardwareDetailPageData = {
  slug: 'central-server',
  categoryLabel: 'On-Premises Industrial Computing',
  name: 'Central Server',
  tagline: 'Centralized Intelligence. Uninterrupted Control.',
  modelBadge: 'Industrial SBC / PC',
  shortDescription:
    'High-performance industrial server that aggregates all DCN controllers, manages recipes, stores historical data and provides real-time plant-wide visibility.',
  enquiryCtaLabel: 'Request Technical Enquiry',
  secondaryCta: {
    label: 'Explore Capabilities',
    href: '#capabilities',
  },
  heroHighlights: [
    { label: 'Operation Mode', value: '100% Offline On-Premise' },
    { label: 'Hardware Class', value: 'Fanless SBC / Industrial PC' },
    { label: 'Security', value: 'SSL/TLS Device Auth' },
    { label: 'Client Access', value: 'Multi-Device Browser UI' },
  ],
  heroCapabilities: [
    {
      title: 'Multi-Controller Hub',
      subtitle: 'Aggregates all plant DCN nodes',
      icon: 'server',
    },
    {
      title: 'Recipe & Batch Management',
      subtitle: 'Central SOP profiles & locks',
      icon: 'sliders',
    },
    {
      title: 'Historical Data Logging',
      subtitle: 'On-premises relational DB',
      icon: 'database',
    },
    {
      title: 'Redundant Power & Failover',
      subtitle: '100% offline auto-recovery',
      icon: 'refresh',
    },
  ],
  heroMedia: {
    type: 'image',
    imageUrl: '/assets/central-server-control-room.jpg',
    imageAlt:
      'Clean industrial server rack with fanless edge compute host inside modern factory control room',
    imagePosition: 'object-center',
    captionTitle: 'Self-Contained On-Premises Compute Host',
    captionDetail:
      'Hosts the application runtime, relational history, and encryption keys inside your factory network.',
    badge: 'Zero Rewiring',
  },
  overview: {
    heading: 'Dedicated On-Premises Engine for Continuous Factory Operations',
    summary:
      'Plant-floor monitoring and automation systems cannot stall when external internet links fail or cloud connections drop. The Emertech Central Server provides a self-contained, local computing host—available in a rugged fanless Single Board Computer (SBC) or Industrial PC configuration—that keeps your database, security credentials, device supervision, and browser dashboards running entirely inside the plant.',
    challengeTitle: 'Risks of Cloud-Dependent Industrial Architectures',
    challenges: [
      'Unreliable plant internet access interrupting real-time shop-floor supervision and cycle logging.',
      'Production data, SOP recipes, and operational records leaving corporate factory networks.',
      'Software installations required on every operator desktop, maintenance laptop, and floor tablet.',
      'Cooling fan failures and dust clogging inside standard office PCs placed near manufacturing bays.',
    ],
    valueTitle: 'Why Plants Standardize on Emertech Central Server',
    values: [
      'Air-gapped reliability: executes telemetry ingestion, process math, alerts, and reporting with zero internet.',
      'Central security governance: manages device certificates, SSL/TLS handshakes, and operator role permissions.',
      'Zero client installation: any authorized workstation on the local router opens live dashboards in a browser.',
      'Fanless passive-heatsink SBC chassis option minimizes dust ingress and mechanical wear in plant enclosures.',
    ],
  },
  capabilitiesHeading: 'Verified Central Server Capabilities',
  capabilitiesSubtitle:
    'Engineered as the central orchestration, storage, and web-serving tier for shop-floor networks.',
  capabilities: [
    {
      id: 'offline-engine',
      title: '100% Offline Application & Database Host',
      description:
        'Runs the complete software stack and on-premises database locally on Linux SBC hardware, eliminating external cloud latency and internet downtime.',
      icon: 'server',
    },
    {
      id: 'device-auth',
      title: 'DCN Device Authentication & Key Management',
      description:
        'Identifies and authenticates connected field Data Collector Nodes (DCNs), managing SSL/TLS certificates and encrypted wireless handshakes.',
      icon: 'lock',
    },
    {
      id: 'local-lan-topology',
      title: 'Dedicated Plant Router & AP Integration',
      description:
        'Bridges edge nodes, LIDAR sensors, and networked plant devices through a single dedicated factory router and CAT 5+ Ethernet access points (~100 m spacing).',
      icon: 'network',
    },
    {
      id: 'role-governance',
      title: 'Role-Based User Access Control',
      description:
        'Enforces tiered Operator, Supervisor, and Admin permissions so every SOP change, approval, and cycle completion maps to an authenticated account.',
      icon: 'users',
    },
    {
      id: 'browser-consoles',
      title: 'Multi-Device LAN Browser Interface',
      description:
        'Serves a unified web interface accessible simultaneously across office PCs, maintenance laptops, and shop-floor mobile tablets with no client software.',
      icon: 'monitor',
    },
    {
      id: 'rugged-recovery',
      title: 'Fanless Enclosure & Auto-Sync Recovery',
      description:
        'Housed in a rugged metal chassis with heatsink fins for passive cooling, automatically reconciling buffered telemetry after temporary edge dropouts.',
      icon: 'refresh',
    },
  ],
  howItWorks: {
    heading: 'System Architecture & On-Premises Data Flow',
    subtitle:
      'Every sensor reading, user session, and QA report stays within a single isolated factory network.',
    diagramVariant: 'central-server',
    steps: [
      {
        step: '01',
        title: 'Edge Nodes Collect Field Telemetry',
        description:
          'DCNs poll PID panels, energy meters, loadcells, tilt meters, and safety inputs via RS485/RS232 while plant Wi-Fi sensors stream over encrypted local wireless.',
      },
      {
        step: '02',
        title: 'Plant Router & Ethernet AP Backbone',
        description:
          'Encrypted local traffic travels across CAT 5+ Ethernet access points (~100 m bay spacing) and a single factory router directly to the Central Server.',
      },
      {
        step: '03',
        title: 'Server Authentication, Processing & Storage',
        description:
          'The Central Server validates SSL/TLS node identities, processes thermal/balancing/energy workflows, and commits indelible time-series history to the local DB.',
      },
      {
        step: '04',
        title: 'Browser Dashboards, Control & Exports',
        description:
          'Plant computers and tablets access live UI views over LAN, issue control commands back through DCNs, and export standardized PDF or Excel certificates.',
      },
    ],
  },
  specifications: {
    heading: 'Verified Central Server Specifications',
    subtitle:
      'Technical scope verified across Emertech Electronics Systems hardware and software platform documentation.',
    notice:
      'Hardware host class (rugged Single Board Computer vs. Industrial PC) and storage sizing are matched during engineering review to your plant node count and software modules.',
    groups: [
      {
        groupTitle: 'Compute Platform & Runtime Architecture',
        items: [
          {
            parameter: 'Hardware Configuration',
            value: 'Industrial rugged Single Board Computer (SBC) or Industrial PC',
            notes: 'SBC housed in fanless metal chassis with heatsink fins; host sizing matched to plant scale',
          },
          {
            parameter: 'Operating Environment',
            value: 'Pre-staged Linux SBC server environment',
            notes: 'Hardened application daemon, service supervision, and local database included',
          },
          {
            parameter: 'Connectivity Mode',
            value: '100% On-Premises Offline Capable (Air-Gap Ready)',
            notes: 'Zero external cloud dependency or recurring internet requirement',
          },
          {
            parameter: 'Data Persistence',
            value: 'On-premises relational database',
            notes: 'Stores SOP recipe profiles, serial genealogy, sensor logs, calibration records, and audit trails',
          },
        ],
      },
      {
        groupTitle: 'Plant Network, Security & Fault Recovery',
        items: [
          {
            parameter: 'Network Infrastructure',
            value: 'Single dedicated plant router + CAT 5+ Ethernet APs (~100 m max spacing)',
            notes: 'Connects Industrial Wi-Fi (2.4 GHz) field nodes and LAN sensors on factory floor',
          },
          {
            parameter: 'Encryption & Node Auth',
            value: 'SSL/TLS certificates & authenticated DCN device handshakes',
            notes: 'Verifies edge hardware identity before accepting process telemetry or issuing commands',
          },
          {
            parameter: 'User Security Model',
            value: 'Role-Based Access Control (Operator, Supervisor, Admin)',
            notes: 'Links authenticated user sessions to SOP approvals and batch records',
          },
          {
            parameter: 'Link Drop Recovery',
            value: 'Auto-reconnection & edge telemetry backfill',
            notes: 'Synchronizes up to 48 hours of edge-buffered records automatically upon node reconnect',
          },
        ],
      },
      {
        groupTitle: 'Client Access & Compliance Outputs',
        items: [
          {
            parameter: 'Operator & Management Access',
            value: 'Responsive browser-based Web UI over factory LAN',
            notes: 'Supports Office Desktops, Maintenance Laptops, and Shop-Floor Tablets with zero client installs',
          },
          {
            parameter: 'Command Dispatch Support',
            value: 'Bidirectional LAN → DCN control links',
            notes: 'Issues SOP keypad locks, balancing dispenser volumes, and relay actions through authenticated DCNs',
          },
          {
            parameter: 'Standardized Report Exports',
            value: 'Adobe PDF (.pdf) & Microsoft Excel (.xlsx)',
            notes: 'Generates audit-ready batch certificates, thermal curves, energy logs, and balancing summaries',
          },
        ],
      },
    ],
  },
  applications: {
    heading: 'Server Deployment Scenarios & Applications',
    subtitle:
      'Proven across manufacturing floors requiring high uptime, local data residency, and multi-station LAN access.',
    items: [
      {
        title: 'Air-Gapped & Offline Composite Plants',
        sector: 'High-Security / Remote Facilities',
        description:
          'Operates complete production monitoring, process interlocks, and quality certification on-site in factories without public internet connectivity.',
      },
      {
        title: 'Multi-Zone Mould Heating Supervision (Fluxora)',
        sector: 'Wind Blade Manufacturing',
        description:
          'Hosts blade curing recipe libraries, coordinates SOP locks across multiple shop-floor DCN panels, and renders live thermal trend graphs.',
      },
      {
        title: 'Blade Weighing & Balancing Coordination (Equipoise)',
        sector: 'Automated Assembly & QA',
        description:
          'Ingests crane loadcells, tilt meters, LIDAR distance, and camera captures on the plant LAN to compute blade momentum and control the BD dispenser.',
      },
      {
        title: 'Unified Multi-Module Plant Host',
        sector: 'Factory Operations, Energy & Safety',
        description:
          'Serves plant-wide energy submetering, fire alarm/emergency exit supervision, tool calibration tracking, and WIP traceability from one local server.',
      },
    ],
    enquiryHeading: 'Need Architecture Sizing for an On-Premises Central Server?',
    enquiryDescription:
      'Discuss your factory LAN layout, number of monitored stations, and software modules with our engineering team.',
    enquiryButtonLabel: 'Request Architecture Consultation',
  },
};

export const WIRELESS_DATA_GATEWAY_PAGE: HardwareDetailPageData = {
  slug: 'wireless-data-gateway',
  categoryLabel: 'Industrial Edge Gateways',
  name: 'Wireless Data Gateway',
  tagline: 'Seamless Connectivity. Zero Downtime.',
  modelBadge: 'DCN Series',
  shortDescription:
    'Industrial-grade wireless data gateway that bridges legacy RS485 devices to modern networks with secure, low-latency communication and automatic failover.',
  enquiryCtaLabel: 'Request Technical Enquiry',
  secondaryCta: {
    label: 'Explore Capabilities',
    href: '#capabilities',
  },
  heroHighlights: [
    { label: 'Wireless Backhaul', value: 'Wi-Fi, GPRS, Ethernet & BLE 5.0' },
    { label: 'Field Interfaces', value: 'Up to 4 RS-485, RS-232 & 16 DI/DO' },
    { label: 'Edge Buffer', value: '64 GB Store-and-Forward' },
    { label: 'Security', value: 'TLS, AES-256 & Secure Boot' },
  ],
  heroCapabilities: [
    {
      title: 'Dual-Band Industrial Wi-Fi + 4G',
      subtitle: 'Wi-Fi, optional GPRS, Ethernet & BLE 5.0',
      icon: 'wifi',
    },
    {
      title: 'RS485 / Modbus Bridge',
      subtitle: 'Up to 4 RS-485 ports, RS-232 & 16 I/O',
      icon: 'network',
    },
    {
      title: 'Edge Buffering & Store-Forward',
      subtitle: '64 GB local outage storage',
      icon: 'hardDrive',
    },
    {
      title: 'Encrypted Secure Tunnel',
      subtitle: 'TLS, AES-256 & secure boot',
      icon: 'shield',
    },
  ],
  heroMedia: {
    type: 'image',
    imageUrl: '/assets/industrial-iot-factory-background.png',
    imageAlt:
      'Emertech Wireless Data Gateway DCN Series mounted on an industrial factory panel connected to sensors',
    imagePosition: 'object-center',
    aspectClass: 'aspect-video',
    hideOverlay: true,
  },
  overview: {
    heading: 'Industrial Data Collection & Field-to-Network Bridge',
    summary:
      'Legacy factory machinery—energy meters, PLCs, field sensors, and relay switches—communicate over isolated serial RS-485 and RS-232 buses. The Emertech Wireless Data Gateway (DCN Series) gathers multi-protocol telemetry right at the equipment panel, buffers readings safely in 64 GB industrial storage during network outages, and streams encrypted telemetry over Wi-Fi, Ethernet, or cellular uplinks.',
    challengeTitle: 'Connectivity Challenges on Legacy Shop Floors',
    challenges: [
      'Pulling long armored Ethernet runs across active manufacturing bays drives high downtime and cost.',
      'Field serial devices (Modbus RTU / PROFIBUS) sit isolated without unified cloud or SCADA visibility.',
      'Temporary wireless drops erase critical production meter and sensor samples.',
      'Unsecured plaintext telemetry across shared plant networks exposes operational endpoints.',
    ],
    valueTitle: 'Why Engineering Teams Deploy DCN Wireless Gateways',
    values: [
      'Zero long-run cabling: connects directly at existing RS-485/RS-232 ports and digital I/O blocks.',
      '64 GB industrial-grade store-and-forward memory ensures zero data loss across WAN or LAN drops.',
      'Multi-protocol translation natively supports Modbus, PROFIBUS, MQTT(S), HTTP(S), and UDP.',
      'End-to-end TLS & AES-256 encryption paired with secure boot and FOTA remote firmware updates.',
    ],
  },
  capabilitiesHeading: 'Built for Field Connectivity',
  capabilitiesSubtitle:
    'Multi-interface industrial telemetry acquisition with hardened wireless backhaul and local outage resilience.',
  capabilities: [
    {
      id: 'wireless-connectivity',
      title: 'Wireless Connectivity & Failover',
      description:
        'Wi-Fi standard backhaul with optional GPRS cellular uplink, wired Ethernet, and BLE 5.0 support for continuous plant-floor reachability.',
      icon: 'wifi',
    },
    {
      id: 'industrial-interfaces',
      title: 'Multi-Port Industrial Interfaces',
      description:
        'Supports up to 4 isolated RS-485 ports, 1 RS-232 port, and 16 digital I/O channels to aggregate meters, PLCs, and relays from one unit.',
      icon: 'network',
    },
    {
      id: 'local-data-storage',
      title: '64 GB Store-and-Forward Buffering',
      description:
        'Industrial-grade 64 GB local storage buffers time-stamped readings during network dropouts and automatically replays them upon reconnect.',
      icon: 'hardDrive',
    },
    {
      id: 'secure-communication',
      title: 'TLS, AES-256 & Secure Boot',
      description:
        'Protects field telemetry in transit and at rest with hardware secure boot, TLS certificate tunnels, and AES-256 payload encryption.',
      icon: 'shield',
    },
    {
      id: 'protocol-support',
      title: 'Universal Industrial Protocol Bridge',
      description:
        'Bridges Modbus and PROFIBUS field buses directly to MQTT(S), HTTP(S), and UDP endpoints for seamless SCADA or Central Server ingestion.',
      icon: 'sliders',
    },
    {
      id: 'remote-fota',
      title: 'Over-the-Air Firmware Updates (FOTA)',
      description:
        'Deploy verified security patches and protocol configuration updates remotely across distributed plant gateways without physical ladder visits.',
      icon: 'refresh',
    },
  ],
  howItWorks: {
    heading: 'Edge-to-Platform Telemetry Pipeline',
    subtitle:
      'From serial RS485 equipment terminals to encrypted wireless delivery and automatic store-and-forward recovery.',
    diagramVariant: 'wireless-gateway',
    steps: [
      {
        step: '01',
        title: 'Tap Field Buses & Digital I/O',
        description:
          'Connect up to 4 RS-485 loops, RS-232 serial equipment, and 16 digital I/O signals from meters, PLCs, and field switches.',
      },
      {
        step: '02',
        title: 'Translate Protocols & Encrypt',
        description:
          'Gateway normalizes Modbus and PROFIBUS telemetry into MQTT(S), HTTP(S), or UDP payloads wrapped in TLS and AES-256.',
      },
      {
        step: '03',
        title: 'Transmit or Store Locally (64 GB)',
        description:
          'Streams over Wi-Fi, Ethernet, or optional cellular GPRS; any link interruption buffers data into 64 GB industrial storage automatically.',
      },
      {
        step: '04',
        title: 'Deliver to SCADA / Central Server',
        description:
          'Reconciles buffered history seamlessly on reconnect while supporting zero-downtime FOTA firmware management.',
      },
    ],
  },
  specifications: {
    heading: 'Verified DCN Series Gateway Specifications',
    subtitle:
      'Core interface, storage, security, and protocol specifications for the Emertech Wireless Data Gateway (DCN Series).',
    notice:
      'Specifications below reflect verified Emertech Wireless Data Gateway (DCN Series) engineering documentation.',
    groups: [
      {
        groupTitle: 'Wireless & Network Uplink Interfaces',
        items: [
          {
            parameter: 'Primary Wireless Connectivity',
            value: 'Industrial Wi-Fi (standard), optional BLE 5.0',
            notes: 'High-gain external antenna connection for plant bay coverage',
          },
          {
            parameter: 'Failover & Wired Uplinks',
            value: 'Optional Cellular GPRS + Wired Ethernet',
            notes: 'Provides redundant backhaul paths for critical remote assets',
          },
          {
            parameter: 'Supported Transport Protocols',
            value: 'MQTT(S), HTTP(S), UDP',
            notes: 'Low-latency telemetry streaming to Central Server, Cloud, or SCADA',
          },
        ],
      },
      {
        groupTitle: 'Fieldbus Ports & Industrial I/O',
        items: [
          {
            parameter: 'Serial Fieldbus Ports',
            value: 'Up to 4 × RS-485 ports + 1 × RS-232 port',
            notes: 'Connects multi-drop energy meters, PID panels, and legacy PLCs',
          },
          {
            parameter: 'Digital Inputs / Outputs',
            value: '16 Digital I/O channels',
            notes: 'Monitors dry contacts, limit switches, alarm triggers, and relay states',
          },
          {
            parameter: 'Field Protocol Support',
            value: 'Modbus, PROFIBUS',
            notes: 'Bridges industrial controllers without replacing existing hardware',
          },
        ],
      },
      {
        groupTitle: 'Edge Storage, Security & Lifecycle',
        items: [
          {
            parameter: 'Onboard Store-and-Forward Buffer',
            value: '64 GB industrial-grade local storage',
            notes: 'Retains complete field telemetry during extended network outages',
          },
          {
            parameter: 'Cryptographic Security',
            value: 'TLS, AES-256 encryption & hardware Secure Boot',
            notes: 'Guards device firmware integrity and telemetry tunnels end to end',
          },
          {
            parameter: 'Remote Lifecycle Management',
            value: 'Firmware Updates Over the Air (FOTA)',
            notes: 'Enables remote updates across plant-wide DCN Series gateways',
          },
        ],
      },
    ],
  },
  applications: {
    heading: 'Industrial Gateway Applications',
    subtitle:
      'Engineered to connect legacy serial equipment across distributed plants without trenching or panel rewiring.',
    items: [
      {
        title: 'Plant-Wide Energy Submetering (Clime)',
        sector: 'Utilities & Heavy Manufacturing',
        description:
          'Aggregates RS-485 energy meters across substations and heavy induction feeders into live demand monitoring dashboards.',
      },
      {
        title: 'Long-Range Equipment Telemetry (Herald)',
        sector: 'Multi-Bay Factories & Yards',
        description:
          'Links distributed PLCs, sensors, and machinery switches across wide production floors where Ethernet drops are impractical.',
      },
      {
        title: 'SCADA & Cloud Modernization',
        sector: 'Industrial Process Automation',
        description:
          'Wraps legacy Modbus and PROFIBUS instrumentation in TLS + AES-256 encrypted MQTT(S) streams for modern monitoring platforms.',
      },
      {
        title: 'Outage-Resilient Remote Asset Monitoring',
        sector: 'Continuous Operations & Safety',
        description:
          'Maintains complete 64 GB historical telemetry continuity across Wi-Fi or cellular interruptions with automated store-and-forward sync.',
      },
    ],
    enquiryHeading: 'Connecting Legacy RS485 or Modbus Assets Across Your Plant?',
    enquiryDescription:
      'Share your device count, bus protocols, and plant network layout with our engineering team in Vadodara.',
    enquiryButtonLabel: 'Contact Engineering Team',
  },
};
