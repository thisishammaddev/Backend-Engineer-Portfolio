import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { projects } from '../mock';
import { SectionHead } from './Reveal';

const PAGE = 6;

export default function Projects() {
  const categories = useMemo(() => ['All', ...new Set(projects.map((p) => p.category))], []);
  const [active, setActive] = useState('All');
  const [showAll, setShowAll] = useState(false);
  const filtered = active === 'All' ? projects : projects.filter((p) => p.category === active);
  const visible = showAll ? filtered : filtered.slice(0, PAGE);
  const select = (c) => { setActive(c); setShowAll(false); };

  return (
    <section id="projects" className="section">
      <div className="wrap">
        <SectionHead index="03" kicker="Selected Work" title="Real systems, live links, measurable results."
          lead={`${projects.length} projects from GitHub and client work — agents, voice AI, automation pipelines, and platforms. Filter by type, or show them all.`} />

        <div className="mb-10 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
          {categories.map((c) => (
            <button key={c} role="tab" aria-selected={active === c} onClick={() => select(c)}
              className={`min-h-[44px] rounded-full px-5 text-sm font-semibold transition-colors border ${
                active === c
                  ? 'bg-[var(--ink)] text-[var(--paper)] border-transparent'
                  : 'hairline text-muted2 hover:border-[var(--accent)] hover:text-accent2'}`}>
              {c}
            </button>
          ))}
        </div>

        <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => (
              <motion.article key={p.id} layout
                initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.4, delay: Math.min(i * 0.05, 0.3), ease: [0.22, 1, 0.36, 1] }}
                className="card group flex flex-col overflow-hidden">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img src={p.image} alt={p.title} loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  {p.badge && (
                    <span className="absolute left-4 top-4 rounded-full bg-[var(--ink)] px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-[var(--paper)]">
                      {p.badge}
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="font-mono2 text-[11px] uppercase tracking-[0.14em] text-accent2 font-semibold">{p.category}</p>
                  <h3 className="font-display mt-2 text-xl font-semibold leading-snug">{p.title}</h3>
                  <p className="mt-1 text-sm font-medium text-muted2">{p.tagline}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted2 line-clamp-3">{p.solution}</p>
                  <p className="mt-4 border-t hairline pt-4 text-sm font-semibold text-accent2">{p.outcome}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.tech.slice(0, 4).map((t) => <span key={t} className="chip">{t}</span>)}
                    {p.tech.length > 4 && <span className="chip">+{p.tech.length - 4}</span>}
                  </div>
                  <div className="mt-auto flex items-center gap-5 pt-6">
                    {p.liveUrl && (
                      <a href={p.liveUrl} target="_blank" rel="noopener noreferrer"
                        className="link-arrow inline-flex items-center gap-1 text-sm min-h-[44px]">
                        Live site <ArrowUpRight size={15} />
                      </a>
                    )}
                    {p.repoUrl && (
                      <a href={p.repoUrl} target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted2 hover:text-accent2 transition-colors min-h-[44px]">
                        <Github size={16} /> Code
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length > PAGE && (
          <div className="mt-12 flex justify-center">
            <button onClick={() => setShowAll((v) => !v)} className="btn-ghost">
              {showAll ? 'Show fewer projects' : `Show all ${filtered.length} projects`}
              <ArrowRight size={16} className={`transition-transform ${showAll ? '-rotate-90' : 'rotate-90'}`} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
