import React from 'react';
import { process } from '../mock';
import { Reveal, SectionHead } from './Reveal';

export default function Process() {
  return (
    <section id="process" className="section">
      <div className="wrap">
        <SectionHead index="08" kicker="Process" title="Simple, de-risked, and fast to start." />
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {process.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.07}>
              <p className="font-display text-5xl font-bold text-accent2/25">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="font-display mt-4 text-xl font-semibold">{step.title}</h3>
              <p className="mt-2.5 leading-relaxed text-muted2">{step.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
