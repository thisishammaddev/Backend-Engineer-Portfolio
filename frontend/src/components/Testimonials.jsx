import React from 'react';
import { Quote, Star } from 'lucide-react';
import { testimonials } from '../mock';
import { Reveal, SectionHead } from './Reveal';

export default function Testimonials() {
  return (
    <section id="testimonials" className="section">
      <div className="wrap">
        <SectionHead index="07" kicker="Kind Words" title="What clients and collaborators say." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={Math.min(i * 0.05, 0.25)}>
              <figure className="card flex h-full flex-col p-7">
                <Quote size={22} className="text-accent2" />
                <blockquote className="mt-4 leading-relaxed text-muted2">“{t.text}”</blockquote>
                <figcaption className="mt-auto pt-6">
                  <div className="flex gap-0.5" aria-label="5 star rating">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} size={14} className="fill-[var(--accent)] text-accent2" />
                    ))}
                  </div>
                  <p className="mt-3 font-display font-semibold">{t.name}</p>
                  <p className="text-sm text-faint">{t.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
