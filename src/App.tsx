import { LandingLayout } from './components/templates/LandingLayout/LandingLayout';
import { HeroInteractive } from './components/organisms/HeroInteractive/HeroInteractive';
import { TrustRow } from './components/organisms/TrustRow/TrustRow';
import { ServicesGrid } from './components/organisms/ServicesGrid/ServicesGrid';
import { WhyChooseUs } from './components/organisms/WhyChooseUs/WhyChooseUs';
import { ReviewCarousel } from './components/organisms/ReviewCarousel/ReviewCarousel';
import { HowItWorks } from './components/organisms/HowItWorks/HowItWorks';
import { siteFeatures } from './config/siteFeatures';

function App() {
  return (
    <LandingLayout>
      <HeroInteractive />
      <TrustRow />
      <ServicesGrid />
      <div className="mb-16 md:mb-24 mt-12 md:mt-20">
        <WhyChooseUs />
      </div>
      <HowItWorks />
      {siteFeatures.reviewsSection && <ReviewCarousel />}
    </LandingLayout>
  );
}

export default App;
