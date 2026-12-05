import Link from 'next/link';
import { PROFILE } from '@/lib/data';

export default function Nav() {
  const [first, last] = PROFILE.name.split(' ');
  return (
    <header className="nav">
      <Link href="/" className="brand">
        {first} <span className="grad">{last}</span>
      </Link>
      <nav className="nav-links" aria-label="Main">
        <Link href="/#hero">Home</Link>
        <Link href="/#services">Services</Link>
        <Link href="/#projects">Projects</Link>
        <Link href="/#stack">Stack</Link>
        <Link href="/#contact">Contact</Link>
      </nav>
      <Link href="/#contact" className="btn btn-p">Hire me</Link>
    </header>
  );
}
