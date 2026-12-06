import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { allProjects, ProjectItem } from '../../data/projects';
import { siteContact } from '../../data/site';

interface CommandItem {
  id: string;
  label: string;
  group: 'Section' | 'Project' | 'Action';
  hint?: string;
  action: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  showCertificatesNav: boolean;
}

function fuzzyMatch(query: string, text: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const target = text.toLowerCase();
  if (target.includes(q)) return true;
  let qi = 0;
  for (let i = 0; i < target.length && qi < q.length; i++) {
    if (target[i] === q[qi]) qi++;
  }
  return qi === q.length;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  onSelectProject,
  showCertificatesNav,
}) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const items = useMemo<CommandItem[]>(() => {
    const scrollTo = (hash: string) => {
      onClose();
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
    };

    const sectionItems: CommandItem[] = [
      { id: 'sec-hero', label: 'Hero', group: 'Section', hint: '00', action: () => scrollTo('#hero') },
      { id: 'sec-about', label: 'About', group: 'Section', hint: '01', action: () => scrollTo('#about') },
      { id: 'sec-work', label: 'Selected Work', group: 'Section', hint: '02', action: () => scrollTo('#projects') },
      { id: 'sec-exp', label: 'Technical Expertise', group: 'Section', hint: '03', action: () => scrollTo('#expertise') },
      { id: 'sec-experience', label: 'Experience', group: 'Section', hint: '04', action: () => scrollTo('#experience') },
      { id: 'sec-edu', label: 'Education', group: 'Section', hint: '05', action: () => scrollTo('#education') },
      ...(showCertificatesNav
        ? [{ id: 'sec-cert', label: 'Certificates', group: 'Section' as const, hint: '06', action: () => scrollTo('#certificates') }]
        : []),
      { id: 'sec-contact', label: 'Contact', group: 'Section', hint: '07', action: () => scrollTo('#contact') },
    ];

    const projectItems: CommandItem[] = allProjects.map((project) => ({
      id: `proj-${project.id}`,
      label: project.name,
      group: 'Project',
      hint: project.index,
      action: () => {
        onClose();
        onSelectProject(project);
      },
    }));

    const actionItems: CommandItem[] = [
      {
        id: 'act-resume',
        label: 'Download Resume (PDF)',
        group: 'Action',
        hint: 'PDF',
        action: () => {
          onClose();
          const a = document.createElement('a');
          a.href = siteContact.resumeUrl;
          a.download = siteContact.resumeFilename;
          a.click();
        },
      },
      {
        id: 'act-email',
        label: `Email ${siteContact.email}`,
        group: 'Action',
        hint: 'Mail',
        action: () => {
          onClose();
          window.location.href = `mailto:${siteContact.email}`;
        },
      },
      {
        id: 'act-linkedin',
        label: 'Open LinkedIn Profile',
        group: 'Action',
        hint: 'External',
        action: () => {
          onClose();
          window.open(siteContact.linkedin.url, '_blank', 'noopener,noreferrer');
        },
      },
    ];

    return [...sectionItems, ...projectItems, ...actionItems];
  }, [onClose, onSelectProject, showCertificatesNav]);

  const filtered = useMemo(
    () => items.filter((item) => fuzzyMatch(query, item.label)),
    [items, query]
  );

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 30);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((i) =>
          filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].action();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose, filtered, activeIndex]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-start justify-center bg-[#18070D]/75 backdrop-blur-sm px-4 pt-20 sm:pt-28"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden border border-raspberry/40 bg-ivory text-charcoal shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[var(--border-hairline)] px-4 py-3.5">
              <Search className="h-4 w-4 text-raspberry shrink-0" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, project, r&#xE9;sum&#xE9;, or contact..."
                aria-label="Search sections and projects"
                className="w-full bg-transparent text-sm text-charcoal placeholder:text-charcoal-muted focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-8 w-8 items-center justify-center border border-[var(--border-hairline)] text-cherry hover:bg-burgundy hover:text-ivory"
                aria-label="Close command palette"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <ul className="max-h-[360px] overflow-y-auto divide-y divide-[var(--border-hairline)]">
              {filtered.length === 0 ? (
                <li className="px-4 py-8 text-center font-mono text-xs text-charcoal-muted">
                  No matching sections or projects.
                </li>
              ) : (
                filtered.map((item, idx) => {
                  const selected = idx === activeIndex;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={item.action}
                        onMouseEnter={() => setActiveIndex(idx)}
                        className={`flex w-full items-center justify-between px-4 py-3 text-left transition-colors ${
                          selected ? 'bg-blush/60 text-cherry' : 'hover:bg-cream'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-raspberry shrink-0 w-14">
                            {item.group}
                          </span>
                          <span className="truncate text-sm font-medium">
                            {item.label}
                          </span>
                        </div>
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-charcoal-muted shrink-0">
                          {item.hint}
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      </button>
                    </li>
                  );
                })
              )}
            </ul>

            <div className="flex items-center justify-between border-t border-[var(--border-hairline)] bg-cream px-4 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-charcoal-muted">
              <span>&#x2191;&#x2193; Navigate &#xB7; Enter Open</span>
              <span>Esc Close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
