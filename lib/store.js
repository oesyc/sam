import fs from 'fs/promises';
import path from 'path';
import { unstable_cache, revalidateTag } from 'next/cache';
import { PROJECTS as DEFAULTS } from './data';

/* Storage:
   - If BLOB_READ_WRITE_TOKEN is set (Vercel Blob), data + images live in Vercel Blob.
   - Otherwise everything lives in ./.data (works locally and on your own VPS). */

const hasBlob = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN);
const DIR = path.join(process.cwd(), '.data');
const FILE = path.join(DIR, 'projects.json');
export const UPLOAD_DIR = path.join(DIR, 'uploads');
const BLOB_PREFIX = 'data/projects-';

const str = (v, d = '') => (typeof v === 'string' ? v : d);
const strs = (v) => (Array.isArray(v) ? v.filter((x) => typeof x === 'string' && x.trim()).map((x) => x.trim()) : []);

export const slugify = (s) =>
  String(s || '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80) || 'project';

export function normalize(p = {}) {
  const title = str(p.title).trim() || 'Untitled project';
  const accent =
    Array.isArray(p.accent) && p.accent.length >= 2
      ? [str(p.accent[0], '#7c3aed'), str(p.accent[1], '#2563eb')]
      : ['#7c3aed', '#2563eb'];

  return {
    slug: slugify(str(p.slug) || title),
    short: str(p.short).trim() || title,
    title,
    subtitle: str(p.subtitle).trim(),
    category: str(p.category).trim(),
    tagline: str(p.tagline).trim(),
    blurb: str(p.blurb).trim() || str(p.tagline).trim(),
    investment: str(p.investment).trim(),
    duration: str(p.duration).trim(),
    durationLabel: str(p.durationLabel).trim() || 'Duration',
    industryLabel: str(p.industryLabel).trim() || 'Industry',
    industry: str(p.industry).trim(),
    aboutTitle: str(p.aboutTitle).trim() || 'About The Platform',
    about: strs(p.about),
    featuresTitle: str(p.featuresTitle).trim() || 'Key Features',
    featuresText: str(p.featuresText).trim(),
    features: (Array.isArray(p.features) ? p.features : [])
      .map((f) => ({ icon: str(f?.icon, 'sparkle'), title: str(f?.title).trim(), text: str(f?.text).trim() }))
      .filter((f) => f.title),
    stack: (Array.isArray(p.stack) ? p.stack : [])
      .map((s) => [str(s?.[0]).trim(), str(s?.[1]).trim()])
      .filter((s) => s[0]),
    ctaTitle: str(p.ctaTitle).trim(),
    ctaText: str(p.ctaText).trim(),
    accent,
    art: ['kanban', 'table', 'flight', 'fleet'].includes(p.art) ? p.art : 'table',
    image: str(p.image).trim() || null,
    images: strs(p.images),
  };
}

function uniqueSlugs(list) {
  const seen = new Set();
  return list.map((p) => {
    let slug = p.slug;
    let i = 2;
    while (seen.has(slug)) slug = `${p.slug}-${i++}`;
    seen.add(slug);
    return { ...p, slug };
  });
}

/* ---------------- raw read / write ---------------- */
async function readRaw() {
  if (hasBlob()) {
    const { list } = await import('@vercel/blob');
    const { blobs } = await list({ prefix: BLOB_PREFIX });
    if (!blobs.length) return null;
    const latest = [...blobs].sort((a, b) => new Date(b.uploadedAt) - new Date(a.uploadedAt))[0];
    const res = await fetch(latest.url, { cache: 'no-store' });
    if (!res.ok) return null;
    return res.json();
  }
  try {
    return JSON.parse(await fs.readFile(FILE, 'utf8'));
  } catch {
    return null;
  }
}

async function writeRaw(list) {
  const body = JSON.stringify(list);
  if (hasBlob()) {
    const { put, list: listBlobs, del } = await import('@vercel/blob');
    const saved = await put(`${BLOB_PREFIX}${Date.now()}.json`, body, {
      access: 'public',
      contentType: 'application/json',
      addRandomSuffix: false,
    });
    const { blobs } = await listBlobs({ prefix: BLOB_PREFIX });
    const old = blobs.filter((b) => b.url !== saved.url).map((b) => b.url);
    if (old.length) await del(old).catch(() => {});
    return;
  }
  if (process.env.VERCEL) {
    throw new Error('Storage is not set up. In Vercel: Storage, Create Blob store, connect it to this project, then redeploy.');
  }
  await fs.mkdir(DIR, { recursive: true });
  await fs.writeFile(FILE, body, 'utf8');
}

/* ---------------- public API ---------------- */
export async function getProjectsFresh() {
  const raw = await readRaw();
  const list = Array.isArray(raw) ? raw : DEFAULTS;
  return uniqueSlugs(list.map(normalize));
}

// the public site reads through a tag cache, so visitors do not hit storage on every request
export const getProjects = unstable_cache(getProjectsFresh, ['projects-v1'], {
  tags: ['projects'],
  revalidate: 3600,
});

export async function saveProjects(input) {
  if (!Array.isArray(input)) throw new Error('Invalid data');
  if (input.length > 60) throw new Error('Too many projects');
  const list = uniqueSlugs(input.map(normalize));
  await writeRaw(list);
  revalidateTag('projects');
  return list;
}

export async function saveImage(file) {
  const ext = (file.name.match(/\.(\w{2,5})$/)?.[1] || 'webp').toLowerCase();
  const base = slugify(file.name.replace(/\.\w+$/, '')) || 'image';
  const name = `${Date.now()}-${base}.${ext}`;

  if (hasBlob()) {
    const { put } = await import('@vercel/blob');
    const blob = await put(`projects/${name}`, file, {
      access: 'public',
      addRandomSuffix: true,
      contentType: file.type,
    });
    return blob.url;
  }
  if (process.env.VERCEL) {
    throw new Error('Storage is not set up. In Vercel: Storage, Create Blob store, connect it to this project, then redeploy.');
  }
  await fs.mkdir(UPLOAD_DIR, { recursive: true });
  await fs.writeFile(path.join(UPLOAD_DIR, name), Buffer.from(await file.arrayBuffer()));
  return `/uploads/${name}`;
}
