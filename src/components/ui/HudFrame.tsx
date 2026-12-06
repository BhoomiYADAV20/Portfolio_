import React from 'react';

interface HudFrameProps {
  children: React.ReactNode;
  className?: string;
  scanOnHover?: boolean;
  bracketColor?: string;
}

export const HudFrame: React.FC<HudFrameProps> = ({
  children,
  className = '',
  scanOnHover = false,
}) => {
  return (
    <div className={`relative ${scanOnHover ? 'group' : ''} ${className}`}>
      {children}
    </div>
  );
};
