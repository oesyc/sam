import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import Tilt from '@/components/Tilt';
import Reveal from '@/components/Reveal';
import ProjectArt from '@/components/ProjectArt';
import { PROFILE } from '@/lib/data';
import { getProjects } from '@/lib/store';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const projects = await getProjects();
  const p = projects.find((x) => x.slug === params.slug);
  if (!p) return {};
  return { title: `${p.title} | ${PROFILE.name}`, description: p.tagline };
}

export default async function ProjectPage({ params }) {
  const projects = await getProjects();
  const idx = projects.findIndex((x) => x.slug === params.slug);
  if (idx < 0) notFound();
  const p = projects[idx];
  const next = projects[(idx + 1) % projects.length];
  const accent = { '--a1': p.accent[0], '--a2': p.accent[1] };

  return (
    <article>
      <section className="sec pd-hero">
        <div className="wrap">
          <Link href="/#projects" className="back">
            <span style={{ display: 'inline-flex', transform: 'rotate(180deg)' }}><Icon name="arrow" size={16} /></span> All projects
          </Link>
          <br />
          {p.category && <span className="eyebrow" style={{ marginTop: 28 }}>{p.category}</span>}
          <h1 className="grad">
            {p.title}
            {p.subtitle && (
              <>
                <br />
                {p.subtitle}
              </>
            )}
          </h1>
          {p.tagline && <p>{p.tagline}</p>}

          <div className="meta">
            {[
              p.investment && ['dollar', 'Investment', p.investment],
              p.duration && ['calendar', p.durationLabel, p.duration],
              p.industry && ['briefcase', p.industryLabel, p.industry],
            ]
              .filter(Boolean)
              .map(([icon, label, value]) => (
                <Tilt className="card" key={label} max={7}>
                  <div className="ico z2" style={{ margin: '0 auto' }}>
                    <Icon name={icon} size={22} />
                  </div>
                  <small className="z1">{label}</small>
                  <b className="z1">{value}</b>
                </Tilt>
              ))}
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <Reveal>
          <Tilt className="pd-shot" style={accent} max={4}>
            <ProjectArt project={p} />
          </Tilt>
        </Reveal>
        {p.images.length > 0 && (
          <div className="pd-gallery wrap">
            {p.images.map((src) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={src} src={src} alt={p.title} loading="lazy" />
            ))}
          </div>
        )}
      </section>

      {p.about.length > 0 && (
        <section className="sec" style={{ paddingTop: 0 }}>
          <Reveal>
            <div className="pd-about">
              <h2>{p.aboutTitle}</h2>
              {p.about.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </Reveal>
        </section>
      )}

      {p.features.length > 0 && (
        <section className="sec" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <Reveal>
              <div className="sec-h">
                <h2 className="grad">{p.featuresTitle}</h2>
                {p.featuresText && <p>{p.featuresText}</p>}
              </div>
            </Reveal>
            <div className="grid3">
              {p.features.map((f, i) => (
                <Reveal key={f.title + i} delay={(i % 3) * 80}>
                  <Tilt className="card" max={7}>
                    <div className="ico z2" style={accent}>
                      <Icon name={f.icon} size={22} />
                    </div>
                    <h3 className="z1">{f.title}</h3>
                    <p className="z1">{f.text}</p>
                  </Tilt>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {p.stack.length > 0 && (
        <section className="sec" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <Reveal>
              <div className="sec-h">
                <h2 className="grad">Built With Industry Standards</h2>
              </div>
            </Reveal>
            <div className="std-grid">
              {p.stack.map(([name, role], i) => (
                <Reveal key={name + i} delay={(i % 4) * 70}>
                  <Tilt className="std" max={10}>
                    <b className="z1">{name}</b>
                    <span className="z1">{role}</span>
                  </Tilt>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="sec">
        {p.ctaTitle && (
          <Reveal>
            <Tilt className="cta-card" max={4}>
              <h2 className="grad z2">{p.ctaTitle}</h2>
              {p.ctaText && <p className="z1">{p.ctaText}</p>}
              <div className="z2" style={{ marginTop: 30 }}>
                <Link href="/#contact" className="btn btn-p">
                  Request Demo <Icon name="arrow" size={18} />
                </Link>
              </div>
            </Tilt>
          </Reveal>
        )}

        <div className="pd-nav">
          <Link href="/#projects" className="back">
            <span style={{ display: 'inline-flex', transform: 'rotate(180deg)' }}><Icon name="arrow" size={16} /></span> Back to projects
          </Link>
          {next && next.slug !== p.slug && (
            <Link href={`/projects/${next.slug}`} className="back">
              Next: {next.short} <Icon name="arrow" size={16} />
            </Link>
          )}
        </div>
      </section>
    </article>
  );
}
