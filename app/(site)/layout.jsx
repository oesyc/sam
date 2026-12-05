import SceneLoader from '@/components/SceneLoader';
import Nav from '@/components/Nav';
import { PROFILE } from '@/lib/data';

export default function SiteLayout({ children }) {
  return (
    <>
      <SceneLoader />
      <Nav />
      <main>{children}</main>
      <footer className="foot">
        <span>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</span>
        <span>Built with Next.js &amp; Three.js</span>
      </footer>
    </>
  );
}
