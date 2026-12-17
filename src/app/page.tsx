import { PropertyService } from '@/application/services/PropertyService';
import { FilePropertyRepository } from '@/infrastructure/repositories/FilePropertyRepository';
import { TahaProjeSpa } from '@/presentation/components/TahaProjeSpa';

export const dynamic = 'force-dynamic';

export default function HomePage() {
  const repository = new FilePropertyRepository();
  const propertyService = new PropertyService(repository);
  const overview = propertyService.getProjectShowcase();

  return <TahaProjeSpa overview={overview} />;
}
