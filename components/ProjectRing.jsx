'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import Icon from './Icon';
import ProjectArt from './ProjectArt';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (t) => t * t * (3 - 2 * t);
const pad = (v) => String(v).padStart(2, '0');

/* Pinned section: scrolling spins a 3D ring of project cards. */
export default function ProjectRing({ projects = [] }) {
  const sec = useRef(null);
  const ring = useRef(null);
  const counter = useRef(null);
  const bar = useRef(null);
  const cards = useRef([]);
  const n = projects.length;
  const N = Math.max(n, 3); // ring always has room for at least 3 cards

  useEffect(() => {
    if (n === 0) return undefined;
    let raf = 0;
    let cur = 0;
    let target = 0;
    let R = 420;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const layout = () => {
      const c = cards.current[0];
      if (!c || !ring.current) return;
      R = (c.offsetWidth / 2 / Math.tan(Math.PI / N)) * 1.45;
      ring.current.style.setProperty('--R', `${R}px`);
    };

    const measure = () => {
      const el = sec.current;
      if (!el || n < 2) {
        target = 0;
        return;
      }
      const top = el.getBoundingClientRect().top;
      const total = Math.max(1, el.offsetHeight - window.innerHeight);
      const p = clamp(-top / total, 0, 1);
      const u = p * (n - 1);
      const base = Math.min(Math.floor(u), n - 2);
      const frac = u - base;
      // hold on each card, then rotate to the next
      target = base + smooth(clamp((frac - 0.2) / 0.6, 0, 1));
    };

    const tick = () => {
      cur += (target - cur) * (reduce ? 1 : 0.1);
      if (Math.abs(target - cur) < 0.0005) cur = target;

      if (ring.current) {
        ring.current.style.transform = `translateZ(${-R}px) rotateY(${-cur * (360 / N)}deg)`;
      }
      cards.current.forEach((c, i) => {
        if (!c) return;
        const a = 1 - Math.min(Math.abs(i - cur), 1);
        c.style.opacity = (0.18 + 0.82 * a).toFixed(3);
        c.style.transform = `scale(${(0.82 + 0.18 * a).toFixed(3)})`;
        c.style.pointerEvents = a > 0.75 ? 'auto' : 'none';
      });
      if (counter.current) counter.current.textContent = `${pad(Math.round(cur) + 1)} / ${pad(n)}`;
      if (bar.current) bar.current.style.transform = `scaleX(${n > 1 ? cur / (n - 1) : 0})`;

      raf = requestAnimationFrame(tick);
    };

    layout();
    measure();
    cur = target;
    tick();

    const onResize = () => {
      layout();
      measure();
    };
    window.addEventListener('scroll', measure, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', measure);
      window.removeEventListener('resize', onResize);
    };
  }, [n, N]);

  if (n === 0) {
    return (
      <section id="projects" className="sec">
        <div className="sec-h">
          <span className="eyebrow">Projects</span>
          <h2>
            New work <span className="grad">coming soon</span>
          </h2>
        </div>
      </section>
    );
  }

  return (
    <section id="projects" ref={sec} className="proj" style={{ height: `${100 + n * 83}vh` }}>
      <div className="proj-pin">
        <div className="proj-head">
          <span className="eyebrow">Projects</span>
          <h2>
            Work I&apos;m proud to <span className="grad">show off</span>
          </h2>
        </div>

        <div className="ring-stage">
          <div className="ring" ref={ring}>
            {projects.map((p, i) => (
              <div className="rc" key={p.slug} style={{ '--a': `${(i * 360) / N}deg` }}>
                <Link
                  href={`/projects/${p.slug}`}
                  className="rc-in"
                  ref={(el) => (cards.current[i] = el)}
                  style={{ '--a1': p.accent[0], '--a2': p.accent[1] }}
                >
                  <div className="rc-art">
                    <ProjectArt project={p} />
                  </div>
                  <div className="rc-body">
                    {p.category && <span className="chip">{p.category}</span>}
                    <h3>{p.short}</h3>
                    <p>{p.blurb}</p>
                    <span className="rc-go">
                      View project <Icon name="arrow" size={16} />
                    </span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>

        <div className="proj-ui">
          <span ref={counter}>{`01 / ${pad(n)}`}</span>
          <div className="proj-bar"><i ref={bar} /></div>
          <span>{n > 1 ? 'Scroll to rotate' : ''}</span>
        </div>
      </div>
    </section>
  );
}
