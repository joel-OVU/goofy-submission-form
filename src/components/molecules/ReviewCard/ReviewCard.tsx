import React from 'react';
import { Typography } from '../../atoms/Typography/Typography';
import { Icon } from '../../atoms/Icon/Icon';

interface ReviewCardProps {
  quote: string;
  author: string;
  label: string;
  initials: string;
}

export const ReviewCard: React.FC<ReviewCardProps> = ({ quote, author, label, initials }) => {
  return (
    <div className="bg-[var(--color-deep-navy)] border border-white/10 rounded-3xl p-8 relative overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <Icon name="quote" size={80} />
      </div>
      <div className="flex gap-1 mb-4 text-[var(--color-secondary)]">
        {[...Array(5)].map((_, i) => (
          <Icon key={i} name="star" size={20} className="fill-[var(--color-secondary)]" />
        ))}
      </div>
      <Typography variant="body" className="text-white mb-6 italic text-lg">
        {quote}
      </Typography>
      <div className="flex items-center gap-4">
        <div className="h-12 w-12 rounded-full bg-[var(--color-secondary)]/30 flex items-center justify-center font-bold text-[var(--color-secondary)]">
          {initials}
        </div>
        <div>
          <Typography variant="label" className="text-white normal-case tracking-normal">{author}</Typography>
          <Typography variant="caption" className="text-[var(--color-on-primary-container)]">{label}</Typography>
        </div>
      </div>
    </div>
  );
};
