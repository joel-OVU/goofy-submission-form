import React from 'react';
import { CONTENT } from '../../../constants/content';
import { Button } from '../../atoms/Button/Button';
import { Icon } from '../../atoms/Icon/Icon';
import { siteFeatures } from '../../../config/siteFeatures';

export const BottomCTA: React.FC = () => {
  if (!siteFeatures.stickyMobileCta) return null;

  return (
    <nav className="fixed bottom-0 left-0 w-full bg-[var(--color-deep-navy)]/95 backdrop-blur-md border-t border-white/10 p-[var(--spacing-margin-mobile)] z-50 md:hidden pb-safe shadow-[0_-10px_20px_rgba(0,0,0,0.3)]">
      <div className="flex gap-4 max-w-lg mx-auto">
        <Button href={`tel:${CONTENT.company.phone}`} variant="primary" fullWidth className="flex-1">
          <Icon name="phone" size={20} />
          Call Now
        </Button>
        {(!siteFeatures.phoneOnlyMode && siteFeatures.quoteCta) && (
          <Button href="#quote" variant="white" fullWidth className="flex-1">
            <Icon name="file-text" size={20} />
            Quote
          </Button>
        )}
      </div>
    </nav>
  );
};
