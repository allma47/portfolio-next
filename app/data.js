// EDIT ME: all site content lives here.
export const BRAND = 'ALLMADEV';           // initials or brand name
export const NAME = 'ALLMA AUTOMATIONS';
export const CONTACTS = [
  { label: 'Email', value: 'allmatech@igocorp.app' },
  { label: 'WhatsApp', value: '+213 123 45 67' },
  { label: 'Telegram', value: '@allma_tech' },
];
export const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/your-username' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/your-username' },
  { label: 'Telegram', href: 'https://t.me/allma_tech' },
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
  id: 'inquiry-hub',
  tag: 'Lead Management & CRM Pipeline',
  title: 'Travel Agency Inquiry Hub',
  problem: 'Website inquiries and shared inboxes quickly become difficult to manage. Leads get buried, follow-ups become inconsistent, duplicate submissions clutter records, and urgent booking requests can go unnoticed.',
  summary: 'A centralized workspace that turns website and email inquiries into organized, trackable leads. Every inquiry is checked, prioritized using clear business rules, and kept up to date without creating duplicate records. When important trip details are missing, a reply draft is prepared in the traveler’s language for staff approval. Nothing is ever sent automatically.',
  metrics: [
    'No automatic replies',
    'No duplicate lead records',
    'Clear inquiry prioritization',
    'Full lead lifecycle tracking'
  ],
  stack: ['n8n', 'Google Gemini', 'Supabase', 'Gmail API', 'Telegram Bot API'],
  flow: ['Capture', 'Organize', 'Prioritize', 'Draft & Alert', 'Track'],
  breakdown: [
    'Website forms and Gmail inquiries flow into one workspace, while promotional emails and automated notifications are filtered out.',
    'Traveler messages are converted into structured trip information, including destination, dates, passengers, budget, currency, and travel preferences.',
    'Information is checked before being saved, helping prevent invalid or incomplete records.',
    'Repeated submissions do not create duplicate leads. When travelers update their requests, the existing record is updated and changes are logged.',
    'Every inquiry receives a transparent priority based on departure urgency, budget per person, group size, trip type, and information completeness.',
    'When essential trip details are missing, a reply draft is prepared in the traveler’s language and saved in Gmail for staff approval.',
    'The team receives Telegram notifications with lead priority, missing information, and pending drafts.',
    'Replies and status changes keep the lead pipeline updated, while failures are flagged for human attention instead of going unnoticed.'
  ]
},

   {
    id: 'quotation-assistant',
    tag: 'AI Quotation & Human Approval',
    title: 'AI Travel Quotation Assistant',
    problem: 'Agents spend hours researching options and writing quotations by hand. Prices change and offers expire, and a quote can be sent twice or with outdated prices if nobody checks the details first.',
    summary: 'An approval-based quotation workflow. An agent submits a trip request with selected catalog items. The system validates the input, checks prices against business rules, drafts a day-by-day itinerary in French, and generates a PDF. The quote goes to an approver in Telegram. Only after approval is it rechecked and emailed. Nothing is sent without a human decision.',
    metrics: [
      'Human approval before every send',
      'Prices rechecked before sending',
      'Duplicate quotes blocked',
      'Versioned quote history'
    ],
    stack: ['n8n', 'PostgreSQL', 'Groq LLM', 'Gotenberg', 'Telegram Bot API', 'Gmail API'],
    flow: ['Request', 'Validate', 'Draft', 'Approve', 'Send'],
    breakdown: [
      'The agent submits a request ID and catalog codes with quantities or room-nights through a form.',
      'Input is validated. Malformed lines, repeated codes and invalid numbers are rejected with a clear error.',
      'The trip request and catalog items are loaded from PostgreSQL.',
      'Business rules run in code, not in the AI: expired prices are rejected, destinations must match, currencies must be consistent, and hotel nights cannot exceed the trip length. Totals are calculated in code.',
      'An LLM writes a French day-by-day itinerary using only the listed items. The prompt forbids inventing hotels, flights, prices, availability and booking confirmations.',
      'The HTML is rendered to a PDF with headless Chromium through Gotenberg.',
      'The quote is saved as a new version. A submission key blocks duplicate quotes.',
      'The PDF is sent to a Telegram approval chat with Approve and Reject buttons. Only allowed approvers can act.',
      'On approval, the price is rechecked and the send is claimed atomically, so the same quote cannot go out twice. The PDF is emailed and the quote is marked as sent. Rejections and errors are reported back to the team.'
    ]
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
