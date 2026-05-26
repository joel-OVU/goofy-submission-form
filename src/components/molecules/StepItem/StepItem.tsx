import React from 'react';
import { Typography } from '../../atoms/Typography/Typography';

interface StepItemProps {
  number: string;
  title: string;
  description: string;
}

export const StepItem: React.FC<StepItemProps> = ({ number, title, description }) => {
  return (
    <div className="flex items-center gap-6 z-10 relative bg-transparent hover:scale-[1.02] transition-transform duration-200">
      <div className="h-12 w-12 rounded-full bg-[var(--color-primary)] border-2 border-[var(--color-primary-hover)] flex items-center justify-center font-black text-white shrink-0 shadow-md">
        {number}
      </div>
      <div>
        <Typography variant="label" className="text-[var(--color-foreground)] normal-case tracking-normal text-lg font-black leading-tight block">{title}</Typography>
        <Typography variant="body" className="text-[var(--color-brown-light)] font-bold text-sm mt-0.5 block leading-relaxed">{description}</Typography>
      </div>
    </div>
  );
};
