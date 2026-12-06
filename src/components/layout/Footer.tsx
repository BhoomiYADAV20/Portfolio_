import React from 'react';
import { profile } from '../../data/profile';
import { sitePhotos } from '../../data/site';
import { PortraitFrame } from '../ui/PortraitFrame';

interface FooterProps {
  showPlaceholders: boolean;
  onTogglePlaceholders: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  showPlaceholders,
  onTogglePlaceholders,
}) => {
  return (
    <footer
      className="border-t border-[#FF6B81]/20 py-7 text-[#FFD6C9]"
      style={{ backgroundColor: 'var(--footer-surface)' }}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-10 lg:px-14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <PortraitFrame
            jpg={sitePhotos.supporting3.jpg}
            webp={sitePhotos.supporting3.webp}
            avif={sitePhotos.supporting3.avif}
            alt={sitePhotos.supporting3.alt}
            width={40}
            height={40}
            shape="circle"
            className="h-9 w-9 shrink-0 border-coral/40"
            placeholderLabel="bhoomi-3.jpg"
          />
          <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#F7F1E9]/85">
            &#xA9; 2026 {profile.name} &#xB7; B.E. Artificial Intelligence &amp; Machine
            Learning &#xB7; {profile.location}
          </p>
        </div>

        <button
          type="button"
          onClick={onTogglePlaceholders}
          className="border border-[#FF6B81]/35 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#FFD6C9] transition-colors hover:border-coral hover:bg-raspberry hover:text-ivory"
        >
          Placeholder Notes: {showPlaceholders ? 'Shown' : 'Hidden'}
        </button>
      </div>
    </footer>
  );
};
