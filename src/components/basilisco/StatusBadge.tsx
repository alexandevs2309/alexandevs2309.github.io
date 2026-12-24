import React from 'react';
import type { CapabilityState } from '../../data/project';

const LABELS: Record<CapabilityState, string> = {
  estable: 'Estable · v0.4',
  experimental: 'Experimental · 0.8.x',
  'no-certificado': 'No certificado',
};

export default function StatusBadge({ state }: { state: CapabilityState }) {
  const cls =
    state === 'estable'
      ? 'badge-stable'
      : state === 'experimental'
        ? 'badge-experimental'
        : 'badge-deprecated';
  return <span className={cls}>{LABELS[state]}</span>;
}
