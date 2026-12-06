import React from 'react';

interface StatusBadgeProps {
  status: string;
  tone?: 'light' | 'dark';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  tone = 'light',
}) => {
  const isInProgress = status.toLowerCase().includes('in progress');
  const isConcept = status.toLowerCase().includes('concept');

  const dotColor = isInProgress ? 'bg-lilac' : isConcept ? 'bg-peach' : 'bg-rose';

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-xs uppercase tracking-[0.1em] ${
        tone === 'dark'
          ? 'border-lilac/40 bg-bg-2 text-text-primary'
          : 'border-lilac/40 bg-bg-1 text-text-primary'
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          tone === 'dark' ? 'bg-peach' : dotColor
        }`}
        aria-hidden="true"
      />
      {status}
    </span>
  );
};
