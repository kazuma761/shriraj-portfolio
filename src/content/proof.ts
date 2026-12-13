export type Credential = { issuer: string; title: string; date: string; href: string; action: 'Verify' | 'View'; accent?: boolean };

export const proofIntro = {
  title: 'Proof',
  subtitle: 'Certificates, photos and the paper trail.',
};

export const photos = [
  { src: '/images/reva-gamethon.jpg', alt: 'REVA University Gamethon certificate of achievement, first place', caption: 'REVA Gamethon · First place' },
  { src: '/images/etcc-2026.jpg', alt: 'ETCC 2026 certificate of appreciation for the explainable landslide detection paper', caption: 'ETCC 2026 · Paper presented' },
];

export const events: Credential[] = [
  { issuer: 'Ministry of Education · AICTE', title: 'AI Impact Summit 2026', date: 'Feb 2026', href: '/certificates/ai-impact-summit-2026.pdf', action: 'View', accent: true },
  { issuer: 'IEEE Bangalore · PES University', title: 'ETCC 2026: paper presentation', date: 'Jul 2026', href: '/images/etcc-2026.jpg', action: 'View' },
  { issuer: 'NIT Meghalaya', title: 'ICISML 2025: paper presentation', date: 'May 2025', href: '/certificates/icisml-2025-presentation.pdf', action: 'View' },
  { issuer: 'Google Cloud · Hack2skill', title: 'Agentic AI Day', date: '2025', href: '/certificates/google-agentic-ai-day.pdf', action: 'View' },
  { issuer: 'Dayananda Sagar College of Engineering', title: 'Aventus 3.0: 24-hour national hackathon', date: 'May 2025', href: 'https://verification.givemycertificate.com/v/442d3edc-19a2-4c43-90d3-a12ade79ac0f', action: 'Verify' },
];

const coursera = (id: string) => `https://coursera.org/verify/${id}`;

export const courses: Credential[] = [
  { issuer: 'Microsoft', title: 'Azure AI Fundamentals', date: 'Sep 2025', href: '/certificates/azure-ai-fundamentals.pdf', action: 'View', accent: true },
  { issuer: 'Google Cloud', title: 'Strategies for Cloud Security Risk Management', date: 'Oct 2025', href: coursera('CPS3EKW2OHIR'), action: 'Verify' },
  { issuer: 'DeepLearning.AI', title: 'Neural Networks and Deep Learning', date: 'Feb 2025', href: coursera('CIKCYVPJWT6S'), action: 'Verify' },
  { issuer: 'ESSEC Business School', title: 'Case Studies in Business Analytics with Accenture', date: 'Apr 2025', href: coursera('S3A1E9VUXLZC'), action: 'Verify' },
  { issuer: 'The University of Sydney', title: 'Critical Thinking Skills for University Success', date: 'Sep 2024', href: coursera('VWUFFQI0DDO1'), action: 'Verify' },
  { issuer: 'École Polytechnique', title: 'How to Write and Publish a Scientific Paper', date: 'Apr 2024', href: coursera('3BYVNG59VAVJ'), action: 'Verify' },
  { issuer: 'IBM', title: 'Data Science with R: Capstone Project', date: 'Apr 2024', href: coursera('VU23FW3GMY66'), action: 'Verify' },
  { issuer: 'IBM', title: 'Data Analysis with R', date: 'Apr 2024', href: coursera('BX3YT6BVG49X'), action: 'Verify' },
  { issuer: 'IBM', title: 'SQL for Data Science with R', date: 'Apr 2024', href: coursera('XLFL2YB8XKPM'), action: 'Verify' },
  { issuer: 'Coursera', title: 'C++ Basics to Object-Oriented C++ (4 courses)', date: 'Nov 2023', href: `https://coursera.org/verify/specialization/7K5BPPV5TZKG`, action: 'Verify' },
];
