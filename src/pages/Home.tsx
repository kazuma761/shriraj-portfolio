import { ContactFooter } from '@/components/Footer';
import { FloatingNav } from '@/components/Nav';
import { StructuredData } from '@/components/StructuredData';
import { homeData } from '@/content/structuredData';
import { About } from '@/sections/About';
import { Achievements, Stack } from '@/sections/Achievements';
import { Experience } from '@/sections/Experience';
import { Hackathons } from '@/sections/Hackathons';
import { Hero } from '@/sections/Hero';
import { Projects } from '@/sections/Projects';
import { ResearchTeaser } from '@/sections/ResearchTeaser';
import { pages } from '@/content/seo';
import { usePageTitle } from './usePageTitle';

export default function Home() {
  usePageTitle(pages.home.title);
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
        <Hackathons />
      </main>
      <ContactFooter />
    </>
  );
}
