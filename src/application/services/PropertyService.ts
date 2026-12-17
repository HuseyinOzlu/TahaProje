import type { FloorPlan, PropertyOverview } from '@/domain/entities/Property';
import type { IPropertyRepository } from '@/domain/repositories/IPropertyRepository';

export class PropertyService {
  constructor(private readonly repository: IPropertyRepository) {}

  getProjectShowcase(): PropertyOverview {
    return this.repository.getOverview();
  }

  getFloorPlan(id: FloorPlan['id']): FloorPlan | undefined {
    return this.repository.getFloorPlanById(id);
  }
}
