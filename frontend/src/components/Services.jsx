import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { services } from '../mock';
import { Reveal, SectionHead } from './Reveal';

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="wrap">
        <SectionHead index="05" kicker="Services" title="What you can hire me to build."
          lead="$12/hr, start today, small paid trial first. If the first task isn't right, don't continue — that's the deal." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={Math.min(i * 0.05, 0.25)}>
              <article className="card group flex h-full flex-col p-7">
                <p className="font-mono2 text-sm text-faint">0{i + 1}</p>
                <h3 className="font-display mt-3 text-xl font-semibold">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted2">{s.description}</p>
                <ul className="mt-5 space-y-2 border-t hairline pt-5">
                  {s.points.map((p) => (
                    <li key={p} className="flex gap-2.5 text-sm font-medium">
                      <span className="text-accent2">—</span>{p}
                    </li>
                  ))}
                </ul>
                <a href="#contact" className="link-arrow mt-auto inline-flex items-center gap-1 pt-6 text-sm min-h-[44px]">
                  Start with a trial <ArrowUpRight size={15} />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
