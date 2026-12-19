import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, Mail, Phone } from 'lucide-react';
import { contact } from '../mock';
import { downloadResume } from '../downloadResume';
import { Reveal } from './Reveal';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* clipboard unavailable */ }
  };

  return (
    <section id="contact" className="section">
      <div className="wrap">
        <Reveal>
          <p className="kicker mb-4">09 — Contact</p>
          <h2 className="h2 max-w-3xl">Have a product to build, or a system that's stuck?</h2>
          <p className="lead mt-5 max-w-2xl">
            I'm available immediately at $12/hr, 40+ hours a week, 100% remote.
            Start with a small paid trial — if the first task isn't right, don't continue.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-12 grid gap-5 lg:grid-cols-[1.2fr_1fr]">
          <div className="rounded-2xl bg-[var(--ink)] p-7 text-[var(--paper)] md:p-10">
            <p className="font-mono2 text-xs uppercase tracking-[0.16em] opacity-60">Fastest reply — email</p>
            <a href={`mailto:${contact.email}?subject=${encodeURIComponent('Project inquiry — via iamhammaddevx.app')}`}
              className="font-display mt-4 block break-all text-2xl font-semibold leading-tight hover:underline underline-offset-4 md:text-3xl">
              {contact.email}
            </a>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`mailto:${contact.email}?subject=${encodeURIComponent('Project inquiry — via iamhammaddevx.app')}`}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[var(--accent)] px-6 font-semibold text-[var(--accent-ink)] transition-transform hover:-translate-y-0.5">
                <Mail size={17} /> Send an email
              </a>
              <button onClick={copyEmail}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/25 px-6 font-semibold transition-colors hover:border-white/60">
                {copied ? <Check size={17} /> : <Copy size={17} />} {copied ? 'Copied' : 'Copy email'}
              </button>
            </div>
            <p className="mt-8 flex items-center gap-2 text-sm opacity-70">
              <Phone size={15} /> {contact.phone} · Lahore, Pakistan (PKT, UTC+5)
            </p>
          </div>

          <div className="flex flex-col gap-5">
            {contact.social.map((s) => (
              <a key={s.platform} href={s.url} target="_blank" rel="noopener noreferrer"
                className="card group flex items-center justify-between p-6">
                <span>
                  <span className="font-display block text-lg font-semibold">{s.platform}</span>
                  <span className="text-sm text-faint">{s.url.replace('https://www.', '').replace('https://', '')}</span>
                </span>
                <ArrowUpRight size={20} className="text-faint transition-all group-hover:text-accent2 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ))}
            <button type="button" onClick={downloadResume} className="card group flex w-full items-center justify-between p-6 text-left">
              <span>
                <span className="font-display block text-lg font-semibold">Resume</span>
                <span className="text-sm text-faint">One-page PDF — direct download</span>
              </span>
              <Download size={20} className="text-faint transition-colors group-hover:text-accent2" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
