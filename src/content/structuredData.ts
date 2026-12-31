import { hackathons, hackathonsIntro } from './hackathons';
import { papers } from './research';
import { about, site } from './site';

// schema.org facts for search engines: who this site is about, and which profiles belong to the same person.

const personId = `${site.url}/#person`;
const myProfiles = [site.linkedin, site.github, site.x, site.ieee];

const university = { '@type': 'CollegeOrUniversity', name: 'Alliance University' };

const person = {
  '@type': 'Person',
  '@id': personId,
  name: site.name,
  givenName: 'Shriraj',
  familyName: 'Pardeshi',
  jobTitle: site.role,
  description: about.body,
  disambiguatingDescription: 'Full stack AI/ML engineer and researcher in Bangalore, India',
  url: `${site.url}/`,
  sameAs: myProfiles,
  address: { '@type': 'PostalAddress', addressLocality: 'Bengaluru', addressRegion: 'Karnataka', addressCountry: 'IN' },
  alumniOf: university,
  hasCredential: {
    '@type': 'EducationalOccupationalCredential',
    name: 'B.Tech in Computer Science',
    credentialCategory: 'degree',
    dateCreated: '2026',
    recognizedBy: university,
  },
  knowsAbout: ['Machine learning', 'Computer vision', 'Multi-agent systems', 'Text-to-SQL', 'Data platforms', 'Medical imaging'],
  award: [
    `Winner of ${hackathonsIntro.won} hackathons`,
    ...hackathons.map((h) => `${h.title} ${h.year}: ${h.won ? 'winner' : `${h.result.value} ${h.result.label}`}`),
    'Selected for AI Summit India 2026',
  ],
};

export const homeData = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', '@id': `${site.url}/#website`, name: site.name, alternateName: 'shriraj.blog', url: `${site.url}/` },
    { '@type': 'ProfilePage', '@id': `${site.url}/#page`, url: `${site.url}/`, isPartOf: { '@id': `${site.url}/#website` }, mainEntity: person },
  ],
};

const isMe = (name: string) => name.startsWith('Shriraj ');

export const researchData = {
  '@context': 'https://schema.org',
  '@graph': papers.map((p) => ({
    '@type': p.id === 'landslide-thesis' ? 'Thesis' : 'ScholarlyArticle',
    headline: p.title,
    description: p.finding,
    // Author lists read "A, B, C · supervised by D"; only the part before the dot is authors.
    author: p.authors
      .split(' · ')[0]
      .split(', ')
      .map((name) => (isMe(name) ? { '@type': 'Person', '@id': personId, name: site.name, url: `${site.url}/` } : { '@type': 'Person', name })),
    ...(p.year && { datePublished: p.year }),
    ...(p.file && { url: site.url + p.file.href }),
  })),
};
