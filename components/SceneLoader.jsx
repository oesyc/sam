'use client';

import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';

const Scene = dynamic(() => import('./Scene'), { ssr: false });

export default function SceneLoader() {
  const path = usePathname();
  return (
    <div className="scene" aria-hidden="true">
      <Scene path={path} />
    </div>
  );
}
