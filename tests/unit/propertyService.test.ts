import { describe, expect, it } from 'vitest';
import { PropertyService } from '@/application/services/PropertyService';
import { StaticPropertyRepository } from '@/infrastructure/repositories/StaticPropertyRepository';

describe('PropertyService', () => {
  const service = new PropertyService(new StaticPropertyRepository());

  it('returns Taha Proje overview with contact and architectural details', () => {
    const overview = service.getProjectShowcase();

    expect(overview.brandName).toBe('TAHA PROJE');
    expect(overview.contactInfo.address).toBe('Yeşiltepe mah. 8892 sk. no 21 Eskişehir');
    expect(overview.contactInfo.phoneDisplay).toBe('+90 537 425 08 80');
    expect(overview.heroSlides).toHaveLength(3);
    expect(overview.floorPlans).toHaveLength(3);
    expect(overview.gallery).toHaveLength(4);
  });

  it('retrieves specific floor plans by ID', () => {
    const d1 = service.getFloorPlan('d1');
    const d2 = service.getFloorPlan('d2');
    const roof = service.getFloorPlan('catikati');

    expect(d1?.totalArea).toBe('105.00 m²');
    expect(d2?.totalArea).toBe('105.00 m²');
    expect(roof?.layoutType).toBe('Dubleks Planlama');
  });
});
