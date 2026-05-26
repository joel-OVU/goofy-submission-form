import React from 'react';
import { Navbar } from '../../organisms/Navbar/Navbar';
import { Footer } from '../../organisms/Footer/Footer';
import { BottomCTA } from '../../organisms/BottomCTA/BottomCTA';
import { PreviewOverlay } from '../../atoms/PreviewOverlay/PreviewOverlay';
import { siteFeatures } from '../../../config/siteFeatures';

interface LandingLayoutProps {
  children: React.ReactNode;
}

export const LandingLayout: React.FC<LandingLayoutProps> = ({ children }) => {
  return (
    <div className={`font-sans overflow-x-hidden min-h-[100dvh] flex flex-col bg-[var(--color-background)] ${siteFeatures.previewMode ? 'pt-9 sm:pt-10' : ''}`}>
      {siteFeatures.previewMode && <PreviewOverlay />}
      <Navbar />
      <main className="max-w-[var(--spacing-max-width)] mx-auto w-full flex-grow pb-32">
        {children}
      </main>
      <Footer />
      <BottomCTA />
    </div>
  );
};
