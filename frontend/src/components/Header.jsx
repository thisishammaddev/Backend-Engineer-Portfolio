import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const links = [
  ['About', '#about'], ['Experience', '#experience'], ['Projects', '#projects'],
  ['Skills', '#skills'], ['Services', '#services'], ['Contact', '#contact'],
];

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${scrolled || open ? 'bg-paper/90 backdrop-blur-md border-b hairline' : ''}`}>
      <div className="wrap flex h-16 items-center justify-between gap-2 sm:gap-4">
        <a href="#top" className="flex min-w-0 items-baseline gap-2 min-h-[44px] items-center" aria-label="Hammad Ehsan Ullah — home">
          <span className="font-mono2 text-accent2 font-semibold shrink-0">&lt;/&gt;</span>
          <span className="font-display font-semibold tracking-tight text-base sm:text-lg truncate">thisis<span className="text-accent2">hammaddev</span></span>
        </a>
        <nav className="hidden lg:flex items-center gap-8" aria-label="Primary">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="text-sm font-medium text-muted2 hover:text-accent2 transition-colors py-2">{label}</a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <button onClick={toggleTheme} aria-label="Toggle dark mode"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border hairline hover:border-[var(--accent)] hover:text-accent2 transition-colors">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a href="#contact" className="btn-primary hidden whitespace-nowrap shrink-0 sm:inline-flex !min-h-[44px] !px-5 !py-2 text-sm">Hire me</a>
          <button onClick={() => setOpen((v) => !v)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border hairline lg:hidden">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }} className="overflow-hidden lg:hidden" aria-label="Mobile">
            <div className="wrap flex flex-col pb-6 pt-2">
              {links.map(([label, href]) => (
                <a key={href} href={href} onClick={() => setOpen(false)}
                  className="font-display text-2xl font-semibold py-3 border-b hairline last:border-0">{label}</a>
              ))}
              <a href="#contact" onClick={() => setOpen(false)} className="btn-primary mt-5 w-full">Hire me — $12/hr, start today</a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
