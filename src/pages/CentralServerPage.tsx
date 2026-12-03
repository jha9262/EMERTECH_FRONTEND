import React from 'react';
import { HardwareDetailTemplate } from '../components/hardware/HardwareDetailTemplate';
import { CENTRAL_SERVER_PAGE } from '../data/hardware-pages';

interface CentralServerPageProps {
  onNavigate: (path: string) => void;
}

export function CentralServerPage({ onNavigate }: CentralServerPageProps) {
  return (
    <HardwareDetailTemplate
      product={CENTRAL_SERVER_PAGE}
      onNavigate={onNavigate}
    />
  );
}
