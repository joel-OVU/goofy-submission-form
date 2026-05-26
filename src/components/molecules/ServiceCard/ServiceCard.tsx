import React from 'react';
import { Typography } from '../../atoms/Typography/Typography';
import { Icon } from '../../atoms/Icon/Icon';

interface ServiceCardProps {
  title: string;
  icon: string;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ title, icon }) => {
  return (
    <div className="glass-card p-5 rounded-2xl border-l-4 border-[var(--color-primary)] hover:bg-[var(--color-primary)]/5 transition-all cursor-pointer group hover:shadow-md hover:scale-[1.03] duration-250">
      <Icon name={icon} className="text-[var(--color-primary-hover)] mb-4 group-hover:scale-110 transition-transform duration-250 block" size={32} />
      <Typography variant="label" className="text-[var(--color-foreground)] normal-case tracking-normal font-black text-sm block leading-tight">
        {title}
      </Typography>
    </div>
  );
};
