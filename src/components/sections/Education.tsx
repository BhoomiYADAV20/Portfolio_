import React from 'react';
import { profile, siteConfig } from '../../data/profile';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';

export const Education: React.FC = () => {
  return (
    <section
      id="education"
      className="bg-ivory py-20 sm:py-24 border-t border-[var(--border-hairline)]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-10 lg:px-14">
        <SectionHeader title="Education" eyebrow="05 / ACADEMIC FOUNDATION" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {profile.education.map((edu, idx) => {
            const shouldShowScore =
              Boolean(edu.scoreLabel) && (!edu.isHsc || siteConfig.showHscScore);

            return (
              <Reveal key={edu.id} delayMs={idx * 80}>
                <article className="h-full border border-[var(--border-hairline)] bg-cream p-7 sm:p-9 flex flex-col justify-between transition-colors hover:border-raspberry/50">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-raspberry">
                        {edu.period}
                      </span>
                      {edu.location && (
                        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-charcoal-muted">
                          {edu.location}
                        </span>
                      )}
                    </div>

                    <h3 className="font-serif text-2xl sm:text-[1.85rem] leading-tight text-cherry">
                      {edu.degree}
                    </h3>

                    <p className="mt-2 text-sm font-medium text-charcoal">
                      {edu.institution}
                    </p>

                    <p className="mt-3 text-xs sm:text-sm leading-relaxed text-charcoal-muted">
                      {edu.detail}
                    </p>
                  </div>

                  {shouldShowScore && (
                    <div className="mt-6 border-t border-[var(--border-hairline)] pt-4">
                      <p className="font-mono text-xs uppercase tracking-[0.12em] gradient-text font-medium">
                        {edu.scoreLabel}
                      </p>
                    </div>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
