import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Github,
  Info,
  X,
} from 'lucide-react';
import { ProjectItem } from '../../data/projects';
import { StatusBadge } from '../ui/StatusBadge';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
  showPlaceholders: boolean;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  project,
  onClose,
  onNavigate,
  showPlaceholders,
}) => {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => closeBtnRef.current?.focus(), 40);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onNavigate('prev');
      if (e.key === 'ArrowRight') onNavigate('next');
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="case-study-backdrop"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 1 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0711]/95 backdrop-blur-sm p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          onClick={onClose}
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 1, y: 18, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 1, y: 12, scale: 0.99 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="glass-modal relative max-h-[92vh] w-full max-w-4xl overflow-y-auto bg-ivory text-charcoal border border-raspberry/35 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[var(--border-hairline)] bg-[var(--surface-elevated)] backdrop-blur-md px-5 sm:px-10 py-4">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-cherry transition-colors hover:text-raspberry focus-visible:outline focus-visible:outline-2 focus-visible:outline-raspberry"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to work</span>
              </button>

              <div className="flex items-center gap-3">
                <span className="hidden sm:inline font-mono text-xs text-raspberry">
                  {project.index} / CASE STUDY
                </span>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={onClose}
                  className="inline-flex h-9 items-center gap-1.5 border border-[var(--border-hairline)] px-3 font-mono text-[11px] uppercase tracking-[0.12em] text-cherry transition-colors hover:bg-raspberry hover:text-ivory hover:border-raspberry"
                  aria-label="Close case study"
                >
                  <span>Close</span>
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="px-5 sm:px-10 py-8 sm:py-10 space-y-8">
              <div>
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <StatusBadge status={project.status} />
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-charcoal-muted">
                    {project.category}
                  </span>
                </div>
                <h2
                  id="case-study-title"
                  className="font-serif text-3xl sm:text-4xl md:text-[2.75rem] font-normal leading-[1.08] text-cherry"
                >
                  {project.name}
                </h2>
                <p className="mt-4 text-base leading-[1.75] text-charcoal">
                  {project.overview}
                </p>
              </div>

              <div className="h-[220px] sm:h-[360px] w-full overflow-hidden rounded-2xl border border-lilac/40 bg-bg-1">
                <img src={project.tier === 'featured' ? `/projects/${project.id}/cover.svg` : `/projects/gallery/${project.id}.svg`} width="1600" height="1000" loading="lazy" alt={`${project.name} \u2014 illustrative project cover`} className="h-full w-full object-cover" onError={e=>{e.currentTarget.style.display='none'}} />
              </div>

              <section className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-2xl border border-lilac/30 bg-bg-1 p-5" aria-label="Project model card">
                <div><h3 className="text-sm font-semibold text-text-primary">Task</h3><p className="text-text-secondary">{project.shortSubtitle}</p></div>
                <div><h3 className="text-sm font-semibold text-text-primary">Domain</h3><p className="text-text-secondary">{project.category}</p></div>
                <div><h3 className="text-sm font-semibold text-text-primary">Stack</h3><p className="text-text-secondary">{project.technologies.join(' \u00B7 ')}</p></div>
                <div><h3 className="text-sm font-semibold text-text-primary">Status</h3><p className="text-text-secondary">{project.status}</p></div>
                <div><h3 className="text-sm font-semibold text-text-primary">My role</h3><p className="text-text-secondary">{project.contribution || 'Details to be added.'}</p></div>
                <div><h3 className="text-sm font-semibold text-text-primary">Links</h3><p className="text-text-secondary">{project.githubUrl || project.demoUrl ? 'Available below' : 'Links to be added.'}</p></div>
              </section>

              {(project.githubUrl || project.demoUrl) && (
                <div className="flex flex-wrap gap-3">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="gradient-btn-sweep inline-flex items-center gap-2 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-ivory"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      <span>GitHub Repository</span>
                    </a>
                  )}
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-raspberry px-5 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-raspberry transition-colors hover:bg-raspberry hover:text-ivory"
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-b border-[var(--border-hairline)] py-6">
                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-raspberry mb-2">
                    Problem Being Addressed
                  </h3>
                  <p className="text-sm leading-[1.72] text-charcoal">
                    {project.problem}
                  </p>
                </div>
                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-raspberry mb-2">
                    Proposed Solution
                  </h3>
                  <p className="text-sm leading-[1.72] text-charcoal">
                    {project.solution}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-raspberry mb-2">
                    My Actual Contribution
                  </h3>
                  <p className="text-sm leading-[1.72] text-charcoal">
                    {project.contribution}
                  </p>
                  {project.metricsNote && (
                    <p className="mt-3 text-sm font-medium text-cherry">
                      {project.metricsNote}
                    </p>
                  )}
                </div>

                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-raspberry mb-2">
                    Important Features
                  </h3>
                  <ul className="space-y-2">
                    {project.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-charcoal"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-raspberry" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="border-t border-[var(--border-hairline)] pt-6">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-raspberry mb-3">
                  Technologies Used
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[var(--border-hairline)] bg-cream px-3 py-1 font-mono text-[11px] text-charcoal"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {showPlaceholders && project.placeholderNotes.length > 0 && (
                <div className="border border-raspberry/50 bg-blush/35 p-4 sm:p-5">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-cherry mb-2">
                    <Info className="h-3.5 w-3.5 text-raspberry" aria-hidden="true" />
                    <span>Placeholder Slots Pending Your Details</span>
                  </div>
                  <ul className="space-y-1 text-xs leading-relaxed text-charcoal-muted">
                    {project.placeholderNotes.map((note) => (
                      <li key={note}>&#x2022; {note}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Footer Prev / Next */}
            <div className="flex items-center justify-between border-t border-[var(--border-hairline)] bg-cream px-5 sm:px-10 py-4">
              <button
                type="button"
                onClick={() => onNavigate('prev')}
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-cherry transition-colors hover:text-raspberry"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Previous Project</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('next')}
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-cherry transition-colors hover:text-raspberry"
              >
                <span>Next Project</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
