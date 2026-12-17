'use client';

import type { PropertyOverview } from '@/domain/entities/Property';
import { useSmoothScroll } from '@/presentation/hooks/useSmoothScroll';
import { Navbar } from '@/presentation/components/Navbar';
import { HeroSection } from '@/presentation/components/HeroSection';
import { AboutSection } from '@/presentation/components/AboutSection';
import { OverviewMetricsSection } from '@/presentation/components/OverviewMetricsSection';
import { FeaturesSection } from '@/presentation/components/FeaturesSection';
import { FloorPlansSection } from '@/presentation/components/FloorPlansSection';
import { GallerySection } from '@/presentation/components/GallerySection';
import { FaqSection } from '@/presentation/components/FaqSection';
import { ContactFooterSection } from '@/presentation/components/ContactFooterSection';

interface TahaProjeSpaProps {
  overview: PropertyOverview;
}

export function TahaProjeSpa({ overview }: TahaProjeSpaProps) {
  const { scrollToSection } = useSmoothScroll();

  return (
    <div className="min-vh-100 d-flex flex-column">
      <Navbar
        brandName={overview.brandName}
        phoneHref={overview.contactInfo.phoneHref}
        onNavigate={scrollToSection}
      />

      <main className="flex-grow-1">
        <HeroSection
          projectName={overview.projectName}
          headline={overview.heroHeadline}
          subheadline={overview.heroSubheadline}
          slides={overview.heroSlides}
          onExplore={() => scrollToSection('about')}
        />

        <AboutSection about={overview.about} />

        <OverviewMetricsSection
          overview={overview}
          metrics={overview.metrics}
          onNavigateFloorPlans={() => scrollToSection('floor-plans')}
          onNavigateContact={() => scrollToSection('contact')}
        />

        <FeaturesSection features={overview.features} />

        <FloorPlansSection floorPlans={overview.floorPlans} />

        <GallerySection items={overview.gallery} />

        <FaqSection faqs={overview.faqs} />

        <ContactFooterSection overview={overview} />
      </main>
    </div>
  );
}
