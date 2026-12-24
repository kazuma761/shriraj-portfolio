// Hackathon results. Only `won: true` entries are called wins on the site and in search data.

export type Hackathon = {
  id: string;
  title: string;
  /** What was built, or what the event was. */
  detail: string;
  venue: string;
  year: string;
  result: { value: string; label: string };
  won: boolean;
};

export const hackathonsIntro = {
  won: 6,
  heading: [{ text: 'Six hackathons won,' }, { text: 'out of 30+ attended.', className: 'muted' }],
  note: 'College and company hackathons, including events by Google Cloud, Meta and Qualcomm.',
};

/** Best results first. Add a win here and it shows up in the section and in the structured data. */
export const hackathons: Hackathon[] = [
  {
    id: 'reva-gamethon',
    title: 'REVA University Gamethon',
    detail: 'Mannequin Hunt, a VR horror game that reacts to where the player looks and moves.',
    venue: 'GameForge · REVA University',
    year: '2025',
    result: { value: '1st', label: 'place · ₹50K' },
    won: true,
  },
  {
    id: 'johns-hopkins',
    title: 'Johns Hopkins Health-Hack',
    detail: 'Finished in the top 10 of 375 teams.',
    venue: 'Johns Hopkins',
    year: '2025',
    result: { value: 'Top 10', label: 'of 375' },
    won: false,
  },
];
