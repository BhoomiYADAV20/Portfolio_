import React, { useRef, useState } from 'react';

interface TiltSheenCardProps {
  children: React.ReactNode;
  className?: string;
  cursorLabel?: string;
}

export const TiltSheenCard: React.FC<TiltSheenCardProps> = ({
  children,
  className = '',
  cursorLabel,
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50, active: false });

  const isEnabled = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isEnabled() || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 5,
      ry: (px - 0.5) * 6,
      mx: px * 100,
      my: py * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt((prev) => ({ ...prev, rx: 0, ry: 0, active: false }));
  };

  return (
    <div
      ref={cardRef}
      data-cursor={cursorLabel}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: tilt.active
          ? `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
          : 'perspective(900px) rotateX(0deg) rotateY(0deg)',
        transition: 'transform 350ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={`relative ${className}`}
    >
      {/* Holographic raspberry/coral/peach moving sheen */}
      <div
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
        style={{
          opacity: tilt.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${tilt.mx}% ${tilt.my}%, rgba(255, 214, 201, 0.22), rgba(214, 51, 108, 0.12) 45%, transparent 72%)`,
        }}
        aria-hidden="true"
      />
      {children}
    </div>
  );
};
