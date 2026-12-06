import React from 'react';
import { motion } from 'framer-motion';
import { experiences } from '../../data/experience';
import { sitePhotos } from '../../data/site';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';
import { PortraitFrame } from '../ui/PortraitFrame';
import { HudFrame } from '../ui/HudFrame';

interface ExperienceProps {
  showPlaceholders: boolean;
}

export const Experience: React.FC<ExperienceProps> = ({ showPlaceholders }) => {
  return (
    <section
      id="experience"
      className="bg-cream py-20 sm:py-24 lg:py-28 border-t border-[var(--border-hairline)]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-10 lg:px-14">
        <SectionHeader
          title="Experience"
          eyebrow="04 / INTERNSHIPS & PRACTICE"
        />

        <div className="relative pl-6 sm:pl-10">
          {/* Animated timeline line drawing on scroll */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'top' }}
            className="absolute left-1.5 sm:left-3 top-2 bottom-4 w-[2px] gradient-accent-bar"
            aria-hidden="true"
          />

          <div className="divide-y divide-[var(--border-hairline)]">
            {experiences.map((exp, idx) => (
              <Reveal key={exp.id} delayMs={idx * 80}>
                <article className="relative py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
                  {/* Timeline dot */}
                  <span
                    className="absolute -left-[22px] sm:-left-[34px] top-12 h-3 w-3 rounded-full border-2 border-ivory bg-raspberry"
                    aria-hidden="true"
                  />

                  <div className="lg:col-span-4 flex items-start gap-4">
                    <span
                      className="outline-numeral text-5xl sm:text-6xl shrink-0"
                      aria-hidden="true"
                    >
                      {exp.index}
                    </span>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-raspberry">
                        {exp.period}
                      </p>
                      <h3 className="mt-1 font-serif text-2xl sm:text-3xl text-cherry">
                        {exp.organization}
                      </h3>
                      <p className="mt-1 text-xs uppercase tracking-[0.1em] text-charcoal-muted">
                        {exp.type}
                      </p>

                      {/* Supporting Photo 2 (Use 2 of 2) — compact framed tile in Experience */}
                      {exp.id === 'labmentix' && (
                        <div className="mt-4 w-24">
                          <HudFrame>
                            <PortraitFrame
                              jpg={sitePhotos.supporting2.jpg}
                              webp={sitePhotos.supporting2.webp}
                              avif={sitePhotos.supporting2.avif}
                              alt={sitePhotos.supporting2.alt}
                              width={sitePhotos.supporting2.width}
                              height={sitePhotos.supporting2.height}
                              shape="editorial"
                              className="h-24 w-24"
                              placeholderLabel="bhoomi-2.jpg"
                              showPlaceholderNote={showPlaceholders}
                            />
                          </HudFrame>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="lg:col-span-8">
                    <h4 className="font-serif text-xl sm:text-2xl font-medium text-burgundy mb-4">
                      {exp.role}
                    </h4>

                    <ul className="space-y-3">
                      {exp.responsibilities.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-[15px] leading-[1.72] text-charcoal"
                        >
                          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-raspberry" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="border border-[var(--border-hairline)] bg-ivory px-2.5 py-1 font-mono text-[11px] text-charcoal"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
