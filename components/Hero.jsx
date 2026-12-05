import Link from 'next/link';
import Icon from './Icon';
import { PROFILE, STATS } from '@/lib/data';

export default function Hero() {
  const words = PROFILE.name.split(' ');
  let idx = 0;

  return (
    <section id="hero" className="sec hero">
      <div className="hero-in">
        <div className="hero-copy">
          <span className="badge">
            <i className="dot" />
            {PROFILE.available}
          </span>

          <span className="h-hello">Hi, I&apos;m</span>
          <h1 className="h-name" aria-label={PROFILE.name}>
            {words.map((w, wi) => (
              <span className="word" key={wi} aria-hidden="true">
                {w.split('').map((ch) => {
                  const i = idx++;
                  return (
                    <span className="lt" key={i} style={{ '--i': i }}>
                      {ch}
                    </span>
                  );
                })}
              </span>
            ))}
          </h1>

          <p className="h-role">
            {PROFILE.role} building <span className="grad">fast, immersive web experiences</span>
          </p>
          <p className="h-sub">{PROFILE.intro}</p>

          <div className="h-cta">
            <Link href="#projects" className="btn btn-p">
              View my work <Icon name="arrow" size={18} />
            </Link>
            <Link href="#contact" className="btn btn-g">Get in touch</Link>
          </div>

          <div className="stats">
            {STATS.map((s) => (
              <div className="stat" key={s.v}>
                <b>{s.k}</b>
                <span>{s.v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="scroll-cue" aria-hidden="true">
        <span />
      </div>
    </section>
  );
}
