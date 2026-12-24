import { ContactFooter } from '@/components/Footer';
import { FloatingNav } from '@/components/Nav';
import { StructuredData } from '@/components/StructuredData';
import { homeData } from '@/content/structuredData';
import { About } from '@/sections/About';
import { Achievements, Stack } from '@/sections/Achievements';
import { Experience } from '@/sections/Experience';
import { Hero } from '@/sections/Hero';
import { Projects } from '@/sections/Projects';
import { ResearchTeaser } from '@/sections/ResearchTeaser';
import { usePageTitle } from './usePageTitle';

export default function Home() {
  usePageTitle();
  return (
    <>
      <StructuredData data={homeData} />
      <FloatingNav />
      <Hero />
      <main>
        <About />
        <Experience />
        <Projects />
        <Achievements />
        <Stack />
        <ResearchTeaser />
      </main>
      <ContactFooter />
    </>
  );
}
