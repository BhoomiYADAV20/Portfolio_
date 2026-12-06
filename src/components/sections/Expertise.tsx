import React, { useState } from 'react';
import { skillCategories } from '../../data/skills';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';

export const Expertise: React.FC = () => {
  const [hoveredIdx, setHoveredIdx] = useState<string | null>(null);

  return (
    <section id="expertise" className="bg-ivory py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-10 lg:px-14">
        <SectionHeader
          title="Technical Expertise"
          eyebrow="03 / CAPABILITIES & STACK"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => {
            const isHovered = hoveredIdx === category.index;
            const isDimmed = hoveredIdx !== null && !isHovered;

            return (
              <Reveal key={category.index} delayMs={idx * 60}>
                <article
                  onMouseEnter={() => setHoveredIdx(category.index)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className={`h-full border border-[var(--border-hairline)] bg-cream p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 ${
                    isHovered
                      ? 'border-raspberry shadow-[0_12px_32px_-12px_rgba(214,51,108,0.28)]'
                      : isDimmed
                        ? 'opacity-60'
                        : 'opacity-100'
                  }`}
                >
                  <div>
                    <div className="flex items-baseline justify-between mb-3">
                      <span
                        className={`font-serif text-5xl leading-none transition-all duration-300 ${
                          isHovered ? 'gradient-text' : 'outline-numeral'
                        }`}
                      >
                        {category.index}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-charcoal-muted">
                        {category.items.length} Tools
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl font-medium text-cherry">
                      {category.title}
                    </h3>

                    <p className="mt-2 text-xs leading-relaxed text-charcoal-muted">
                      {category.summary}
                    </p>
                  </div>

                  <ul className="mt-6 flex flex-wrap gap-2">
                    {category.items.map((skill) => (
                      <li
                        key={skill}
                        className="border border-[var(--border-hairline)] bg-ivory px-2.5 py-1 font-mono text-[11px] text-charcoal transition-colors hover:border-raspberry hover:text-raspberry"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
