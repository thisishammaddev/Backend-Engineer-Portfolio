import React from 'react';
import { experience } from '../mock';
import { Reveal, SectionHead } from './Reveal';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="wrap">
        <SectionHead index="02" kicker="Experience" title="Roles, contracts, and a product of my own."
          lead="Remote-first since day one — leading teams, owning backends, and founding products while delivering for clients worldwide." />
        <div>
          {experience.map((job, i) => (
            <Reveal key={job.role + job.company} delay={Math.min(i * 0.05, 0.2)}>
              <article className="grid gap-3 border-t hairline py-8 md:grid-cols-[220px_1fr] md:gap-10">
                <div>
                  <p className="font-mono2 text-sm text-accent2 font-semibold">{job.period}</p>
                  <p className="text-sm text-faint mt-1">{job.type}</p>
                </div>
                <div>
                  <h3 className="font-display text-xl md:text-2xl font-semibold">
                    {job.role} <span className="text-faint font-medium">· {job.company}</span>
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {job.points.map((p) => (
                      <li key={p} className="text-muted2 leading-relaxed flex gap-2.5">
                        <span className="text-accent2 mt-1 flex-none">—</span><span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
