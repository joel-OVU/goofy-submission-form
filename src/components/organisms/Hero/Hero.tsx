import React from 'react';
import { CONTENT } from '../../../constants/content';
import { Section } from '../../atoms/Section/Section';
import { Typography } from '../../atoms/Typography/Typography';
import { Button } from '../../atoms/Button/Button';
import { Icon } from '../../atoms/Icon/Icon';
import logo from '../../../assets/FeeneyPlumbingLogo.png';
import showerImage from '../../../assets/PremiumBathroomRenovation.png';
import { siteFeatures } from '../../../config/siteFeatures';

export const Hero: React.FC = () => {
  return (
    <Section className="pt-8 md:pt-16 !px-0 md:!px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="text-center lg:text-left px-[var(--spacing-margin-mobile)] md:px-0">
          <div className="flex justify-center lg:justify-start mb-8">
            <img alt="Feeney Plumbing Logo" className="h-40 md:h-48 w-auto object-contain" src={logo} />
          </div>
          <Typography variant="h1" className="text-white mb-6">
            {CONTENT.hero.title}
          </Typography>
          <Typography variant="body" className="text-[var(--color-on-primary-container)] mb-6 text-lg max-w-xl mx-auto lg:mx-0">
            {CONTENT.hero.subtitle}
          </Typography>
          <div className="flex justify-center lg:justify-start mb-8 md:mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm md:text-base text-white">
              <Icon name="map-pin" size={18} className="text-[var(--color-secondary)]" />
              <span>Serving {CONTENT.company.areaCovered}</span>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Button href={`tel:${CONTENT.company.phone}`} variant="primary">
              <Icon name="phone" size={20} />
              Call Now
            </Button>
            {siteFeatures.quoteCta ? (
              <Button href="#quote" variant="white">
                <Icon name="file-text" size={20} />
                Request Quote
              </Button>
            ) : siteFeatures.phoneOnlyMode ? (
              <Button href={`tel:${CONTENT.company.phone}`} variant="white">
                <Icon name="phone-call" size={20} />
                Call For Free Estimate
              </Button>
            ) : null}
          </div>
        </div>
        <div className="hidden lg:block relative rounded-3xl overflow-hidden shadow-2xl shadow-[var(--color-secondary)]/10 h-full min-h-[500px]">
          <img alt="Premium Bathroom Renovation" className="absolute inset-0 w-full h-full object-cover" src={showerImage} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
        </div>
      </div>
    </Section>
  );
};
