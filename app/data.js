// EDIT ME: all site content lives here.
export const BRAND = 'ALL MA';           // initials or brand name
export const NAME = 'ALL MAHDI';
export const CONTACTS = [
  { label: 'Email', value: 'Mahdi@example.com' },
  { label: 'WhatsApp', value: '+213 123 45 67' },
  { label: 'Telegram', value: '@47' },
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
    id: 'inquiry-hub',
    tag: 'Lead Management & CRM Pipeline',
    title: 'Travel Agency Inquiry Hub',
    problem: 'Inquiries arrive from a website form and a shared inbox, get re-typed into spreadsheets by hand, and there is no consistent way to tell which lead to answer first.',
    summary: 'Centralized lead pipeline for travel agencies. Website-form and Gmail inquiries are validated, stored as structured leads in Supabase, scored with transparent business rules and tracked from new to won or lost. A reply is drafted only when information is missing, and complete leads go straight to an agent for follow-up.',    metrics: ['Rule-based lead priority', 'Human-in-the-loop drafts', 'Full lead lifecycle tracking'],
    stack: ['n8n', 'Google Gemini', 'Supabase', 'Gmail API', 'Telegram Bot API'],
    flow: ['Form / Gmail', 'Validate', 'Score', 'Supabase', 'Notify'],
    breakdown: [
      'An authenticated webhook receives website-form submissions, and a Gmail trigger picks up new email inquiries while filtering out promotions and no-reply senders.',
      'For emails, Gemini extracts destination, dates, passengers, budget and travel type into a strict JSON schema. Email text is treated as data, never as instructions.',
      'Deterministic nodes validate dates, passenger counts, budgets, currencies and travel types, then list exactly which details are still missing.',
      'Each inquiry is matched against existing leads so follow-ups update the same record instead of creating duplicates.',
      'A transparent rule set scores urgency, budget per person, group size and travel type, and stores the reasons next to the high, medium or low priority.',
      'Missing details trigger a Gemini-drafted reply in the customer language, saved to Gmail Drafts for the agent to review and send. Nothing is auto-sent.',
      'The agent team gets a Telegram alert with the priority and missing items. Sending a reply or updating the status webhook moves the lead through its lifecycle, and workflow errors alert the admin.',
      'If details are missing, Gemini drafts a request for only those details and saves it to Gmail Drafts for review. Complete leads skip the draft.',
      'The agent gets a Telegram alert either way, and sent replies or status updates move the lead from new to won or lost.',    
    ],
  },
  {
    id: 'lead-qualifier',
    tag: 'Conversational AI & Voice',
    title: 'Omnichannel WhatsApp & Telegram Lead Qualifier',
    problem: 'Leads going cold outside office hours, and voice notes nobody has time to listen to.',
    summary: 'Centralized lead pipeline for travel agencies. Website-form and Gmail inquiries are validated, stored as structured leads in Supabase, scored with transparent business rules and tracked from new to won or lost. Missing details trigger a Gemini-drafted reply in Gmail Drafts for agent review, and the team is alerted on Telegram.',    metrics: ['Voice + text support', 'Official Meta API compliant'],
    stack: ['n8n', 'Whisper-large-v3', 'Meta Cloud API', 'Structured Output Parsers'],
    flow: ['WhatsApp', 'Whisper', 'Agent', 'Rules', 'CRM'],
        breakdown: [
      'A webhook receives website-form submissions, and a Gmail trigger picks up new email inquiries.',
      'Gemini extracts destination, dates, passengers and budget from emails into a strict JSON schema.',
      'Deterministic nodes validate dates, numbers and currencies, and list exactly what is still missing.',
      'Business rules score each lead for urgency, budget and group size, and store the reasons with the priority.',
      'Missing details trigger a Gemini-drafted reply saved to Gmail Drafts for the agent to review. Nothing is auto-sent.',
      'A Telegram alert notifies the agents, and sent replies or status updates move the lead from new to won or lost.',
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
