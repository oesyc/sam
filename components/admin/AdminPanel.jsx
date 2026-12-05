'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ICON_NAMES } from '@/components/Icon';

const ARTS = [
  ['table', 'Table / dashboard'],
  ['kanban', 'Kanban board'],
  ['flight', 'Booking / list'],
  ['fleet', 'Sidebar + stats'],
];

const slugify = (s) =>
  String(s || '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80) || 'project';

const blank = () => ({
  slug: '',
  short: '',
  title: '',
  subtitle: '',
  category: '',
  tagline: '',
  blurb: '',
  investment: '',
  duration: '',
  durationLabel: 'Duration',
  industryLabel: 'Industry',
  industry: '',
  aboutTitle: 'About The Platform',
  aboutText: '',
  featuresTitle: 'Key Features',
  featuresText: '',
  features: [{ icon: 'zap', title: '', text: '' }],
  stack: [],
  ctaTitle: '',
  ctaText: '',
  accent: ['#7c3aed', '#2563eb'],
  art: 'table',
  image: null,
  images: [],
});

/* shrink big photos in the browser so uploads stay small and fast */
async function shrink(file, max = 1800) {
  try {
    if (!file.type.startsWith('image/') || /svg|gif/.test(file.type)) return file;
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, max / Math.max(bmp.width, bmp.height));
    const c = document.createElement('canvas');
    c.width = Math.round(bmp.width * scale);
    c.height = Math.round(bmp.height * scale);
    c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
    const blob = await new Promise((r) => c.toBlob(r, 'image/webp', 0.86));
    if (!blob) return file;
    return new File([blob], `${file.name.replace(/\.\w+$/, '')}.webp`, { type: 'image/webp' });
  } catch {
    return file;
  }
}

async function upload(file) {
  const f = await shrink(file);
  const fd = new FormData();
  fd.append('file', f);
  const res = await fetch('/api/admin/upload', { method: 'POST', body: fd });
  const j = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(j.error || 'Upload failed');
  return j.url;
}

function Field({ label, wide, hint, children }) {
  return (
    <label className={`f${wide ? ' wide' : ''}`}>
      <span>{label}</span>
      {children}
      {hint && <small>{hint}</small>}
    </label>
  );
}

/* ====================== editor ====================== */
function Editor({ draft, setDraft, onSave, onCancel, saving, isNew }) {
  const [busy, setBusy] = useState('');
  const [err, setErr] = useState('');

  const set = (k, v) => setDraft((d) => ({ ...d, [k]: v }));
  const setFeature = (i, k, v) =>
    setDraft((d) => ({ ...d, features: d.features.map((f, j) => (j === i ? { ...f, [k]: v } : f)) }));
  const setStack = (i, k, v) =>
    setDraft((d) => ({ ...d, stack: d.stack.map((s, j) => (j === i ? (k === 0 ? [v, s[1]] : [s[0], v]) : s)) }));

  const onCover = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setBusy('cover');
    setErr('');
    try {
      set('image', await upload(file));
    } catch (x) {
      setErr(x.message);
    }
    setBusy('');
  };

  const onGallery = async (e) => {
    const files = [...(e.target.files || [])];
    e.target.value = '';
    if (!files.length) return;
    setBusy('gallery');
    setErr('');
    try {
      const urls = [];
      for (const f of files) urls.push(await upload(f));
      setDraft((d) => ({ ...d, images: [...d.images, ...urls] }));
    } catch (x) {
      setErr(x.message);
    }
    setBusy('');
  };

  return (
    <div className="a-editor">
      <div className="a-top">
        <h1>{isNew ? 'Add new project' : `Edit: ${draft.title || 'project'}`}</h1>
        <div className="a-row">
          <button className="btn btn-g" onClick={onCancel} type="button">Cancel</button>
          <button className="btn btn-p" onClick={onSave} disabled={saving || !!busy} type="button">
            {saving ? 'Saving…' : busy ? 'Uploading…' : 'Save project'}
          </button>
        </div>
      </div>

      {err && <div className="a-err">{err}</div>}

      <section className="a-sec">
        <h3>Images</h3>
        <div className="a-img-grid">
          <div>
            <p className="a-lbl">Cover image (shown on the card and project page)</p>
            <div className="a-cover">
              {draft.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={draft.image} alt="cover" />
              ) : (
                <span>No cover image yet. A styled preview is used instead.</span>
              )}
            </div>
            <div className="a-row">
              <label className="btn btn-g a-file">
                {busy === 'cover' ? 'Uploading…' : draft.image ? 'Replace cover' : 'Upload cover'}
                <input type="file" accept="image/*" onChange={onCover} hidden />
              </label>
              {draft.image && (
                <button className="btn btn-g" type="button" onClick={() => set('image', null)}>Remove</button>
              )}
            </div>
          </div>

          <div>
            <p className="a-lbl">Gallery (more screenshots on the project page)</p>
            <div className="a-gal">
              {draft.images.map((src, i) => (
                <div className="a-thumb" key={src + i}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt="" />
                  <button type="button" onClick={() => set('images', draft.images.filter((_, j) => j !== i))} aria-label="Remove image">×</button>
                </div>
              ))}
            </div>
            <label className="btn btn-g a-file">
              {busy === 'gallery' ? 'Uploading…' : 'Add images'}
              <input type="file" accept="image/*" multiple onChange={onGallery} hidden />
            </label>
          </div>
        </div>
      </section>

      <section className="a-sec">
        <h3>Basic info</h3>
        <div className="a-grid">
          <Field label="Project title *" wide>
            <input value={draft.title} onChange={(e) => set('title', e.target.value)} placeholder="e.g. Oesyc, Task Management System" />
          </Field>
          <Field label="Subtitle (optional)">
            <input value={draft.subtitle} onChange={(e) => set('subtitle', e.target.value)} placeholder="Second line of the heading" />
          </Field>
          <Field label="Short name (card title)">
            <input value={draft.short} onChange={(e) => set('short', e.target.value)} placeholder="Defaults to the title" />
          </Field>
          <Field label="Category">
            <input value={draft.category} onChange={(e) => set('category', e.target.value)} placeholder="E-commerce Platform" />
          </Field>
          <Field label="Preview style (used when there is no cover image)">
            <select value={draft.art} onChange={(e) => set('art', e.target.value)}>
              {ARTS.map(([v, l]) => (
                <option key={v} value={v}>{l}</option>
              ))}
            </select>
          </Field>
          <Field label="Tagline (under the heading)" wide>
            <textarea rows={2} value={draft.tagline} onChange={(e) => set('tagline', e.target.value)} />
          </Field>
          <Field label="Card description (short, 1 to 2 lines)" wide>
            <textarea rows={2} value={draft.blurb} onChange={(e) => set('blurb', e.target.value)} />
          </Field>
          <Field label="Card colour 1">
            <input type="color" value={draft.accent[0]} onChange={(e) => set('accent', [e.target.value, draft.accent[1]])} />
          </Field>
          <Field label="Card colour 2">
            <input type="color" value={draft.accent[1]} onChange={(e) => set('accent', [draft.accent[0], e.target.value])} />
          </Field>
        </div>
      </section>

      <section className="a-sec">
        <h3>Facts</h3>
        <div className="a-grid">
          <Field label="Investment"><input value={draft.investment} onChange={(e) => set('investment', e.target.value)} placeholder="$800 - $1000" /></Field>
          <Field label="Duration"><input value={draft.duration} onChange={(e) => set('duration', e.target.value)} placeholder="7 - 30 Days" /></Field>
          <Field label="Duration label"><input value={draft.durationLabel} onChange={(e) => set('durationLabel', e.target.value)} placeholder="Duration or Timeline" /></Field>
          <Field label="Industry / sector"><input value={draft.industry} onChange={(e) => set('industry', e.target.value)} placeholder="E-commerce" /></Field>
          <Field label="Industry label"><input value={draft.industryLabel} onChange={(e) => set('industryLabel', e.target.value)} placeholder="Industry or Sector" /></Field>
        </div>
      </section>

      <section className="a-sec">
        <h3>About</h3>
        <div className="a-grid">
          <Field label="About heading"><input value={draft.aboutTitle} onChange={(e) => set('aboutTitle', e.target.value)} /></Field>
          <Field label="About text" wide hint="Leave an empty line between paragraphs. Leave all blank to hide the About block.">
            <textarea rows={6} value={draft.aboutText} onChange={(e) => set('aboutText', e.target.value)} />
          </Field>
        </div>
      </section>

      <section className="a-sec">
        <h3>Features</h3>
        <div className="a-grid">
          <Field label="Features heading"><input value={draft.featuresTitle} onChange={(e) => set('featuresTitle', e.target.value)} /></Field>
          <Field label="Features intro line"><input value={draft.featuresText} onChange={(e) => set('featuresText', e.target.value)} /></Field>
        </div>
        <div className="a-list">
          {draft.features.map((f, i) => (
            <div className="a-item" key={i}>
              <select value={f.icon} onChange={(e) => setFeature(i, 'icon', e.target.value)} aria-label="Icon">
                {ICON_NAMES.map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
              <input value={f.title} onChange={(e) => setFeature(i, 'title', e.target.value)} placeholder="Feature title" />
              <input value={f.text} onChange={(e) => setFeature(i, 'text', e.target.value)} placeholder="Short description" />
              <button type="button" className="a-x" onClick={() => set('features', draft.features.filter((_, j) => j !== i))} aria-label="Remove feature">×</button>
            </div>
          ))}
        </div>
        <button type="button" className="btn btn-g" onClick={() => set('features', [...draft.features, { icon: 'zap', title: '', text: '' }])}>
          + Add feature
        </button>
      </section>

      <section className="a-sec">
        <h3>Tech stack (optional)</h3>
        <div className="a-list">
          {draft.stack.map((s, i) => (
            <div className="a-item a-item2" key={i}>
              <input value={s[0]} onChange={(e) => setStack(i, 0, e.target.value)} placeholder="Next.js / React" />
              <input value={s[1]} onChange={(e) => setStack(i, 1, e.target.value)} placeholder="Frontend" />
              <button type="button" className="a-x" onClick={() => set('stack', draft.stack.filter((_, j) => j !== i))} aria-label="Remove">×</button>
            </div>
          ))}
        </div>
        <button type="button" className="btn btn-g" onClick={() => set('stack', [...draft.stack, ['', '']])}>
          + Add tech
        </button>
      </section>

      <section className="a-sec">
        <h3>Bottom call to action</h3>
        <div className="a-grid">
          <Field label="CTA heading"><input value={draft.ctaTitle} onChange={(e) => set('ctaTitle', e.target.value)} placeholder="Ready to start?" /></Field>
          <Field label="CTA text"><input value={draft.ctaText} onChange={(e) => set('ctaText', e.target.value)} /></Field>
        </div>
      </section>

      <div className="a-row a-end">
        <button className="btn btn-g" onClick={onCancel} type="button">Cancel</button>
        <button className="btn btn-p" onClick={onSave} disabled={saving || !!busy} type="button">
          {saving ? 'Saving…' : 'Save project'}
        </button>
      </div>
    </div>
  );
}

/* ====================== panel ====================== */
export default function AdminPanel({ initial, loadError }) {
  const router = useRouter();
  const [projects, setProjects] = useState(initial);
  const [mode, setMode] = useState('list'); // list | edit
  const [editIndex, setEditIndex] = useState(null); // null = new
  const [draft, setDraft] = useState(blank());
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState(loadError ? { t: 'err', s: loadError } : null);

  const persist = async (list, okText) => {
    setSaving(true);
    setMsg(null);
    try {
      const res = await fetch('/api/admin/projects', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(list),
      });
      const j = await res.json().catch(() => ({}));
      if (res.status === 401) {
        router.replace('/admin/login');
        return false;
      }
      if (!res.ok) throw new Error(j.error || 'Save failed');
      setProjects(j);
      setMsg({ t: 'ok', s: okText });
      return true;
    } catch (e) {
      setMsg({ t: 'err', s: e.message });
      return false;
    } finally {
      setSaving(false);
    }
  };

  const startNew = () => {
    setEditIndex(null);
    setDraft(blank());
    setMode('edit');
    setMsg(null);
    window.scrollTo({ top: 0 });
  };

  const startEdit = (i) => {
    const p = projects[i];
    setEditIndex(i);
    setDraft({ ...blank(), ...p, aboutText: (p.about || []).join('\n\n'), stack: p.stack.map((s) => [...s]) });
    setMode('edit');
    setMsg(null);
    window.scrollTo({ top: 0 });
  };

  const save = async () => {
    if (!draft.title.trim()) {
      setMsg({ t: 'err', s: 'Please enter a project title.' });
      window.scrollTo({ top: 0 });
      return;
    }
    const { aboutText, ...rest } = draft;
    const item = {
      ...rest,
      about: aboutText.split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean),
      slug: editIndex === null ? slugify(draft.title) : draft.slug || slugify(draft.title),
    };
    const list = editIndex === null ? [...projects, item] : projects.map((p, i) => (i === editIndex ? item : p));
    const ok = await persist(list, editIndex === null ? 'Project added. It is live on the site.' : 'Project updated.');
    if (ok) {
      setMode('list');
      window.scrollTo({ top: 0 });
    }
  };

  const remove = async (i) => {
    if (!window.confirm(`Delete "${projects[i].title}"? This cannot be undone.`)) return;
    await persist(projects.filter((_, j) => j !== i), 'Project deleted.');
  };

  const move = async (i, dir) => {
    const j = i + dir;
    if (j < 0 || j >= projects.length) return;
    const list = [...projects];
    [list[i], list[j]] = [list[j], list[i]];
    await persist(list, 'Order updated.');
  };

  const logout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    router.replace('/admin/login');
    router.refresh();
  };

  if (mode === 'edit') {
    return (
      <div className="a-wrap">
        {msg && <div className={msg.t === 'ok' ? 'a-ok' : 'a-err'}>{msg.s}</div>}
        <Editor
          draft={draft}
          setDraft={setDraft}
          onSave={save}
          onCancel={() => {
            setMode('list');
            setMsg(null);
          }}
          saving={saving}
          isNew={editIndex === null}
        />
      </div>
    );
  }

  return (
    <div className="a-wrap">
      <div className="a-top">
        <div>
          <h1>Portfolio admin</h1>
          <p className="a-mut">{projects.length} project{projects.length === 1 ? '' : 's'} live on your site</p>
        </div>
        <div className="a-row">
          <Link href="/" className="btn btn-g" target="_blank">View site</Link>
          <button className="btn btn-g" onClick={logout} type="button">Log out</button>
          <button className="btn btn-p" onClick={startNew} type="button">+ Add project</button>
        </div>
      </div>

      {msg && <div className={msg.t === 'ok' ? 'a-ok' : 'a-err'}>{msg.s}</div>}

      {projects.length === 0 && (
        <div className="a-empty">No projects yet. Click &quot;Add project&quot; to create your first one.</div>
      )}

      <div className="a-cards">
        {projects.map((p, i) => (
          <div className="a-card" key={p.slug}>
            <div className="a-card-img" style={{ background: `linear-gradient(135deg, ${p.accent[0]}, ${p.accent[1]})` }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {p.image ? <img src={p.image} alt="" /> : <span>{p.short.slice(0, 2).toUpperCase()}</span>}
            </div>
            <div className="a-card-body">
              <b>{p.title}</b>
              <small>/projects/{p.slug}</small>
              <p>{p.blurb}</p>
            </div>
            <div className="a-card-act">
              <button className="btn btn-g" onClick={() => move(i, -1)} disabled={saving || i === 0} type="button" aria-label="Move up">↑</button>
              <button className="btn btn-g" onClick={() => move(i, 1)} disabled={saving || i === projects.length - 1} type="button" aria-label="Move down">↓</button>
              <Link href={`/projects/${p.slug}`} className="btn btn-g" target="_blank">View</Link>
              <button className="btn btn-g" onClick={() => startEdit(i)} type="button">Edit</button>
              <button className="btn a-del" onClick={() => remove(i)} disabled={saving} type="button">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
