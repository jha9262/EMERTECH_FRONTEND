import React from 'react';
import { HardwareDetailTemplate } from '../components/hardware/HardwareDetailTemplate';
import { WIRELESS_DATA_GATEWAY_PAGE } from '../data/hardware-pages';

interface WirelessDataGatewayPageProps {
  onNavigate: (path: string) => void;
}

export function WirelessDataGatewayPage({ onNavigate }: WirelessDataGatewayPageProps) {
  return (
    <HardwareDetailTemplate
      product={WIRELESS_DATA_GATEWAY_PAGE}
      onNavigate={onNavigate}
    />
  );
}
