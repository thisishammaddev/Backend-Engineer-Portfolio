import React from 'react';
import { motion } from 'framer-motion';
import { Bot, Server, LayoutDashboard, Database, CloudCog, Radio } from 'lucide-react';
import { skillGroups } from '../mock';
import { SectionHead } from './Reveal';

const icons = {
  'AI & Agents': Bot,
  Backend: Server,
  Frontend: LayoutDashboard,
  Data: Database,
  'DevOps & Cloud': CloudCog,
  'Real-Time & Web3': Radio,
};

function SkillCard({ group, index }) {
  const Icon = icons[group.title] || Bot;
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={onMove}
      className="skill-card group relative flex h-full flex-col overflow-hidden rounded-3xl border hairline bg-surface p-6 sm:p-7"
    >
      <div className="skill-spotlight" aria-hidden="true" />
      <div className="relative flex items-start justify-between gap-3">
        <span className="skill-icon flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl">
          <Icon size={22} strokeWidth={1.8} />
        </span>
        <span className="font-mono2 text-[11px] font-semibold uppercase tracking-[0.14em] text-faint">
          {String(index + 1).padStart(2, '0')} · {group.items.length} tools
        </span>
      </div>
      <h3 className="font-display relative mt-5 text-xl font-semibold tracking-tight sm:text-[1.35rem]">
        {group.title}
      </h3>
      <ul className="relative mt-4 flex flex-wrap gap-2">
        {group.items.map((item, i) => (
          <motion.li
            key={item}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.35, delay: 0.15 + i * 0.045, ease: 'easeOut' }}
            className="skill-chip"
          >
            {item}
          </motion.li>
        ))}
      </ul>
      <span className="skill-line" aria-hidden="true" />
    </motion.article>
  );
}

export default function TechStack() {
  return (
    <section id="skills" className="section">
      <div className="wrap">
        <SectionHead index="04" kicker="Stack" title="Tools I reach for, grouped by the job they do." />
        <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {skillGroups.map((g, i) => (
            <SkillCard key={g.title} group={g} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
