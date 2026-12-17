import { describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StaticPropertyRepository } from '@/infrastructure/repositories/StaticPropertyRepository';
import { HeroSection } from '@/presentation/components/HeroSection';
import { AboutSection } from '@/presentation/components/AboutSection';
import { FloorPlansSection } from '@/presentation/components/FloorPlansSection';
import { FaqSection } from '@/presentation/components/FaqSection';
import { ContactFooterSection } from '@/presentation/components/ContactFooterSection';

const overview = new StaticPropertyRepository().getOverview();

describe('Presentation Components', () => {
  it('renders HeroSection without faded marquee text and supports slide navigation', () => {
    const onExplore = vi.fn();
    const { container } = render(
      <HeroSection
        projectName={overview.projectName}
        headline={overview.heroHeadline}
        subheadline={overview.heroSubheadline}
        slides={overview.heroSlides}
        onExplore={onExplore}
      />
    );

    expect(container.querySelector('.hero-marquee-wrapper')).toBeNull();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(overview.heroHeadline);

    fireEvent.click(screen.getByRole('button', { name: 'Sonraki görsel' }));
    expect(screen.getByText('02')).toBeInTheDocument();
  });

  it('renders Biz Kimiz (AboutSection) with pillars', () => {
    render(<AboutSection about={overview.about} />);

    expect(screen.getByText('Biz Kimiz')).toBeInTheDocument();
    expect(screen.getByText(overview.about.title)).toBeInTheDocument();
    expect(screen.getByText('Butik & Özgün Mimari')).toBeInTheDocument();
  });

  it('switches floor plans without rendering an inquiry request button', () => {
    render(<FloorPlansSection floorPlans={overview.floorPlans} />);

    expect(screen.getByText('D1 Daire Tipi (2+1)')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Bilgi Al/i })).toBeNull();

    fireEvent.click(screen.getByRole('tab', { name: 'D2 (2+1)' }));
    expect(screen.getByText('D2 Daire Tipi (2+1)')).toBeInTheDocument();
  });

  it('toggles FAQ accordion items', () => {
    render(<FaqSection faqs={overview.faqs} />);

    const secondQuestion = screen.getByRole('button', {
      name: /Bina konumu ve cephe özellikleri nedir\?/i,
    });
    fireEvent.click(secondQuestion);
    expect(screen.getByText(/çift cepheden kesintisiz doğal ışık/i)).toBeInTheDocument();
  });

  it('renders direct phone link and Eskisehir address without email form', () => {
    render(<ContactFooterSection overview={overview} />);

    expect(screen.getAllByText('Yeşiltepe mah. 8892 sk. no 21 Eskişehir').length).toBeGreaterThan(0);
    const phoneLinks = screen.getAllByRole('link', { name: /\+90 537 425 08 80/i });
    expect(phoneLinks.length).toBeGreaterThanOrEqual(2);
    phoneLinks.forEach((link) => expect(link).toHaveAttribute('href', 'tel:+905374250880'));
    expect(screen.queryByRole('textbox', { name: /E-Posta/i })).toBeNull();
  });
});
