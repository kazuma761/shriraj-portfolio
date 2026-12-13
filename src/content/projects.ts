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
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    id: 'akira',
    title: 'Akira',
    subtitle: 'Prompt-to-app AI coding platform',
    year: '2025',
    monogram: 'A',
    checks: ['Isolated runs in E2B sandboxes', 'Planner and executor agents work together', 'One-click deploy to your own GitHub'],
    concept:
      'A prompt-to-app coding platform where planning and execution agents collaborate in real time, run code safely in isolated sandboxes, and ship the result straight to the user’s GitHub.',
    process: [
      'Built secure, isolated code execution on E2B sandboxes.',
      'Designed the multi-agent session: a planning agent and execution agents working on one task.',
      'Built the project ingestion pipeline and the automated GitHub deployment flow.',
      'Added auth with Clerk and payments with Dodo Payments; deployed on Vercel with a Supabase backend.',
    ],
    tools: ['React', 'Node.js', 'E2B Sandbox', 'Supabase', 'Inngest', 'Clerk', 'Dodo Payments', 'Vercel'],
    note: 'Selected for AI Summit India 2026.',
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
  {
    id: 'smart-printing',
    title: 'Smart Printing',
    subtitle: 'Cloud-connected print kiosk · Fluxella',
    year: '2024',
    monogram: 'P',
    checks: ['3,000+ users since 2024', '1,500–2,000 pages a day', '$1,500+ revenue through Cashfree'],
    concept:
      'A self-service printing kiosk connected to the cloud. Students upload, pay and print, and it has been in continuous production use since 2024.',
    process: [
      'Architected the cloud backend with a real-time print queue and direct printer integration.',
      'Processes 1,500–2,000 pages a day for 3,000+ users.',
      'Integrated Cashfree for end-to-end payments, earning $40–$60 a day.',
      'Built monitoring for uptime and revenue.',
    ],
    tools: ['Python', 'Node.js', 'PostgreSQL', 'Azure', 'Cashfree'],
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
    id: 'nhai-road',
    title: 'NHAI Road Analysis',
    subtitle: 'Road defects from satellite imagery',
    year: '2025',
    monogram: 'N',
    checks: ['Potholes, roundabouts and road types', 'SAM + Swin Transformer segmentation', 'ISRO and NHAI satellite data'],
    concept:
      'Automated pothole detection, roundabout detection and road-type classification from satellite imagery, using a dataset supplied by ISRO and NHAI.',
    process: [
      'Reused the SAM + Swin Transformer approach proven in the landslide research.',
      'Processed the ISRO and NHAI imagery end to end.',
      'Combined segmentation output with OpenStreetMap context.',
      'Designed a modular inference pipeline for real-world deployment.',
    ],
    tools: ['PyTorch', 'OpenCV', 'SAM', 'Swin Transformer', 'OpenStreetMap'],
  },
  {
    id: 'composio-audit',
    title: '100-App Integration Audit',
    subtitle: 'MCP-backed research pipeline',
    monogram: 'C',
    checks: ['Composio MCP as ground truth', 'Web search + LLM fallback', 'Human-verified accuracy scoring'],
    concept:
      'An automated pipeline that audited 100 third-party apps for integration readiness, then turned the results into a product-level map of easy wins and apps that need outreach.',
    process: [
      'Checked each app against the Composio MCP catalog first, then fell back to web search and LLM extraction from live API docs.',
      'Built a human-in-the-loop verification step with seeded sampling and strict and lenient scoring.',
      'Clustered apps by auth model and access type to flag self-serve “easy wins”.',
      'Made it crash-safe with atomic writes and per-app progress, and shipped a live dashboard.',
    ],
    tools: ['Python', 'Composio MCP', 'GPT-4.1-mini', 'Vercel'],
    links: [
      { label: 'Live dashboard', href: 'https://composio-assignment-psi.vercel.app' },
      { label: 'Repository', href: 'https://github.com/kazuma761/composio_assignment' },
    ],
  },
];
