import React, { useState } from 'react';

interface PortraitFrameProps {
  jpg: string;
  webp: string;
  avif: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  shape?: 'editorial' | 'circle' | 'tile';
  className?: string;
  placeholderLabel?: string;
  showPlaceholderNote?: boolean;
}

export const PortraitFrame: React.FC<PortraitFrameProps> = ({
  jpg,
  webp,
  avif,
  alt,
  width,
  height,
  priority = false,
  shape = 'editorial',
  className = '',
  showPlaceholderNote = false,
}) => {
  const [failed, setFailed] = useState(false);

  const shapeClass = shape === 'circle' ? 'rounded-full' : 'rounded-2xl';

  return (
    <div
      className={`relative overflow-hidden border border-[rgba(100,30,50,0.22)] bg-gradient-to-br from-[#4B1728] via-[#641E32] to-[#9E2850] ${shapeClass} ${className}`}
    >
      {!failed ? (
        <picture className="block h-full w-full">
          <source type="image/avif" srcSet={avif} />
          <source type="image/webp" srcSet={webp} />
          <img
            src={jpg}
            alt={alt}
            width={width}
            height={height}
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            fetchPriority={priority ? 'high' : undefined}
            onError={() => setFailed(true)}
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-editorial group-hover:scale-[1.03]"
          />
        </picture>
      ) : (
        <div
          className="relative flex h-full w-full flex-col items-center justify-center p-4 text-center select-none"
          role="img"
          aria-label={alt}
        >
          <span className="relative font-serif text-4xl sm:text-5xl font-normal tracking-[0.14em] text-[#F7F1E9]">
            BY
          </span>
          {showPlaceholderNote && <span className="relative mt-2 font-mono text-xs text-[#C4B9D6]">Portrait unavailable</span>}
        </div>
      )}

      {/* Subtle warm wine/raspberry color-grade tint for cross-photo cohesion */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#B9A7FF]/10 via-transparent to-[#F2A7D0]/10 mix-blend-soft-light"
        aria-hidden="true"
      />
    </div>
  );
};
