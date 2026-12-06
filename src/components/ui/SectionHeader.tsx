import React from 'react';

interface SectionHeaderProps {
  title: string;
  eyebrow: string;
  dark?: boolean;
  badge?: React.ReactNode;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  eyebrow,
  dark = false,
  badge,
}) => {
  return (
    <div className="mb-12 md:mb-16 grid grid-cols-1 md:grid-cols-12 items-end gap-4 border-b border-[var(--border-hairline)] pb-6">
      <div className="md:col-span-7 flex flex-wrap items-baseline gap-4">
        <h2
          className={`font-serif text-4xl sm:text-5xl md:text-[3.5rem] font-normal tracking-[-0.025em] leading-[1.02] ${
            dark ? 'text-ivory' : 'text-cherry'
          }`}
        >
          {title}
        </h2>
        {badge}
      </div>
      <div className="md:col-span-5 flex items-center gap-4 md:justify-end">
        <span
          className="hidden sm:block h-px w-16 gradient-accent-bar"
          aria-hidden="true"
        />
        <span
          className={`font-mono text-[11px] uppercase tracking-[0.16em] ${
            dark ? 'text-[#FFD6C9]' : 'text-charcoal-muted'
          }`}
        >
          {eyebrow}
          <span className="caret-blink ml-1 text-raspberry" aria-hidden="true">
            _
          </span>
        </span>
      </div>
    </div>
  );
};
