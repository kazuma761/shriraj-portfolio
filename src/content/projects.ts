export type Project = {
  id: string;
  title: string;
  subtitle: string;
  year?: string;
  monogram: string;
  checks: string[];
  concept: string;
  process: string[];
  tools: string[];
  note?: string;
  /** Short highlight shown on the card itself. */
  badge?: string;
  /** Card spans two grid columns on wide screens. */
  wide?: boolean;
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    id: 'auto-router',
    title: 'Auto-Router',
    subtitle: 'Open-source model router for AI agents',
    year: '2026',
    monogram: 'R',
    badge: 'Open source',
    wide: true,
    checks: ['Routes every query to the right model', 'Teams stop hitting token limits', 'About 25% more productive employees', 'Works with 8 providers, OpenAI to OpenRouter'],
    concept:
      'A router that sits behind the coding agents a company already uses, such as Codex, Claude or Gemini. My own decision model sends each query to the model it actually needs, so the organisation spends its tokens where they count and employees stop running into limits.',
    process: [
      'Built a custom decision model that reads each query and decides how much model it needs: a flagship reasoning model for a hard problem, a small fast one for a quick email to the CTO.',
      'Optimises the organisation’s token budget, so employees stop running out of tokens and hitting usage limits.',
      'Teams using it are about 25% more productive.',
      'Routes across API keys from eight frontier-model providers, including OpenAI, Anthropic, Google, DeepSeek and OpenRouter, and picks the skills each query needs.',
      'Released as open source.',
    ],
    tools: ['Python', 'FastAPI', 'Custom decision model', 'OpenAI-compatible APIs', 'OpenRouter'],
  },
  {
    id: 'akira',
    title: 'Akira',
    subtitle: 'Vibe-coding platform',
    year: '2025',
    monogram: 'A',
    badge: 'AI Summit India 2026',
    checks: ['Turns a prompt into a working website', 'Multi-agent orchestration', 'Runs in isolated E2B sandboxes', 'One-click deploy to your GitHub'],
    concept:
      'A vibe-coding platform: describe a website in one prompt and a team of agents plans it, writes it and runs it in an isolated E2B sandbox, then deploys it to your own GitHub in one click.',
    process: [
      'Designed the multi-agent orchestration: a planning agent and execution agents working on one task in real time.',
      'Built secure, isolated code execution on E2B sandboxes.',
      'Built the project ingestion pipeline and the one-click GitHub deployment flow.',
      'Added auth with Clerk and payments with Dodo Payments; deployed on Vercel with a Supabase backend.',
    ],
    tools: ['React', 'Node.js', 'E2B Sandbox', 'Supabase', 'Inngest', 'Clerk', 'Dodo Payments', 'Vercel'],
    note: 'Selected for AI Summit India 2026.',
  },
  {
    id: 'smart-printing',
    title: 'Smart Printing',
    subtitle: 'Distributed cloud printing · Fluxella',
    year: '2025',
    monogram: 'P',
    checks: ['28,000+ users since 2025', '6,000 pages a day', 'Distributed system behind every print'],
    concept:
      'A self-service cloud printing system. People send a document from their phone and pick up the print; a distributed backend queues, routes and tracks every job. In continuous production use since 2025.',
    process: [
      'Designed it as a distributed system: a cloud job queue with real-time routing to the printers.',
      'Serves 28,000+ users and about 6,000 pages a day.',
      'Built direct printer integration and live job tracking.',
      'Built monitoring for uptime and throughput.',
    ],
    tools: ['Python', 'Node.js', 'PostgreSQL', 'Azure'],
  },
  {
    id: 'multilingual-crm',
    title: 'Multilingual AI CRM',
    subtitle: 'Voice AI for admissions · Freelance',
    year: '2025',
    monogram: 'M',
    checks: ['400+ student conversations a day', '2–5 s average response', 'Regional languages via Sarvam AI'],
    concept:
      'A production voice AI system wired into the Meritto CRM. It answers prospective students in their own language, in real time, during admissions season.',
    process: [
      'Integrated Sarvam AI for regional-language speech-to-text, translation and audio replies.',
      'Built REST APIs and webhook automation with 2–5 second average latency.',
      'Implemented a RAG query engine (LangChain + FAISS) over the institution’s knowledge base.',
      'Shipped a CSV analytics dashboard for the admissions team.',
    ],
    tools: ['Python', 'FastAPI', 'LangChain', 'FAISS', 'Sarvam AI', 'Meritto CRM'],
  },
  {
    id: 'demandsense',
    title: 'DemandSense',
    subtitle: 'SKU-level demand forecasting',
    year: '2026',
    monogram: 'D',
    checks: ['LightGBM + Prophet hybrid', '17% lower error than a moving-average baseline', 'Reorder alerts over FastAPI'],
    concept:
      'An AI supply-chain platform that predicts demand per product and warehouse from sales history, seasonality and outside signals such as holidays, promotions and weather.',
    process: [
      'Engineered a hybrid LightGBM + Prophet pipeline that cut MAPE by 17% against moving-average baselines.',
      'Built lag features, rolling averages and holiday flags from a Kaggle demand dataset.',
      'Served forecasts, accuracy and reorder-point alerts from a FastAPI backend.',
      'Designed a Next.js dashboard for demand trends, forecast-vs-actual and inventory health.',
    ],
    tools: ['Python', 'FastAPI', 'Next.js', 'LightGBM', 'Prophet', 'PostgreSQL'],
  },
];
