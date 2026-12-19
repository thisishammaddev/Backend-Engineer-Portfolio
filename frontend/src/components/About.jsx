import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { about } from '../mock';
import { Reveal, SectionHead } from './Reveal';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap">
        <SectionHead index="01" kicker="About" title="Backend-first. AI-native. Obsessed with what happens after launch." />
        <div className="grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
          <Reveal>
            {about.paragraphs.map((p, i) => (
              <p key={i} className={`lead ${i > 0 ? 'mt-5' : ''}`}>{p}</p>
            ))}
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="flex flex-col">
              {about.highlights.map((h) => (
                <li key={h} className="flex gap-3 py-4 border-b hairline first:pt-0">
                  <CheckCircle2 size={20} className="text-accent2 flex-none mt-0.5" />
                  <span className="font-medium leading-relaxed">{h}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 grid grid-cols-3 gap-4 text-center">
              {[['4+', 'Years'], ['55+', 'Projects'], ['5★', 'Client record']].map(([v, l]) => (
                <div key={l} className="rounded-xl border hairline bg-surface py-5 px-2">
                  <p className="metric-num !text-2xl">{v}</p>
                  <p className="text-xs text-muted2 mt-1.5">{l}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
