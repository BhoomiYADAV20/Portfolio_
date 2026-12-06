import React, { useEffect, useRef, useState } from 'react';
import { profile } from '../../data/profile';
import { sitePhotos } from '../../data/site';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';
import { HudFrame } from '../ui/HudFrame';
import { PortraitFrame } from '../ui/PortraitFrame';

interface CountUpStatProps {
  target: number;
  decimals: number;
  suffix: string;
  fallbackText: string;
}

const CountUpStat: React.FC<CountUpStatProps> = ({
  target,
  decimals,
  suffix,
  fallbackText,
}) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [text, setText] = useState(fallbackText);
  const ranRef = useRef(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || ranRef.current) return;

    const node = ref.current;
    if (!node) return;

    let rafId = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || ranRef.current) return;
        ranRef.current = true;
        observer.disconnect();

        const start = performance.now();
        const duration = 900;
        const step = (now: number) => {
          const p = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          const val = target * eased;
          setText(`${decimals > 0 ? val.toFixed(decimals) : Math.round(val)}${suffix}`);
          if (p < 1) {
            rafId = requestAnimationFrame(step);
          } else {
            setText(fallbackText);
          }
        };
        rafId = requestAnimationFrame(step);
      },
      { threshold: 0.35 }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [target, decimals, suffix, fallbackText]);

  return (
    <span ref={ref} className="gradient-text">
      {text}
    </span>
  );
};

interface AboutProps {
  showPlaceholders: boolean;
}

export const About: React.FC<AboutProps> = ({ showPlaceholders }) => {
  return (
    <section id="about" className="bg-ivory py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-10 lg:px-14">
        <SectionHeader title="About" eyebrow="01 / PERSPECTIVE & APPROACH" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left: Larger editorial crop of Main Photo + Count-up Stats */}
          <div className="lg:col-span-5 space-y-8">
            <Reveal>
              <HudFrame scanOnHover className="max-w-sm">
                <PortraitFrame
                  jpg={sitePhotos.main.jpg}
                  webp={sitePhotos.main.webp}
                  avif={sitePhotos.main.avif}
                  alt={sitePhotos.main.alt}
                  width={sitePhotos.main.width}
                  height={sitePhotos.main.height}
                  shape="editorial"
                  className="h-[340px] sm:h-[380px] w-full"
                  placeholderLabel="bhoomi-main.jpg"
                  showPlaceholderNote={showPlaceholders}
                />
              </HudFrame>

              <div className="mt-8 grid grid-cols-3 lg:grid-cols-1 gap-4">
                {profile.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="border-t border-[var(--border-hairline)] pt-4"
                  >
                    <p className="font-serif text-2xl sm:text-3xl font-medium">
                      <CountUpStat
                        target={item.numericTarget}
                        decimals={item.decimals}
                        suffix={item.suffix}
                        fallbackText={item.value}
                      />
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-charcoal-muted">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right: Editorial Narrative + Compact "Behind the Build" strip with Photo 2 */}
          <div className="lg:col-span-7 space-y-6">
            <Reveal>
              <p className="font-serif text-2xl sm:text-3xl font-normal leading-[1.2] tracking-[-0.02em] text-cherry">
                {profile.aboutPullQuote}
              </p>
            </Reveal>

            {profile.aboutParagraphs.map((paragraph, index) => (
              <Reveal key={index} delayMs={index * 90}>
                <p className="text-[15px] sm:text-[16.5px] leading-[1.78] text-charcoal">
                  {paragraph}
                </p>
              </Reveal>
            ))}

            {/* Compact "Behind the Build" strip using Supporting Photo 2 (Use 1 of 2) */}
            <Reveal delayMs={260}>
              <div className="mt-6 flex items-center gap-5 border border-[var(--border-hairline)] bg-cream p-4 sm:p-5">
                <PortraitFrame
                  jpg={sitePhotos.supporting2.jpg}
                  webp={sitePhotos.supporting2.webp}
                  avif={sitePhotos.supporting2.avif}
                  alt={sitePhotos.supporting2.alt}
                  width={sitePhotos.supporting2.width}
                  height={sitePhotos.supporting2.height}
                  shape="editorial"
                  className="h-20 w-20 sm:h-24 sm:w-24 shrink-0"
                  placeholderLabel="bhoomi-2.jpg"
                  showPlaceholderNote={showPlaceholders}
                />
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-raspberry">
                    Behind the Build &#xB7; epoch 12/50
                  </span>
                  <p className="mt-1 font-serif text-xl text-cherry">
                    Engineering end-to-end systems, from data preprocessing to deployment.
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-charcoal-muted">
                    Combining Python ML pipelines, CNN/ResNet vision, FastAPI services,
                    and Figma-informed interface clarity.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
