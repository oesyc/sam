// Runs automatically before `npm run dev` / `npm run build`.
// If you extracted a new zip over an old folder, the old app/page.jsx and app/projects/ are left behind
// and clash with the new app/(site)/ pages (no 3D background, no scroll effect). This removes them.
import fs from 'node:fs';

if (fs.existsSync('app/(site)/page.jsx')) {
  const stale = ['app/page.jsx', 'app/projects'].filter((p) => fs.existsSync(p));
  if (stale.length) {
    for (const p of stale) fs.rmSync(p, { recursive: true, force: true });
    fs.rmSync('.next', { recursive: true, force: true }); // drop the stale build cache too
    console.log(`[cleanup] removed old files: ${stale.join(', ')}`);
  }
}
