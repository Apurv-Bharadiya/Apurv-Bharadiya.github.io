import { useState, type FormEvent } from 'react';
import {
  Mail,
  Copy,
  Check,
  MapPin,
  ArrowUpRight,
  Send,
  FileText,
} from 'lucide-react';
import { PERSON } from '../data/content';

const TOPICS = [
  'Research Collaboration',
  'Flood / GIS Project',
  'Internship / Role',
  'General Inquiry',
];

export function ContactSection({ onOpenResume }: { onOpenResume: () => void }) {
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSON.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const buildMailBody = () => {
    const lines = [
      `Hi Apurv,`,
      ``,
      message.trim() || `I'd like to connect regarding ${topic}.`,
      ``,
      `— ${name.trim() || 'Visitor'}${senderEmail.trim() ? ` (${senderEmail.trim()})` : ''}`,
    ];
    return lines.join('\n');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[${topic}] Message from ${name.trim() || 'Portfolio Visitor'}`);
    const body = encodeURIComponent(buildMailBody());
    window.location.href = `mailto:${PERSON.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyDraft = () => {
    const full = `To: ${PERSON.email}\nSubject: [${topic}] Message from ${name.trim() || 'Visitor'}\n\n${buildMailBody()}`;
    navigator.clipboard.writeText(full);
    setCopiedDraft(true);
    setTimeout(() => setCopiedDraft(false), 2000);
  };

  return (
    <section
      id="contact"
      className="mt-24 rounded-2xl border border-zinc-200 bg-white/85 p-7 sm:p-10 shadow-sm backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/85"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Availability, Direct Email & Academic/Code Links */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              Open to Research, GIS &amp; Water Engineering Roles
            </div>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
              Let&apos;s talk water, GIS, or open tools.
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              Whether you&apos;re a researcher, engineering team, or recruiter looking for flood modeling, remote sensing, or Python GIS automation—reach out directly.
            </p>
          </div>

          <div className="space-y-3 rounded-xl border border-zinc-200 bg-zinc-50/80 p-4 dark:border-zinc-800 dark:bg-black/70">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <Mail className="h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-400" />
                <a
                  href={`mailto:${PERSON.email}`}
                  className="truncate font-mono text-xs sm:text-sm font-medium text-zinc-900 hover:text-cyan-600 dark:text-zinc-100 dark:hover:text-cyan-400"
                >
                  {PERSON.email}
                </a>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex shrink-0 items-center gap-1 rounded-md border border-zinc-300 bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-zinc-600 dark:text-zinc-400">
              <MapPin className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
              <span>{PERSON.location} · IST (UTC+5:30)</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { label: 'LinkedIn', url: PERSON.links.linkedin },
              { label: 'GitHub', url: PERSON.links.github },
              { label: 'ORCID', url: PERSON.links.orcid },
              { label: 'Google Scholar', url: PERSON.links.scholar },
              { label: 'ResearchGate', url: PERSON.links.researchgate },
            ].map((item) => (
              <a
                key={item.label}
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-zinc-300 px-3 py-1.5 text-xs font-medium text-zinc-700 transition hover:border-cyan-500 hover:text-cyan-700 dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
              >
                {item.label}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ))}
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-500/40 bg-indigo-500/10 px-3 py-1.5 text-xs font-medium text-indigo-700 transition hover:bg-indigo-500/20 dark:text-indigo-300"
            >
              <FileText className="h-3.5 w-3.5" />
              View / Print Résumé
            </button>
          </div>
        </div>

        {/* Right Column: Interactive Message Composer */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 space-y-4 rounded-xl border border-zinc-200 bg-zinc-50/70 p-5 sm:p-6 dark:border-zinc-800 dark:bg-black/75"
        >
          <div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
              Select Topic
            </span>
            <div className="mt-2 flex flex-wrap gap-2">
              {TOPICS.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTopic(t)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                    topic === t
                      ? 'border-cyan-500 bg-cyan-500/15 text-cyan-800 dark:text-cyan-300'
                      : 'border-zinc-300 text-zinc-600 hover:border-zinc-500 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-600'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="contact-name"
                className="block font-mono text-[11px] uppercase tracking-wider text-zinc-500"
              >
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Dr. / Eng. Name"
                className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-cyan-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
              />
            </div>
            <div>
              <label
                htmlFor="contact-email"
                className="block font-mono text-[11px] uppercase tracking-wider text-zinc-500"
              >
                Your Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                placeholder="you@organization.com"
                className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-cyan-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-msg"
              className="block font-mono text-[11px] uppercase tracking-wider text-zinc-500"
            >
              Message
            </label>
            <textarea
              id="contact-msg"
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share details about your project, research idea, or role..."
              className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-cyan-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 dark:bg-white dark:text-black"
            >
              <Send className="h-4 w-4" />
              Open in Mail App
            </button>
            <button
              type="button"
              onClick={handleCopyDraft}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 px-4 py-2.5 text-xs font-medium text-zinc-700 transition hover:bg-zinc-200 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-900"
            >
              {copiedDraft ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                  Draft Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy Message Text
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
