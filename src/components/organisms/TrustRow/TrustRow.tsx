import React from 'react';
import { CONTENT } from '../../../constants/content';
import { Section } from '../../atoms/Section/Section';
import { TrustBadge } from '../../molecules/TrustBadge/TrustBadge';

export const TrustRow: React.FC = () => {
  return (
    <Section id="stats" className="mt-4 md:mt-12">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
        {CONTENT.trustRow.map((item, idx) => (
          <div key={idx} className="w-full">
            <TrustBadge value={item.value} label={item.label} icon={item.icon} />
          </div>
        ))}
      </div>
    </Section>
  );
};
