import { NextResponse } from 'next/server';
import { isAdmin } from '@/lib/auth';
import { getProjectsFresh, saveProjects } from '@/lib/store';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const deny = () => NextResponse.json({ error: 'Not logged in' }, { status: 401 });

export async function GET() {
  if (!isAdmin()) return deny();
  try {
    return NextResponse.json(await getProjectsFresh());
  } catch (e) {
    return NextResponse.json({ error: e.message || 'Could not load' }, { status: 500 });
  }
}

export async function PUT(req) {
  if (!isAdmin()) return deny();
  try {
    const body = await req.json();
    return NextResponse.json(await saveProjects(body));
  } catch (e) {
    return NextResponse.json({ error: e.message || 'Could not save' }, { status: 500 });
  }
}
