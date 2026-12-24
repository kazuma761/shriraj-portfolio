// Current role. Clients are never named: no company, industry or client count that could identify them.

export const currentRole = {
  title: 'Full Stack AI/ML Engineer',
  company: '',
  period: 'August 2026 to present',
  note: 'Three systems in production, each built end to end: from the model to the API and the data underneath.',
};

export const stats = [
  { label: 'Impact', value: '~$1M', caption: 'saved every year', accent: true },
  { label: 'Reach', value: '100K+', caption: 'users served', video: true },
  { label: 'Load', value: '1M+', caption: 'API calls a day' },
  { label: 'Speed', value: '<1s', caption: 'end to end, with several APIs per request' },
];

/** The three systems, shown as the interactive cards in src/sections/Systems.tsx. */
export const systemsIntro = {
  heading: ['Three systems,', 'running every day.'],
  body: 'A vision model, a team of agents and a data platform, each serving real users at scale.',
};

export const visionSystem = {
  tag: 'Computer vision',
  title: 'Fraud detection',
  body: 'A custom vision model flags fraudulent images across a nationwide partner network, in under a second.',
};

export const agentSystem = {
  tag: 'Multi-agent',
  title: 'Plain English to SQL',
  body: 'Agents turn a question into SQL, check it and run it over ~90 TB of data. Nobody has to write a query.',
  steps: [
    { title: 'Question', text: 'Which regions grew fastest?', cursor: 'clear ask' },
    { title: 'Agents', text: 'Plan, write and check the SQL', cursor: 'ship it' },
    { title: 'Result', text: 'Exact rows from ~90 TB', cursor: 'exact', tags: ['plan', 'write', 'check', 'run'] },
  ],
};

export const dataSystem = {
  tag: 'Data platform',
  title: 'Real-time data platform',
  body: 'On-prem ClickHouse and Kafka taking in ~2 TB a day. Developers write plain Python ORM code and it runs as ClickHouse queries. 200 developers use it daily.',
  chartTitle: 'Data taken in over one day',
  total: '~2 TB',
  totalCaption: 'a day',
};
