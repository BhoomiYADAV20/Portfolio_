import React, { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  additionalProjects,
  allProjects,
  featuredProjects,
  ProjectDomainFilter,
  ProjectItem,
} from '../../data/projects';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';
import { ProjectCard } from '../projects/ProjectCard';
import { StatusBadge } from '../ui/StatusBadge';
import { ProjectArt } from '../projects/ProjectArt';

interface SelectedProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
  showPlaceholders: boolean;
}

const filters: ProjectDomainFilter[] = [
  'All',
  'AI Assistants & GenAI',
  'Computer Vision',
  'ML & FinTech',
];

export const SelectedProjects: React.FC<SelectedProjectsProps> = ({
  onSelectProject,
  showPlaceholders,
}) => {
  const [activeFilter, setActiveFilter] = useState<ProjectDomainFilter>('All');

  const visibleFeatured = useMemo(() => {
    if (activeFilter === 'All') return featuredProjects;
    return featuredProjects.filter((p) => p.filterGroup === activeFilter);
  }, [activeFilter]);

  return (
    <section
      id="projects"
      className="bg-blush/55 py-20 sm:py-24 lg:py-28 border-t border-[var(--border-hairline)]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-10 lg:px-14">
        <SectionHeader
          title="Selected Work"
          eyebrow="02 / FEATURED CASE STUDIES"
        />

        {/* Editorial Filter Tabs */}
        <div
          className="mb-12 flex flex-wrap items-center gap-2 sm:gap-3"
          role="tablist"
          aria-label="Filter featured projects by domain"
        >
          {filters.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-all duration-300 border ${
                  isActive
                    ? 'gradient-btn-sweep text-ivory border-raspberry'
                    : 'bg-[var(--surface-elevated)] text-charcoal border-[var(--border-hairline)] hover:border-raspberry hover:text-raspberry'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Asymmetric Editorial Grid for Featured Projects */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-10 gap-y-16 lg:gap-y-24">
          {visibleFeatured.map((project, idx) => {
            const isWide =
              activeFilter !== 'All'
                ? idx % 2 === 0
                : idx === 0 || idx === 3 || idx === 4;

            return (
              <Reveal
                key={project.id}
                delayMs={idx * 60}
                className={
                  isWide ? 'lg:col-span-7' : 'lg:col-span-5 lg:mt-14'
                }
              >
                <ProjectCard
                  project={project}
                  onSelect={onSelectProject}
                  showPlaceholders={showPlaceholders}
                  layoutVariant={isWide ? 'wide' : 'compact'}
                />
              </Reveal>
            );
          })}
        </div>

        {/* More Work Gallery (Projects 07-13) */}
        <div className="mt-24 pt-16 border-t border-[var(--border-hairline)]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-raspberry">
                02.B / MORE WORK GALLERY
              </span>
              <h3 className="mt-2 font-serif text-3xl sm:text-4xl font-normal text-cherry">
                Additional Engineering Explorations
              </h3>
            </div>
            <p className="max-w-md text-xs sm:text-sm leading-relaxed text-charcoal-muted">
              Additional machine learning, computer vision, NLP, MLOps, and
              product-concept explorations across {allProjects.length} total
              projects. Select any entry to inspect its case summary.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {additionalProjects.map((proj) => (
              <a
                key={proj.id}
                href={`/work/${proj.id}`}
                data-cursor="View"
                onClick={(e) => {
                  e.preventDefault();
                  onSelectProject(proj);
                }}
                className="group flex flex-col justify-between border border-[var(--border-hairline)] bg-ivory p-5 transition-all duration-300 hover:border-raspberry hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-raspberry"
              >
                <div>
                  <div className="h-32 w-full mb-4">
                    <ProjectArt
                      variant={proj.artVariant}
                      tone="cream"
                      title={proj.name}
                      screenshotUrl={proj.screenshotUrl}
                      compact
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-xs text-raspberry">
                      {proj.index}
                    </span>
                    <StatusBadge status={proj.status} />
                  </div>
                  <h4 className="font-serif text-2xl text-cherry group-hover:text-raspberry transition-colors">
                    {proj.name}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-charcoal-muted">
                    {proj.shortSubtitle}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[var(--border-hairline)] pt-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-charcoal-muted">
                    {proj.technologies[0]}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[10.5px] uppercase tracking-[0.14em] text-raspberry">
                    <span>Case Study</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
