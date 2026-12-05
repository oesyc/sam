import { redirect } from 'next/navigation';
import { isAdmin } from '@/lib/auth';
import { getProjectsFresh } from '@/lib/store';
import AdminPanel from '@/components/admin/AdminPanel';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  if (!isAdmin()) redirect('/admin/login');
  let projects = [];
  let loadError = '';
  try {
    projects = await getProjectsFresh();
  } catch (e) {
    loadError = e.message || 'Could not load projects';
  }
  return <AdminPanel initial={projects} loadError={loadError} />;
}
