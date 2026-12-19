import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin, MapPin } from 'lucide-react';
import { marqueeItems, metrics, personalInfo } from '../mock';
import { downloadResume } from '../downloadResume';

const fade = (delay) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-0 md:pt-40">
      <div className="wrap">
        <motion.div {...fade(0)} className="flex flex-wrap items-center gap-3 mb-8">
          <span className="inline-flex items-center gap-2.5 rounded-full border hairline bg-surface px-4 py-2 text-sm font-medium">
            <span className="dot-live" /> Available immediately · $12/hr · paid trial first
          </span>
          <span className="inline-flex items-center gap-1.5 text-sm text-muted2">
            <MapPin size={15} className="text-accent2" /> Lahore, Pakistan — working worldwide, 100% remote
          </span>
        </motion.div>

        <motion.h1 {...fade(0.08)} className="font-display font-semibold tracking-[-0.03em] leading-[0.98] text-[clamp(2.6rem,8.5vw,6rem)] max-w-5xl">
          I build AI systems<br className="hidden sm:block" /> that <span className="text-accent2">ship</span>, scale,<br className="hidden sm:block" /> and stay up.
        </motion.h1>

        <motion.p {...fade(0.16)} className="lead mt-8 max-w-2xl text-lg">
          I'm <strong className="text-[var(--ink)] font-semibold">Hammad Ehsan Ullah</strong>, a Full Stack AI Engineer and
          Backend &amp; AI Systems Architect with 4+ years and 55+ delivered projects — multi-agent
          workflows, real-time voice AI, and production SaaS backends for founders and product teams.
        </motion.p>

        <motion.div {...fade(0.24)} className="mt-10 flex flex-wrap items-center gap-3">
          <a href="#projects" className="btn-primary">See the work <ArrowDown size={17} /></a>
          <button type="button" onClick={downloadResume} className="btn-ghost"><Download size={17} /> Download resume</button>
          <div className="flex items-center gap-2 ml-1">
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"
              className="flex h-12 w-12 items-center justify-center rounded-full border hairline hover:border-[var(--accent)] hover:text-accent2 transition-colors"><Github size={19} /></a>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
              className="flex h-12 w-12 items-center justify-center rounded-full border hairline hover:border-[var(--accent)] hover:text-accent2 transition-colors"><Linkedin size={19} /></a>
            <a href={personalInfo.kaggle} target="_blank" rel="noopener noreferrer" aria-label="Kaggle profile" title="Kaggle"
              className="flex h-12 w-12 items-center justify-center rounded-full border hairline hover:border-[var(--accent)] hover:text-accent2 transition-colors">
              <svg width="17" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7.6 2.4v19.2H4.2V2.4h3.4Zm2.1 10.2 6.9-8.2h4.1l-6.4 7.5 7 9.7h-4.1l-5.2-7.4-2.3 2.6v4.8H6.3V2.4h3.4v10.2Z" transform="translate(1.2 0) scale(0.92)"/></svg>
            </a>
          </div>
        </motion.div>

        <motion.div {...fade(0.32)} className="mt-14 md:mt-20 grid grid-cols-2 lg:grid-cols-4 border-y hairline">
          {metrics.map((m, i) => (
            <div key={m.label} className={`py-7 pr-4 ${i > 0 ? 'pl-5 border-l hairline' : ''} ${i === 2 ? 'max-lg:border-l-0 max-lg:pl-0' : ''}`}>
              <p className="metric-num">{m.value}</p>
              <p className="mt-2 text-sm text-muted2 leading-snug">{m.label}</p>
            </div>
          ))}
        </motion.div>

        <motion.a {...fade(0.4)} href="https://patchloop-web.netlify.app" target="_blank" rel="noopener noreferrer"
          className="group mt-10 flex flex-col gap-2 rounded-2xl bg-accent-soft p-6 sm:flex-row sm:items-center sm:justify-between md:p-8">
          <div>
            <p className="kicker mb-2">Flagship — IssueToPR AI</p>
            <p className="font-display text-xl md:text-2xl font-semibold leading-snug">
              A 6-agent AI team turns a GitHub bug into a tested, human-approved pull request.
            </p>
            <p className="text-muted2 mt-1 text-sm">Live demo with real PRs · MCP server · LangSmith tracing</p>
          </div>
          <span className="inline-flex items-center gap-1 font-semibold text-accent2 whitespace-nowrap">
            Try it live <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </motion.a>
      </div>

      <div className="mt-14 md:mt-20 border-t hairline py-5 overflow-hidden" aria-hidden="true">
        <div className="marquee">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="font-mono2 text-sm text-faint whitespace-nowrap">{item} <span className="text-accent2 ml-10">·</span></span>
          ))}
        </div>
      </div>
    </section>
  );
}
