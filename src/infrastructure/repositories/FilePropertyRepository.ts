import fs from 'fs';
import path from 'path';
import type { FloorPlan, PropertyOverview } from '@/domain/entities/Property';
import type { IPropertyRepository } from '@/domain/repositories/IPropertyRepository';
import { DEFAULT_PROPERTY_OVERVIEW } from '@/infrastructure/repositories/StaticPropertyRepository';

const DATA_DIR = path.join(process.cwd(), 'data');
const CONTENT_FILE = path.join(DATA_DIR, 'site-content.json');

export class FilePropertyRepository implements IPropertyRepository {
  getOverview(): PropertyOverview {
    try {
      if (!fs.existsSync(CONTENT_FILE)) {
        return DEFAULT_PROPERTY_OVERVIEW;
      }
      const raw = fs.readFileSync(CONTENT_FILE, 'utf-8');
      const parsed = JSON.parse(raw) as Partial<PropertyOverview>;
      return {
        ...DEFAULT_PROPERTY_OVERVIEW,
        ...parsed,
        parcelInfo: {
          ...DEFAULT_PROPERTY_OVERVIEW.parcelInfo,
          ...(parsed.parcelInfo ?? {}),
        },
        contactInfo: {
          ...DEFAULT_PROPERTY_OVERVIEW.contactInfo,
          ...(parsed.contactInfo ?? {}),
        },
        about: {
          ...DEFAULT_PROPERTY_OVERVIEW.about,
          ...(parsed.about ?? {}),
        },
      };
    } catch {
      return DEFAULT_PROPERTY_OVERVIEW;
    }
  }

  getFloorPlanById(id: FloorPlan['id']): FloorPlan | undefined {
    return this.getOverview().floorPlans.find((plan) => plan.id === id);
  }

  async saveOverview(overview: PropertyOverview): Promise<void> {
    await fs.promises.mkdir(DATA_DIR, { recursive: true });
    const tempFile = `${CONTENT_FILE}.tmp`;
    await fs.promises.writeFile(tempFile, JSON.stringify(overview, null, 2), 'utf-8');
    await fs.promises.rename(tempFile, CONTENT_FILE);
  }
}
