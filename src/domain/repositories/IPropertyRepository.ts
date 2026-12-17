import type { FloorPlan, PropertyOverview } from '@/domain/entities/Property';

export interface IPropertyRepository {
  getOverview(): PropertyOverview;
  getFloorPlanById(id: FloorPlan['id']): FloorPlan | undefined;
  saveOverview?(overview: PropertyOverview): Promise<void>;
}
