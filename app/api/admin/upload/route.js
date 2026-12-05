import { NextResponse } from 'next/server';
import { isAdmin } from '@/lib/auth';
import { saveImage } from '@/lib/store';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MAX = 4.4 * 1024 * 1024; // Vercel functions accept ~4.5 MB bodies

export async function POST(req) {
  if (!isAdmin()) return NextResponse.json({ error: 'Not logged in' }, { status: 401 });
  try {
    const form = await req.formData();
    const file = form.get('file');
    if (!file || typeof file === 'string') return NextResponse.json({ error: 'No file' }, { status: 400 });
    if (!file.type.startsWith('image/')) return NextResponse.json({ error: 'Only images are allowed' }, { status: 400 });
    if (file.size > MAX) return NextResponse.json({ error: 'Image is too large (max 4 MB)' }, { status: 413 });
    const url = await saveImage(file);
    return NextResponse.json({ url });
  } catch (e) {
    return NextResponse.json({ error: e.message || 'Upload failed' }, { status: 500 });
  }
}
