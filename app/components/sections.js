'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, ChevronRight, Copy, GitMerge, Send, Server, Terminal, UserCheck, X } from 'lucide-react';
import { BRAND, NAME, CONTACTS, SOCIALS, heroFlow, projects, principles, stack, auditSteps } from '../data';

const wrap = 'mx-auto w-full max-w-6xl px-5';
const mono = 'font-mono text-xs';
const btnPrimary = 'inline-flex items-center justify-center gap-2 rounded-md bg-emerald-500 px-4 py-2.5 text-sm font-medium text-zinc-950 transition hover:bg-emerald-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400';
const btnSecondary = 'inline-flex items-center justify-center gap-2 rounded-md border border-zinc-800 bg-card px-4 py-2.5 text-sm font-medium text-zinc-50 transition hover:border-zinc-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400';

function SectionHead({ tag, title, text }) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className={`${mono} text-emerald-500`}>{tag}</p>
      <h2 className="mt-2 text-3xl font-semibold tracking-tight">{title}</h2>
      {text && <p className="mt-3 text-zinc-400">{text}</p>}
    </div>
  );
}

export function Nav() {
  const links = [['Solutions', '#solutions'], ['Architecture', '#architecture'], ['How It Works', '#contact'], ['Tech Stack', '#stack']];
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md">
      <div className={`${wrap} flex h-14 items-center justify-between gap-4`}>
        <a href="#top" className="flex items-center gap-3 font-mono text-sm">
          <span>[{BRAND}]</span>
          <span className="hidden items-center gap-2 text-xs text-zinc-400 sm:flex">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Available for Projects
          </span>
        </a>
        <nav className="hidden items-center gap-6 text-sm text-zinc-400 md:flex" aria-label="Main">
          {links.map(([l, h]) => <a key={h} href={h} className="transition hover:text-zinc-50">{l}</a>)}
        </nav>
        <a href="#contact" className={`${btnPrimary} !py-1.5`}>Book a Workflow Audit</a>
      </div>
    </header>
  );
}

function FlowCard() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setActive((a) => (a + 1) % (heroFlow.length + 1)), 1400);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="rounded-xl border border-zinc-800 bg-card p-5">
      <div className="mb-4 flex items-center justify-between">
        <span className={`${mono} text-zinc-400`}>workflow / inquiry-to-draft</span>
        <span className={`${mono} flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-emerald-400`}>
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Live
        </span>
      </div>
      <ol>
        {heroFlow.map((n, i) => {
          const on = i < active;
          return (
            <li key={n.label}>
              <motion.div
                animate={{ borderColor: on ? '#10b981' : '#27272a' }}
                className="flex items-center justify-between rounded-lg border bg-zinc-950 px-3 py-2.5"
              >
                <span className="text-sm">{n.label}</span>
                <span className={`${mono} ${on ? 'text-emerald-400' : 'text-zinc-500'}`}>{n.badge}</span>
              </motion.div>
              {i < heroFlow.length - 1 && <div className={`mx-auto h-4 w-px ${i < active - 1 ? 'bg-emerald-500' : 'bg-zinc-800'}`} />}
            </li>
          );
        })}
      </ol>
      <div className="mt-4 flex flex-wrap gap-2">
        {['1.4s avg run', '99.9% Uptime', 'Zero API Bans'].map((b) => (
          <span key={b} className={`${mono} rounded border border-zinc-800 px-2 py-1 text-zinc-400`}>{b}</span>
        ))}
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className={`${wrap} grid items-center gap-12 py-20 lg:grid-cols-2 lg:py-28`}>
      <div>
        <span className={`${mono} inline-block rounded-full border border-zinc-800 bg-card px-3 py-1 text-zinc-400`}>AI Automation & Self-Hosted Infrastructure</span>
        <h1 className="mt-6 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">Turn Repetitive Operations Into Reliable AI Workflows.</h1>
        <p className="mt-5 max-w-xl text-lg text-zinc-400">I architect production-grade n8n agents, WhatsApp/Telegram lead engines, and self-hosted automation infrastructure that cut manual admin work by 80%, with human-in-the-loop safety built in.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#solutions" className={btnPrimary}>Explore Live Workflows <ArrowRight size={16} /></a>
          <a href="#architecture" className={btnSecondary}><Terminal size={16} /> View System Architecture</a>
        </div>
      </div>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <FlowCard />
      </motion.div>
    </section>
  );
}

function MiniFlow({ nodes }) {
  return (
    <div className="flex flex-wrap items-center gap-1" aria-hidden="true">
      {nodes.map((n, i) => (
        <span key={n} className="flex items-center gap-1">
          <span className={`${mono} rounded border border-zinc-800 bg-zinc-950 px-2 py-1 text-zinc-300`}>{n}</span>
          {i < nodes.length - 1 && <ChevronRight size={12} className="text-emerald-500" />}
        </span>
      ))}
    </div>
  );
}

function Badges({ items, accent }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((b) => (
        <span key={b} className={`${mono} rounded-full border px-2.5 py-1 ${accent ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400' : 'border-zinc-800 text-zinc-400'}`}>{b}</span>
      ))}
    </div>
  );
}

function ProjectMedia({ media, title }) {
  if (!media) return null;
  const shots = media.screenshots ?? [];
  const video = media.video;
  if (!shots.length && !video) return null;
  return (
    <div className="mt-6 space-y-4">
      <h4 className="text-sm font-medium">Demo</h4>
      {video && (
        <div className="overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950">
          {video.embed ? (
            <iframe
              src={video.embed}
              title={`${title} demo video`}
              className="aspect-video w-full"
              loading="lazy"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <video
              src={video.src}
              poster={video.poster}
              className="aspect-video w-full"
              controls
              muted
              playsInline
              preload="none"
              aria-label={`${title} demo video`}
            />
          )}
        </div>
      )}
      {shots.map((shot) => (
        <figure key={shot.src} className="overflow-hidden rounded-lg border border-zinc-800">
          <Image
            src={shot.src}
            alt={shot.alt}
            width={shot.width}
            height={shot.height}
            sizes="(min-width: 768px) 42rem, 100vw"
            className="h-auto w-full"
          />
          {shot.caption && <figcaption className="px-3 py-2 text-xs text-zinc-500">{shot.caption}</figcaption>}
        </figure>
      ))}
    </div>
  );
}

function Modal({ p, onClose }) {
  useEffect(() => {
    const h = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', h);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', h); document.body.style.overflow = ''; };
  }, [onClose]);
  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        role="dialog" aria-modal="true" aria-label={p.title}
        initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 16, opacity: 0 }}
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-zinc-800 bg-card p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className={`${mono} text-emerald-500`}>{p.tag}</p>
            <h3 className="mt-1 text-xl font-semibold">{p.title}</h3>
          </div>
          <button onClick={onClose} aria-label="Close" className="rounded p-1 text-zinc-400 hover:text-zinc-50"><X size={18} /></button>
        </div>
        <p className="mt-4 text-sm text-zinc-400"><span className="text-zinc-50">Problem: </span>{p.problem}</p>
        <h4 className="mt-6 text-sm font-medium">How it works</h4>
        <ol className="mt-3 space-y-3">
          {p.breakdown.map((s, i) => (
            <li key={i} className="flex gap-3 text-sm text-zinc-400">
              <span className={`${mono} mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border border-zinc-800 text-emerald-400`}>{i + 1}</span>
              {s}
            </li>
          ))}
        </ol>
        <ProjectMedia media={p.media} title={p.title} />
        <div className="mt-6 space-y-3">
          <Badges items={p.metrics} accent />
          <Badges items={p.stack} />
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Projects() {
  const [open, setOpen] = useState(null);
  return (
    <section id="solutions" className={`${wrap} scroll-mt-14 py-20`}>
      <SectionHead tag="// featured systems" title="Automation systems in production" text="Each one solves a specific operational bottleneck. Open a card for the full architecture." />
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((p) => (
          <article key={p.id} className={`flex flex-col gap-4 rounded-xl border border-zinc-800 bg-card p-6 transition hover:border-zinc-700 ${projects.length % 2 === 1 && p.id === projects[projects.length - 1].id ? 'md:col-span-2' : ''}`}>            <span className={`${mono} text-emerald-500`}>{p.tag}</span>
            <h3 className="text-lg font-semibold">{p.title}</h3>
            <p className="text-sm text-zinc-400">{p.summary}</p>
            <MiniFlow nodes={p.flow} />
            <Badges items={p.metrics} accent />
            <Badges items={p.stack} />
            <button onClick={() => setOpen(p)} className={`${btnSecondary} mt-auto self-start`}>Full architecture breakdown <ArrowRight size={14} /></button>
          </article>
        ))}
      </div>
      <AnimatePresence>{open && <Modal p={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}

const icons = { user: UserCheck, split: GitMerge, server: Server };

export function Principles() {
  return (
    <section id="architecture" className={`${wrap} scroll-mt-14 py-20`}>
      <SectionHead tag="// principles" title="Production-first engineering" text="Why these automations keep working after the demo." />
      <div className="grid gap-5 md:grid-cols-3">
        {principles.map((p) => {
          const Icon = icons[p.icon];
          return (
            <div key={p.title} className="rounded-xl border border-zinc-800 bg-card p-6">
              <Icon size={20} className="text-emerald-500" />
              <h3 className="mt-4 font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-zinc-400">{p.body}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function Stack() {
  return (
    <section id="stack" className={`${wrap} scroll-mt-14 py-12`}>
      <p className={`${mono} mb-4 text-emerald-500`}>// tech stack</p>
      <Badges items={stack} />
    </section>
  );
}

function CopyPill({ label, value }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(value); setDone(true); setTimeout(() => setDone(false), 1500); } catch {}
  };
  return (
    <button onClick={copy} className={`${mono} flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950 px-3 py-1.5 text-zinc-300 transition hover:border-zinc-700`}>
      <span className="text-zinc-500">{label}</span> {value}
      {done ? <Check size={12} className="text-emerald-500" /> : <Copy size={12} />}
    </button>
  );
}

const field = 'mt-1.5 w-full rounded-md border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-50 placeholder:text-zinc-600 focus:border-emerald-500 focus:outline-none';

export function Contact() {
  const [state, setState] = useState('idle');
  async function submit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setState('sending');
    try {
      const url = process.env.NEXT_PUBLIC_WEBHOOK_URL; // optional: point this at an n8n webhook
      if (url) {
        const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
        if (!r.ok) throw new Error('bad response');
      } else {
        await new Promise((r) => setTimeout(r, 900)); // simulated submission
      }
      setState('done');
    } catch { setState('error'); }
  }
  return (
    <section id="contact" className={`${wrap} scroll-mt-14 py-20`}>
      <div className="grid gap-10 rounded-xl border border-zinc-800 bg-card p-6 md:p-10 lg:grid-cols-2">
        <div>
          <p className={`${mono} text-emerald-500`}>// free 15-minute workflow audit</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight">Ready to automate your agency or operations?</h2>
          <ol className="mt-6 space-y-3">
            {auditSteps.map((s) => (
              <li key={s} className="flex gap-3 text-sm text-zinc-400"><Check size={16} className="mt-0.5 shrink-0 text-emerald-500" />{s}</li>
            ))}
          </ol>
          <div className="mt-8 flex flex-wrap gap-2">{CONTACTS.map((c) => <CopyPill key={c.label} {...c} />)}</div>
        </div>
        {state === 'done' ? (
          <div className="flex flex-col items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-8 text-center" role="status">
            <Check className="text-emerald-500" />
            <h3 className="mt-3 font-semibold">Request received</h3>
            <p className="mt-1 text-sm text-zinc-400">Thanks. I will reply within one business day to schedule your audit.</p>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-4">
            <label className="block text-sm">Name<input name="name" required className={field} placeholder="Your name" /></label>
            <label className="block text-sm">Business / Agency Name<input name="business" required className={field} placeholder="Agency name" /></label>
            <label className="block text-sm">Primary Bottleneck
              <select name="bottleneck" className={field} defaultValue="Lead Response Time">
                {['Lead Response Time', 'WhatsApp/Customer Support', 'Document/Visa Reminders', 'Custom n8n Infrastructure'].map((o) => <option key={o}>{o}</option>)}
              </select>
            </label>
            <label className="block text-sm">Message<textarea name="message" rows={4} className={field} placeholder="What takes up most of your team's time?" /></label>
            <button disabled={state === 'sending'} className={`${btnPrimary} w-full disabled:opacity-60`}>
              {state === 'sending' ? 'Sending…' : <>Request my audit <Send size={14} /></>}
            </button>
            {state === 'error' && <p className="text-sm text-red-400" role="alert">Something went wrong. Please email me directly instead.</p>}
          </form>
        )}
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-zinc-800">
      <div className={`${wrap} flex flex-col items-center justify-between gap-3 py-6 text-sm text-zinc-500 sm:flex-row`}>
        <span>© 2026 {NAME}</span>
        <span className={mono}>Built with Next.js & Self-Hosted Workflows</span>
        <div className="flex gap-4">{SOCIALS.map((s) => <a key={s.label} href={s.href} className="hover:text-zinc-50">{s.label}</a>)}</div>
      </div>
    </footer>
  );
}
