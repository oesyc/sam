import { redirect } from 'next/navigation';
import { isAdmin } from '@/lib/auth';
import LoginForm from '@/components/admin/LoginForm';

export const dynamic = 'force-dynamic';

export default function LoginPage() {
  if (isAdmin()) redirect('/admin');
  return <LoginForm />;
}
