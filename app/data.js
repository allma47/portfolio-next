// EDIT ME: all site content lives here.
export const BRAND = 'ALL MA';           // initials or brand name
export const NAME = 'ALL MAHDIe';
export const CONTACTS = [
  { label: 'Email', value: 'Mahdi @example.com' },
  { label: 'WhatsApp', value: '+213 123 45 67' },
  { label: 'Telegram', value: '@reevs47' },
];
export const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/your-username' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/your-username' },
  { label: 'Telegram', href: 'https://t.me/your_handle' },
];

export const heroFlow = [
  { label: 'WhatsApp / Email Trigger', badge: 'trigger' },
  { label: 'AI Qualification & RAG Agent', badge: '1.4s' },
  { label: 'QA Verification Node', badge: 'pass' },
  { label: 'CRM Sync & Draft Reply', badge: 'synced' },
  { label: 'Advanced Chatbot and Lead Capture', badge: 'New Lead Added' },
];

export const projects = [
  {
    id: 'inquiry-engine',
    tag: 'Multi-Agent Orchestration',
    title: 'AI Travel Inquiry & QA Reply Engine',
    problem: 'Slow, inconsistent replies to travel inquiries in several languages.',
    summary: 'Automated multilingual (English, French, Arabic/Darija) inquiry processing. Extracts trip requirements, queries a structured Markdown RAG knowledge base for accurate package pricing, drafts tailored email replies, and runs a secondary QA verification agent before saving to Gmail Drafts for one-click staff approval.',
    metrics: ['3 min → 15 sec response time', 'Human-in-the-loop QA'],
    stack: ['n8n', 'Gemini 2.5 Flash', 'RAG / Vector Search', 'Gmail API', 'Google Sheets'],
    flow: ['Gmail', 'Extract', 'RAG', 'QA', 'Draft'],
    breakdown: [
      'Gmail trigger picks up a new inquiry and detects its language.',
      'An extraction agent pulls destination, dates, travelers and budget into structured JSON.',
      'A RAG step queries the Markdown knowledge base for the matching package and pricing.',
      'A drafting agent writes a tailored reply in the client language.',
      'A second QA agent checks facts and prices against the knowledge base.',
      'The verified reply is saved to Gmail Drafts and the lead is logged to Google Sheets for staff approval.',
    ],
  },
  {
    id: 'lead-qualifier',
    tag: 'Conversational AI & Voice',
    title: 'Omnichannel WhatsApp & Telegram Lead Qualifier',
    problem: 'Leads going cold outside office hours, and voice notes nobody has time to listen to.',
    summary: '24/7 conversational booking assistant on the official Meta WhatsApp Cloud API. Transcribes voice notes natively, handles edge cases with deterministic fallback logic, qualifies budgets and dates, and logs structured leads into CRM sheets.',
    metrics: ['Voice + text support', 'Official Meta API compliant'],
    stack: ['n8n', 'Whisper-large-v3', 'Meta Cloud API', 'Structured Output Parsers'],
    flow: ['WhatsApp', 'Whisper', 'Agent', 'Rules', 'CRM'],
    breakdown: [
      'Meta Cloud API webhook receives text or voice messages.',
      'Voice notes are transcribed with Whisper before reaching the agent.',
      'A conversational agent asks for budget, dates and destination, returning structured output.',
      'Deterministic fallback logic handles unclear or off-topic messages.',
      'Qualified leads are written to the CRM sheet and the team is notified.',
    ],
  },
  {
    id: 'predeparture',
    tag: 'Lifecycle & Document OCR',
    title: 'Automated 60/30/7-Day Pre-Departure & Visa Engine',
    problem: 'Missed document deadlines and manual reminder chasing before each trip.',
    summary: 'Zero-touch client onboarding pipeline triggered via form webhooks. Calculates exact pre-trip date offsets, extracts passport/document data via OCR, and dispatches automated WhatsApp/Telegram document checklists and reminders at 60, 30 and 7 days before departure.',
    metrics: ['100% on-time reminders', 'Automated OCR extraction'],
    stack: ['n8n', 'Tally Webhooks', 'Vision OCR', 'Sheet-Side Filtering'],
    flow: ['Form', 'OCR', 'Dates', 'Cron', 'Message'],
    breakdown: [
      'A Tally form submission hits an n8n webhook with trip details and document uploads.',
      'Vision OCR extracts passport and document fields into the booking sheet.',
      'Code nodes calculate the 60, 30 and 7-day offsets from the departure date.',
      'A daily cron filters the sheet for reminders due today.',
      'WhatsApp or Telegram messages with the right document checklist are sent and logged.',
    ],
  },
  {
    id: 'infrastructure',
    tag: 'DevOps & Data Privacy',
    title: 'Hardened Self-Hosted Cloud Infrastructure',
    problem: 'Per-task SaaS fees and client data living on third-party platforms.',
    summary: 'Dedicated, cost-predictable Linux VPS deployments running containerized n8n instances. Configured with SSH key-only authentication, reverse proxies, automated Docker Compose backup/update pipelines, and memory-optimized data filtering so clients own their data with no per-task markups.',
    metrics: ['Zero per-execution fees', 'Full data sovereignty'],
    stack: ['Ubuntu 24.04 LTS', 'Docker Compose', 'Reverse Proxy', 'Linux Hardening'],
    flow: ['VPS', 'Docker', 'n8n', 'Proxy', 'Backups'],
    breakdown: [
      'One dedicated VPS per client, with SSH key-only authentication and a firewall.',
      'n8n runs in Docker Compose with persistent volumes.',
      'A reverse proxy handles HTTPS certificates automatically.',
      'Scheduled backup and update scripts keep the instance current and recoverable.',
      'Workflows filter data at the source to stay within memory limits.',
    ],
  },
];

export const principles = [
  { icon: 'user', title: 'Human-in-the-Loop Safeguards', body: 'Critical client communications are staged as smart drafts with automated QA checks rather than blind auto-sending.' },
  { icon: 'split', title: 'Deterministic + AI Hybrid Logic', body: 'LLMs handle language and extraction; strict JavaScript nodes and database formulas handle math, dates and routing.' },
  { icon: 'server', title: 'Official APIs & Self-Hosted Ownership', body: 'Built on official Meta and Google APIs and self-hosted Docker environments. No brittle scrapers, no runaway SaaS bills.' },
];

export const stack = ['n8n', 'Docker', 'Ubuntu 24.04', 'Caddy', 'Supabase', 'Gemini', 'Whisper', 'Meta Cloud API', 'Gmail API', 'Google Sheets', 'JavaScript', 'Next.js'];

export const auditSteps = [
  'We map one repetitive process in your business.',
  'I show where automation helps and where a human should stay in the loop.',
  'You leave with a clear scope, even if we never work together.',
];
