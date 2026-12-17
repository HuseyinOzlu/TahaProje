import fs from 'fs';
import path from 'path';
import { FilePropertyRepository } from '@/infrastructure/repositories/FilePropertyRepository';
import { isAdminAuthenticated } from '@/infrastructure/security/AdminAuth';
import { AdminLoginForm } from '@/presentation/components/AdminLoginForm';
import { AdminDashboard } from '@/presentation/components/AdminDashboard';

export const dynamic = 'force-dynamic';

function listPublicImages(): string[] {
  const result: string[] = [];
  const dirs = [
    { dir: path.join(process.cwd(), 'public', 'images'), prefix: '/images/' },
    { dir: path.join(process.cwd(), 'public', 'uploads'), prefix: '/uploads/' },
  ];

  for (const { dir, prefix } of dirs) {
    if (!fs.existsSync(dir)) continue;
    const files = fs.readdirSync(dir);
    for (const file of files) {
      if (/\.(jpe?g|png|webp)$/i.test(file)) {
        result.push(`${prefix}${file}`);
      }
    }
  }
  return result;
}

export default async function AdminPage() {
  const authenticated = await isAdminAuthenticated();

  if (!authenticated) {
    return <AdminLoginForm />;
  }

  const repository = new FilePropertyRepository();
  const data = repository.getOverview();
  const images = listPublicImages();

  return <AdminDashboard initialData={data} initialImages={images} />;
}
