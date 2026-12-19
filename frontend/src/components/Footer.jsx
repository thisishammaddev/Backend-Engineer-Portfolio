import React from 'react';
import { ArrowUp } from 'lucide-react';
import { personalInfo } from '../mock';

const links = [
  ['About', '#about'], ['Experience', '#experience'], ['Projects', '#projects'],
  ['Skills', '#skills'], ['Services', '#services'], ['Contact', '#contact'],
];

export default function Footer() {
  return (
    <footer className="border-t hairline">
      <div className="wrap py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="flex items-baseline gap-2">
              <span className="font-mono2 text-accent2 font-semibold">&lt;/&gt;</span>
              <span className="font-display font-semibold text-lg">thisis<span className="text-accent2">hammaddev</span></span>
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted2">
              {personalInfo.name} — {personalInfo.title}, {personalInfo.subtitle}.
              Lahore, Pakistan · working worldwide, 100% remote.
            </p>
          </div>
          <nav className="grid grid-cols-2 gap-x-12 gap-y-1" aria-label="Footer">
            {links.map(([label, href]) => (
              <a key={href} href={href} className="py-2 text-sm font-medium text-muted2 hover:text-accent2 transition-colors">{label}</a>
            ))}
          </nav>
          <a href="#top" className="btn-ghost !min-h-[44px] self-start">
            Back to top <ArrowUp size={16} />
          </a>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t hairline pt-6 text-sm text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {personalInfo.name}. Built with React, Tailwind &amp; Framer Motion.</p>
          <p className="font-mono2 text-xs">iamhammaddevx.app</p>
        </div>
      </div>
    </footer>
  );
}
