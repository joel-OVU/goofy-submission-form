import React from 'react';
import { CONTENT } from '../../../constants/content';
import { Typography } from '../../atoms/Typography/Typography';

export const Navbar: React.FC = () => {
  return (
    <header className="bg-[var(--color-card)]/90 backdrop-blur-md sticky top-0 z-50 flex justify-between items-center px-[var(--spacing-margin-mobile)] h-16 w-full border-b-2 border-dashed border-[var(--color-foreground)]/12 shadow-sm">
      <div className="flex items-center gap-2">
        <span className="text-2xl" role="img" aria-label="leaf">🍃</span>
        <Typography variant="h4" className="text-[var(--color-foreground)] font-black tracking-tight text-base sm:text-lg">
          {CONTENT.company.name}
        </Typography>
      </div>
      <a 
        href="#run-test" 
        className="text-xs font-black uppercase tracking-wider text-[var(--color-primary-hover)] bg-[var(--color-primary)]/15 border-2 border-[var(--color-primary)]/30 px-4 py-2 rounded-full hover:bg-[var(--color-primary)]/25 transition-all active-scale duration-150"
      >
        🌿 Run Test
      </a>
    </header>
  );
};
