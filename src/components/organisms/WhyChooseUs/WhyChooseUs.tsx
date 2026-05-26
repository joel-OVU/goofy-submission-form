import React from 'react';
import { CONTENT } from '../../../constants/content';
import { Section } from '../../atoms/Section/Section';
import { Typography } from '../../atoms/Typography/Typography';
import { Icon } from '../../atoms/Icon/Icon';

export const WhyChooseUs: React.FC = () => {
  return (
    <Section className="h-full">
      <div className="glass-card rounded-[28px] p-8 md:p-10 h-full flex flex-col justify-center bg-[var(--color-card)] border border-[var(--color-foreground)]/10 shadow-sm">
        <Typography variant="h2" className="mb-8 text-[var(--color-foreground)] font-black text-xl sm:text-2xl text-center md:text-left">
          {CONTENT.whyChooseUs.title}
        </Typography>
        <div className="space-y-6">
          {CONTENT.whyChooseUs.items.map((item, idx) => (
            <div key={idx} className="flex items-start gap-4">
              <div className="bg-[var(--color-primary)]/15 p-2 rounded-xl shrink-0 border border-[var(--color-primary)]/20">
                <Icon name="check-circle" size={24} className="text-[var(--color-primary-hover)]" />
              </div>
              <div>
                <Typography variant="label" className="text-[var(--color-foreground)] normal-case tracking-normal text-base font-black leading-tight block">{item.title}</Typography>
                <Typography variant="body" className="text-[var(--color-brown-light)] font-bold text-sm mt-1 block leading-relaxed">{item.description}</Typography>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};
