import Icon from './Icon';
import Tilt from './Tilt';
import Reveal from './Reveal';
import { CONTACT, PROFILE } from '@/lib/data';

export default function Contact() {
  const links = [
    CONTACT.email && { href: `mailto:${CONTACT.email}`, icon: 'mail', label: CONTACT.email, primary: true },
    CONTACT.whatsapp && { href: `https://wa.me/${CONTACT.whatsapp}`, icon: 'chat', label: 'WhatsApp' },
    CONTACT.github && { href: CONTACT.github, icon: 'github', label: 'GitHub' },
    CONTACT.linkedin && { href: CONTACT.linkedin, icon: 'linkedin', label: 'LinkedIn' },
  ].filter(Boolean);

  return (
    <section id="contact" className="sec contact">
      <Reveal>
        <Tilt className="contact-card" max={5}>
          <span className="eyebrow z1">Contact</span>
          <h2 className="z2">
            Let&apos;s build something <span className="grad">that feels alive</span>
          </h2>
          <p className="z1">
            Have a project in mind? Tell me what you need. {PROFILE.name.split(' ')[0]} will get back to you quickly.
          </p>
          <div className="contact-links z2">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className={`btn ${l.primary ? 'btn-p' : 'btn-g'}`}
                target={l.href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
              >
                <Icon name={l.icon} size={18} /> {l.label}
              </a>
            ))}
          </div>
          {CONTACT.location && (
            <p className="loc z1">
              <Icon name="pin" size={15} /> {CONTACT.location}
            </p>
          )}
        </Tilt>
      </Reveal>
    </section>
  );
}
