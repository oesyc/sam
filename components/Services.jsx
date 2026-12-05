import Link from 'next/link';
import Icon from './Icon';
import Tilt from './Tilt';
import Reveal from './Reveal';
import { SERVICES } from '@/lib/data';

export default function Services() {
  return (
    <section id="services" className="sec">
      <div className="wrap">
        <Reveal>
          <div className="sec-h">
            <span className="eyebrow">Services</span>
            <h2>
              Expert Web Development <span className="grad">Solutions</span>
            </h2>
            <p>Professional web development using modern technologies, with no compromise on quality or performance.</p>
          </div>
        </Reveal>

        <div className="grid3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 90}>
              <Tilt className="card">
                <div className="ico z2" style={{ '--i1': s.c[0], '--i2': s.c[1] }}>
                  <Icon name={s.icon} size={24} />
                </div>
                <h3 className="z1">{s.title}</h3>
                <p className="z1">{s.text}</p>
                <div className="tags z1">
                  {s.tags.map((t) => (
                    <span className="tag" key={t}>{t}</span>
                  ))}
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="center-cta">
            <Link href="#contact" className="btn btn-p">
              Let&apos;s work together <Icon name="arrow" size={18} />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
