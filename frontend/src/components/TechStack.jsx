import React from 'react';
import { skillGroups } from '../mock';
import { Reveal, SectionHead } from './Reveal';

export default function TechStack() {
  return (
    <section id="skills" className="section">
      <div className="wrap">
        <SectionHead index="04" kicker="Stack" title="Tools I reach for, grouped by the job they do." />
        <div className="grid gap-px overflow-hidden rounded-2xl border hairline bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g, i) => (
            <Reveal key={g.title} delay={Math.min(i * 0.05, 0.25)} className="bg-surface p-7">
              <h3 className="font-mono2 text-xs uppercase tracking-[0.16em] text-accent2 font-semibold">{g.title}</h3>
              <ul className="mt-5 space-y-2.5">
                {g.items.map((item) => (
                  <li key={item} className="font-medium leading-snug">{item}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
