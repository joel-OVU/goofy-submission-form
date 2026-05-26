import React from 'react';
import { Typography } from '../../atoms/Typography/Typography';
import { Icon } from '../../atoms/Icon/Icon';

interface TrustBadgeProps {
  value: string;
  label: string;
  icon: string;
}

export const TrustBadge: React.FC<TrustBadgeProps> = ({ value, label, icon }) => {
  return (
    <div className="flex-shrink-0 glass-card px-4 py-3.5 rounded-2xl flex items-center gap-3 bg-[var(--color-card)] border border-[var(--color-foreground)]/10 shadow-sm hover:scale-[1.02] transition-transform duration-200">
      <Icon name={icon} className="text-[var(--color-primary-hover)]" size={24} />
      <div>
        <Typography variant="label" className="text-[var(--color-foreground)] normal-case tracking-normal font-black text-sm block leading-tight">{value}</Typography>
        <Typography variant="caption" className="text-[var(--color-brown-light)] normal-case font-bold tracking-normal text-[11px] block mt-0.5 leading-tight">{label}</Typography>
      </div>
    </div>
  );
};
