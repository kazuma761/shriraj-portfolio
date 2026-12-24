import { site } from './site';

export type PageMeta = { path: string; title: string; description: string };

/** Title and search snippet of every indexable page. The build writes one HTML file and one sitemap entry for each. */
export const pages = {
  home: {
    path: '/',
    title: `${site.name} · ${site.role}`,
    description:
      'Shriraj Pardeshi, full stack AI/ML engineer in Bangalore. AI systems that save about $1M a year, nine published papers, one patent and six hackathon wins.',
  },
  research: {
    path: '/research',
    title: `Research papers · ${site.name}`,
    description:
      'Research by Shriraj Pardeshi: nine papers and a patent on landslide detection, Alzheimer’s and brain tumour imaging, IoT and edge computing.',
  },
  proof: {
    path: '/proof',
    title: `Certificates and awards · ${site.name}`,
    description:
      'Certificates and awards of Shriraj Pardeshi: REVA Gamethon first place, AI Impact Summit 2026, IEEE ETCC 2026, Azure AI Fundamentals and more.',
  },
} satisfies Record<string, PageMeta>;

export const notFoundTitle = `Page not found · ${site.name}`;
