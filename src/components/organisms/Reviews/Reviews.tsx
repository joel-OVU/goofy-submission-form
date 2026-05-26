import React from 'react';
import { CONTENT } from '../../../constants/content';
import { Section } from '../../atoms/Section/Section';
import { ReviewCard } from '../../molecules/ReviewCard/ReviewCard';

export const Reviews: React.FC = () => {
  return (
    <Section className="py-12 md:py-20">
      <div className="max-w-4xl mx-auto">
        <ReviewCard 
          quote={CONTENT.reviews.quote}
          author={CONTENT.reviews.author}
          label={CONTENT.reviews.label}
          initials={CONTENT.reviews.initials}
        />
      </div>
    </Section>
  );
};
