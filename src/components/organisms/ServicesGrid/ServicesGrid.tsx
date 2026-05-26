import React from 'react';
import { CONTENT } from '../../../constants/content';
import { Section } from '../../atoms/Section/Section';
import { Typography } from '../../atoms/Typography/Typography';
import { ServiceCard } from '../../molecules/ServiceCard/ServiceCard';

export const ServicesGrid: React.FC = () => {
  return (
    <Section id="services" className="mt-8 md:mt-16">
      <div className="flex items-center gap-2 mb-6 md:mb-10 pl-4 border-l-4 border-[var(--color-primary)]">
        <Typography variant="h2" className="text-[var(--color-foreground)] font-black text-xl sm:text-2xl md:text-3xl">
          Notice Board Highlights
        </Typography>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {CONTENT.services.map((service, idx) => (
          <ServiceCard key={idx} title={service.title} icon={service.icon} />
        ))}
      </div>
    </Section>
  );
};
