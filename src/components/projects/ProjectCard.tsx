import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ProjectItem } from '../../data/projects';
import { ProjectArt } from './ProjectArt';
import { StatusBadge } from '../ui/StatusBadge';
import { TiltSheenCard } from '../ui/TiltSheenCard';
import { HudFrame } from '../ui/HudFrame';

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
  showPlaceholders: boolean;
  layoutVariant?: 'wide' | 'compact';
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onSelect,
  showPlaceholders,
  layoutVariant = 'wide',
}) => {
  return (
    <TiltSheenCard cursorLabel="View" className="group">
      <article className="flex flex-col">
        <div className="grid grid-cols-12 gap-4 items-stretch">
          {/* Left Numeral Rail */}
          <div className="col-span-2 flex flex-col items-start justify-between py-1">
            <span
              className="outline-numeral text-5xl sm:text-6xl lg:text-[4.5rem] transition-all duration-300 group-hover:opacity-100"
              aria-hidden="true"
            >
              {project.index}
            </span>
            <div className="my-4 w-px flex-1 bg-gradient-to-b from-raspberry/60 to-[var(--border-hairline)] ml-3" />
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-charcoal-muted [writing-mode:vertical-rl] rotate-180 hidden sm:block">
              {project.filterGroup}
            </span>
          </div>

          {/* Right Animated Engineering Art / Screenshot Plate */}
          <div className="col-span-10">
            <HudFrame scanOnHover>
              <a
                href={`/work/${project.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onSelect(project);
                }}
                className={`block w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-raspberry ${
                  layoutVariant === 'wide'
                    ? 'h-[245px] sm:h-[310px] lg:h-[345px]'
                    : 'h-[225px] sm:h-[270px] lg:h-[290px]'
                }`}
                aria-label={`Open case study for ${project.name}`}
              >
                <ProjectArt
                  variant={project.artVariant}
                  tone={project.plateTone}
                  title={project.name}
                  screenshotUrl={project.screenshotUrl}
                  showPlaceholderSlot={showPlaceholders}
                />
              </a>
            </HudFrame>
          </div>
        </div>

        {/* Editorial Caption & Metadata */}
        <div className="mt-5 pl-0 sm:pl-[16.6667%]">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-charcoal-muted">
              {project.category}
            </span>
            <StatusBadge status={project.status} />
          </div>

          <h3 className="font-serif text-2xl sm:text-[1.85rem] font-normal leading-[1.15] text-cherry">
            <a
              href={`/work/${project.id}`}
              onClick={(e) => {
                e.preventDefault();
                onSelect(project);
              }}
              className="text-left transition-colors hover:text-raspberry focus-visible:outline focus-visible:outline-2 focus-visible:outline-raspberry"
            >
              {project.name}
            </a>
          </h3>

          <p className="mt-2.5 text-sm leading-[1.68] text-charcoal-muted">
            {project.overview}
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-3.5">
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-[10.5px] text-charcoal bg-cream px-2 py-0.5 border border-[var(--border-hairline)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <a
              href={`/work/${project.id}`}
              onClick={(e) => {
                e.preventDefault();
                onSelect(project);
              }}
              className="editorial-underline inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-raspberry"
            >
              <span>Case Study</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </article>
    </TiltSheenCard>
  );
};
