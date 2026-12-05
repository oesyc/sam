import Hero from '@/components/Hero';
import Services from '@/components/Services';
import ProjectRing from '@/components/ProjectRing';
import Stack from '@/components/Stack';
import Contact from '@/components/Contact';
import { getProjects } from '@/lib/store';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const projects = await getProjects();
  return (
    <>
      <Hero />
      <Services />
      <ProjectRing projects={projects} />
      <Stack />
      <Contact />
    </>
  );
}
