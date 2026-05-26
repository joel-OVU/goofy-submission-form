import React from 'react';
import { CONTENT } from '../../../constants/content';
import { Section } from '../../atoms/Section/Section';
import { Typography } from '../../atoms/Typography/Typography';
import { Icon } from '../../atoms/Icon/Icon';

export const ReviewCarousel: React.FC = () => {
  // Duplicate reviews to create a seamless marquee loop
  const duplicatedReviews = [...CONTENT.checkatradeReviews, ...CONTENT.checkatradeReviews, ...CONTENT.checkatradeReviews];

  return (
    <Section id="reviews" className="py-12 md:py-20 overflow-hidden !px-0">
      <div className="text-center px-[var(--spacing-margin-mobile)] md:px-8 lg:px-12 mb-8 md:mb-12">
        <Typography variant="h2" className="text-[var(--color-foreground)] font-black text-xl sm:text-2xl md:text-3xl">
          Town Hall Stamp Cards &amp; Feedback
        </Typography>
        <Typography variant="body" className="text-[var(--color-brown-light)] font-bold mt-2 text-sm sm:text-base">
          Read what our fellow villagers have to say about running the test.
        </Typography>
      </div>
      
      <div className="relative w-full overflow-hidden flex items-center">
        {/* Fade gradients on the sides */}
        <div className="absolute left-0 top-0 bottom-0 w-8 md:w-32 bg-gradient-to-r from-[var(--color-background)] to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-8 md:w-32 bg-gradient-to-l from-[var(--color-background)] to-transparent z-10 pointer-events-none"></div>
        
        <div className="flex w-max animate-marquee gap-6 px-6 cursor-default">
          {duplicatedReviews.map((review, idx) => (
            <div 
              key={idx} 
              className="glass-card rounded-[24px] p-6 md:p-8 border border-[var(--color-foreground)]/10 w-[85vw] sm:w-[400px] md:w-[450px] shrink-0 flex flex-col justify-between bg-[var(--color-card)] shadow-sm hover:scale-[1.02] transition-transform duration-300"
            >
              <div>
                <div className="flex gap-1 mb-4 text-[var(--color-primary-hover)]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Icon key={i} name="star" size={20} className="fill-current" />
                  ))}
                </div>
                <Typography variant="body" className="text-[var(--color-foreground)] italic font-semibold mb-6 leading-relaxed">
                  {review.quote}
                </Typography>
              </div>
              <div>
                <Typography variant="label" className="text-[var(--color-primary-hover)] uppercase tracking-wider font-black mb-1 block">
                  {review.author}
                </Typography>
                <div className="flex items-center gap-2 text-[var(--color-brown-light)] text-sm font-bold">
                  <Icon name="map-pin" size={14} />
                  {review.location}
                  <span className="mx-2">•</span>
                  <span className="font-extrabold text-[var(--color-primary-hover)] bg-[var(--color-primary)]/15 border border-[var(--color-primary)]/30 px-2 py-0.5 rounded-full text-xs">
                    {review.rating}/10
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};
