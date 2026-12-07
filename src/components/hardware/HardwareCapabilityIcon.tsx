import React from 'react';
import {
  Database,
  FileCheck2,
  FileSpreadsheet,
  Flame,
  HardDrive,
  Lock,
  Monitor,
  Network,
  RefreshCw,
  Server,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  Users,
  Wifi,
} from 'lucide-react';
import { HardwareIconName } from '../../data/hardware-pages';

interface HardwareCapabilityIconProps {
  name: HardwareIconName;
  className?: string;
}

/**
 * Shared icon renderer for hardware capability cards and technical sections.
 */
export function HardwareCapabilityIcon({
  name,
  className = 'w-5 h-5',
}: HardwareCapabilityIconProps) {
  switch (name) {
    case 'sliders':
      return <SlidersHorizontal className={className} />;
    case 'lock':
      return <Lock className={className} />;
    case 'shield':
      return <ShieldCheck className={className} />;
    case 'shieldAlert':
      return <ShieldAlert className={className} />;
    case 'flame':
      return <Flame className={className} />;
    case 'database':
      return <Database className={className} />;
    case 'fileCheck':
      return <FileCheck2 className={className} />;
    case 'fileSpreadsheet':
      return <FileSpreadsheet className={className} />;
    case 'server':
      return <Server className={className} />;
    case 'network':
      return <Network className={className} />;
    case 'users':
      return <Users className={className} />;
    case 'monitor':
      return <Monitor className={className} />;
    case 'refresh':
      return <RefreshCw className={className} />;
    case 'hardDrive':
      return <HardDrive className={className} />;
    case 'wifi':
      return <Wifi className={className} />;
  }
}
