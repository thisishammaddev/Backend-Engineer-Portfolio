import React from 'react';
import { motion } from 'framer-motion';

export const Reveal = ({ children, delay = 0, className }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

export const SectionHead = ({ index, kicker, title, lead }) => (
  <Reveal className="mb-12 md:mb-16">
    <p className="kicker mb-4">{index} — {kicker}</p>
    <h2 className="h2 max-w-3xl">{title}</h2>
    {lead && <p className="lead mt-5 max-w-2xl">{lead}</p>}
  </Reveal>
);
