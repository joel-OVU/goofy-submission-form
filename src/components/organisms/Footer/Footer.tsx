import React from 'react';
import { CONTENT } from '../../../constants/content';
import { Typography } from '../../atoms/Typography/Typography';

export const Footer: React.FC = () => {
  const companySlug = CONTENT.company.name.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');

  return (
    <footer className="w-full px-[var(--spacing-margin-mobile)] pt-[var(--spacing-section-padding-sm)] pb-12 flex flex-col items-center text-center bg-[var(--color-card)] border-t-2 border-dashed border-[var(--color-foreground)]/12">
      <div className="flex items-center gap-2 mb-4 justify-center">
        <span className="text-2xl" role="img" aria-label="home">🏡</span>
        <Typography variant="h3" className="font-black text-[var(--color-foreground)] uppercase text-lg sm:text-xl">
          {CONTENT.company.name}
        </Typography>
      </div>
      <div className="flex gap-6 mb-8 flex-wrap justify-center font-bold text-sm">
        {CONTENT.links.map((link, idx) => {
          return (
            <a key={idx} className="text-[var(--color-brown-light)] hover:text-[var(--color-foreground)] transition-colors text-base font-sans" href={link.href}>
              {link.label}
            </a>
          );
        })}
      </div>
      <div className="mt-4 flex flex-col items-center gap-1.5">
        <Typography variant="caption" className="text-[var(--color-brown-light)] max-w-sm normal-case tracking-normal font-semibold">
          {CONTENT.company.copyright}
        </Typography>
        <Typography variant="caption" className="text-[var(--color-brown-light)]/60 normal-case tracking-normal text-[10px] flex items-center gap-1">
          Built by{' '}
          <a 
            href={`https://ovu.digital?utm_source=${companySlug}&utm_medium=referral&utm_campaign=built_by_ovu`}
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-[var(--color-primary-hover)] hover:underline hover:text-[var(--color-foreground)] transition-all font-bold"
          >
            OVU
          </a>
        </Typography>
      </div>
    </footer>
  );
};
