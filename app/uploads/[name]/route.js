import fs from 'fs/promises';
import path from 'path';
import { UPLOAD_DIR } from '@/lib/store';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const TYPES = {
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  webp: 'image/webp',
  gif: 'image/gif',
  svg: 'image/svg+xml',
  avif: 'image/avif',
};

/* Serves images saved to ./.data/uploads (local / VPS mode). On Vercel, images come from Blob URLs instead. */
export async function GET(_req, { params }) {
  const name = path.basename(params.name);
  const ext = name.split('.').pop().toLowerCase();
  try {
    const buf = await fs.readFile(path.join(UPLOAD_DIR, name));
    return new Response(buf, {
      headers: {
        'Content-Type': TYPES[ext] || 'application/octet-stream',
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    });
  } catch {
    return new Response('Not found', { status: 404 });
  }
}
