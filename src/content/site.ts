// Site-wide facts. Edit text here; layout code never needs to change for copy edits.

export const site = {
  name: 'Shriraj Pardeshi',
  firstName: 'Shriraj',
  role: 'AI/ML Engineer',
  location: 'Bangalore',
  heroLine:
    'I build machine-learning systems that run in production, and publish the research behind them.',
  footerTagline: 'AI/ML engineer in Bangalore. Production ML, data platforms and research.',
  email: 'shriraj.pc1@gmail.com',
  github: 'https://github.com/kazuma761',
  linkedin: 'https://www.linkedin.com/in/shriraj-pardeshi-45900041a/',
  resume: '/resume.pdf',
  year: 2026,
};

// Background clips (hosted on the design prompts' CDN; self-host later if they ever go away).
const cdn = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P';
export const media = {
  hero: `${cdn}/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4`,
  footer: `${cdn}/hf_20260826_123836_11a3c5e0-713f-4bef-a8e9-7dd93bdea3b0.mp4`,
  footerPoster:
    'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/693205bf-8048-456a-879e-4e0a1b85a098.webp',
  stat: `${cdn}/hf_20260507_154543_d5b83fc1-9cea-44f3-b5e8-8f325935211a.mp4`,
  work: `${cdn}/hf_20260406_133058_0504132a-0cf3-4450-a370-8ea3b05c95d4.mp4`,
  stack: `${cdn}/hf_20260507_153148_d7a3e1dd-e5d0-4ce6-8306-00d7522ecc44.mp4`,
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
    { text: "I'm Shriraj," },
    { text: 'an AI/ML engineer', className: 'it' },
    { text: 'who takes models from paper to production.' },
  ],
  body:
    'Computer Science at Alliance University, Bangalore. Nine published papers on computer vision, medical imaging and IoT, and one granted patent. I build the systems around the models, from APIs and data pipelines to payments and dashboards, that real users depend on every day.',
};
