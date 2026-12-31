// Site-wide facts. Edit text here; layout code never needs to change for copy edits.

export const site = {
  name: 'Shriraj Pardeshi',
  firstName: 'Shriraj',
  role: 'Full Stack AI/ML Engineer',
  location: 'Bangalore',
  heroLine:
    'I build AI systems end to end, from the model to the product people use. The ones in production save about $1M a year.',
  footerTagline: 'Full stack AI/ML engineer in Bangalore. Production ML, data platforms and research.',
  email: 'shriraj.pc1@gmail.com',
  ieee: 'https://ieeexplore.ieee.org/author/733009146478602',
  github: 'https://github.com/kazuma761',
  linkedin: 'https://www.linkedin.com/in/shriraj-pardeshi-2a4407248/',
  x: 'https://x.com/ShrirajKun',
  resume: '/resume.pdf',
  year: 2026,
  /** The one address search engines should index (shriraj.blog without www is not it). */
  url: 'https://www.shriraj.blog',
};

// Background clips (hosted on the design prompts' CDN; self-host later if they ever go away).
const cdn = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P';
function proxied(url: string, w: number) {
  return `https://images.higgs.ai/?default=1&output=webp&url=${encodeURIComponent(url)}&w=${w}&q=88`;
}
export const media = {
  hero: `${cdn}/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4`,
  footer: `${cdn}/hf_20260826_123836_11a3c5e0-713f-4bef-a8e9-7dd93bdea3b0.mp4`,
  footerPoster:
    'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/693205bf-8048-456a-879e-4e0a1b85a098.webp',
  stat: `${cdn}/hf_20260507_154543_d5b83fc1-9cea-44f3-b5e8-8f325935211a.mp4`,
  work: `${cdn}/hf_20260406_133058_0504132a-0cf3-4450-a370-8ea3b05c95d4.mp4`,
  stack: `${cdn}/hf_20260507_153148_d7a3e1dd-e5d0-4ce6-8306-00d7522ecc44.mp4`,
  // Grass stills for the three system cards (Flowmead prompt), served as webp.
  cardHill: proxied(`${cdn}/hf_20261204_011352_4b303e86-b02b-4b54-b032-b156a30b93df.png`, 1600),
  cardGrass: proxied(`${cdn}/hf_20261204_011418_dc4d707b-fbde-44d3-8e67-c8d60191cc44.png`, 1800),
};

export const navLinks = [
  { label: 'Work', to: '/#work' },
  { label: 'Experience', to: '/#experience', optional: true },
  { label: 'Research', to: '/research' },
  { label: 'Proof', to: '/proof' },
  { label: 'Contact', to: '/#contact' },
];

export const about = {
  heading: [
    { text: "I'm Shriraj Pardeshi," },
    { text: 'a full stack AI/ML engineer', className: 'it' },
    { text: 'who takes models from paper to production.' },
  ],
  body:
    'I graduated from Alliance University, Bangalore, with a B.Tech in Computer Science (2022 to 2026). Nine published papers on computer vision, medical imaging and IoT, one granted patent and six hackathon wins. I build the whole system around the model, from inference and APIs to data pipelines and the front end, and keep it running for real users. The systems I have in production save about $1M a year.',
};
