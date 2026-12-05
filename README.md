# Ahtasham Akhtar: 3D Portfolio + Admin

Next.js 14 (App Router) + React Three Fiber. Scroll-driven 3D site with an admin panel to add projects and images.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

- Site:  http://localhost:3000
- Admin: http://localhost:3000/admin   (login from `.env.local`)

Locally, projects are saved to `./.data/projects.json` and images to `./.data/uploads`. No setup needed.

## Admin login

Set in `.env.local` (already filled in) and in Vercel > Settings > Environment Variables:

```
ADMIN_EMAIL=asad@gmail.com
ADMIN_PASSWORD=Admin1212!
SESSION_SECRET=<any long random string>
```

Never commit `.env.local` (it is in `.gitignore`).

## Deploy on Vercel (with working admin + image uploads)

Vercel's disk is read-only, so saved data and images go to **Vercel Blob** (Vercel's file storage, no separate database).

1. Push this folder to GitHub, import it in Vercel.
2. Project > **Settings > Environment Variables**: add `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `SESSION_SECRET`.
3. Project > **Storage > Create > Blob**, connect it to the project. Vercel adds `BLOB_READ_WRITE_TOKEN` by itself.
4. **Redeploy** once. Then open `/admin` on your live domain.

If you host on your own VPS (`npm run build && npm start`), skip step 3: it uses the `.data` folder.

## Content

- **Projects**: add / edit / delete / reorder in `/admin`. The 4 starter projects are loaded the first time.
- **Everything else** (name, services, stack, contact details): `lib/data.js`
  - `CONTACT`: put your real email / WhatsApp / GitHub / LinkedIn.
  - `STATS`: your real numbers.

## 3D scene

`components/Scene.jsx`: the `KEYS` array at the top controls where the glowing core sits and its colour per section.
