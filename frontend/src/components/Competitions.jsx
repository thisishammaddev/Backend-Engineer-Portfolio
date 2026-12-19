import React from 'react';
import { Award, GraduationCap, Trophy } from 'lucide-react';
import { certifications, competitions } from '../mock';
import { Reveal, SectionHead } from './Reveal';

export default function Competitions() {
  return (
    <section id="competitions" className="section">
      <div className="wrap">
        <SectionHead index="06" kicker="Competitions & Credentials" title="Competing, certifying, still studying." />
        <div className="grid gap-5 lg:grid-cols-2">
          {competitions.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08}>
              <article className="card flex h-full flex-col p-7 md:p-9">
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <p className="kicker flex items-center gap-2"><Trophy size={14} /> {c.org}</p>
                    <h3 className="font-display mt-3 text-2xl font-semibold leading-tight">{c.title}</h3>
                  </div>
                  <div className="text-right flex-none">
                    <p className="metric-num text-accent2">{c.stat}</p>
                    <p className="mt-1.5 text-xs text-muted2 max-w-[130px]">{c.statLabel}</p>
                  </div>
                </div>
                <p className="mt-4 leading-relaxed text-muted2">{c.detail}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="mt-5 grid gap-px overflow-hidden rounded-2xl border hairline bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((c, i) => (
            <Reveal key={c.title} delay={Math.min(i * 0.05, 0.2)} className="bg-surface p-6">
              {i === certifications.length - 1
                ? <GraduationCap size={20} className="text-accent2" />
                : <Award size={20} className="text-accent2" />}
              <h3 className="mt-4 font-display text-lg font-semibold leading-snug">{c.title}</h3>
              <p className="mt-1.5 text-sm text-muted2">{c.org}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
