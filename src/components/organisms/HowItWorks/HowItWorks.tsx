import React from 'react';
import { CONTENT } from '../../../constants/content';
import { Section } from '../../atoms/Section/Section';
import { Typography } from '../../atoms/Typography/Typography';
import { StepItem } from '../../molecules/StepItem/StepItem';

export const HowItWorks: React.FC = () => {
  return (
    <Section id="how-it-works" className="mt-8 md:mt-16">
      <Typography variant="h2" className="mb-8 md:mb-12 text-[var(--color-foreground)] font-black text-xl sm:text-2xl md:text-3xl text-center">
        {CONTENT.howItWorks.title}
      </Typography>
      <div className="flex flex-col md:flex-row gap-8 md:gap-6 relative">
        <div className="absolute left-[23px] md:hidden top-4 bottom-4 w-0.5 bg-[var(--color-primary)]/30 z-0"></div>
        {CONTENT.howItWorks.steps.map((step, idx) => (
          <div key={idx} className="flex-1">
            <StepItem number={step.number} title={step.title} description={step.description} />
          </div>
        ))}
      </div>
    </Section>
  );
};
