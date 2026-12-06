import React from 'react';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  className = '',
  delayMs = 0,
}) => {
  return (
    <div
      style={{ transitionDelay: `${delayMs}ms`, opacity: 1 }}
      className={className}
    >
      {children}
    </div>
  );
};
