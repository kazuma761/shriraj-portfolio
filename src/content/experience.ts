// Current role. Company is intentionally blank until Shriraj confirms it can be named.

export type FlowNode = { label: string; highlight?: boolean };
export type System = {
  tag: string;
  title: string;
  body: string;
  flow: FlowNode[];
  chips: string[];
};

export const currentRole = {
  title: 'Full Stack AI/ML Engineer',
  company: '',
  period: 'August 2026 to present',
  note: 'Three production systems: a vision model for a two-wheeler maker, and data platforms for two banks.',
};

export const stats = [
  { label: 'Reach', value: '100K+', caption: 'users served', video: true },
  { label: 'Load', value: '1M+', caption: 'API calls a day' },
  { label: 'Speed', value: '<1s', caption: 'end to end, with several APIs per request' },
  { label: 'Impact', value: '~$1M', caption: 'saved per year', accent: true },
];

export const systems: System[] = [
  {
    tag: '01 · Computer vision',
    title: 'Fraud detection across 7,000 dealerships',
    body: "A custom vision model trained on a two-wheeler manufacturer's image data. It flags fraud before it costs money, and answers in under a second while calling several downstream APIs.",
    flow: [{ label: 'Dealer photo' }, { label: 'Vision model', highlight: true }, { label: 'Fraud check' }, { label: '<1s' }],
    chips: ['Computer vision', 'Real-time API', '7,000 dealerships'],
  },
  {
    tag: '02 · Multi-agent',
    title: 'Plain English to SQL for a bank',
    body: 'A multi-agent pipeline turns a question into SQL, runs it against ~90 TB of banking data and returns exactly the rows asked for. Nobody has to write a query.',
    flow: [{ label: 'Question' }, { label: 'Agents', highlight: true }, { label: 'SQL' }, { label: '90 TB' }],
    chips: ['Multi-agent', 'Text-to-SQL', '90 TB'],
  },
  {
    tag: '03 · Data platform',
    title: '2 TB a day, on-prem, for a second bank',
    body: 'An on-prem ClickHouse and Kafka platform moving ~2 TB of data a day. Developers write ordinary Python ORM code, and the layer turns it into ClickHouse queries. 200 developers use it every day.',
    flow: [{ label: 'Postgres' }, { label: 'Kafka' }, { label: 'ClickHouse', highlight: true }, { label: '200 devs' }],
    chips: ['ClickHouse', 'Kafka', 'Python ORM', 'PostgreSQL'],
  },
];
