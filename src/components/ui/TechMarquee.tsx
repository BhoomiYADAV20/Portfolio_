import React from 'react';

const STACK_TICKER = [
  'Python',
  'TensorFlow',
  'Keras',
  'scikit-learn',
  'OpenCV',
  'MediaPipe',
  'FastAPI',
  'Streamlit',
  'MLflow',
  'Flask',
];

export const TechMarquee: React.FC<{ variant?: 'light' | 'wine' }> = ({
  variant = 'wine',
}) => {
  const isWine = variant === 'wine';

  return (
    <div
      className={`marquee-wrapper overflow-hidden border-y border-[var(--border-hairline)] py-3.5 ${
        isWine
          ? 'bg-gradient-to-r from-[#4B1728] via-[#641E32] to-[#8C2143] text-[#F7F1E9]'
          : 'bg-cream text-cherry'
      }`}
      aria-label="Core AI and machine learning stack"
    >
      <div className="marquee-track items-center">
        {[0, 1].map((dup) => (
          <div
            key={dup}
            className="flex items-center gap-8 pr-8"
            aria-hidden={dup === 1}
          >
            {STACK_TICKER.map((item) => (
              <span
                key={`${dup}-${item}`}
                className="inline-flex items-center gap-8 font-mono text-xs uppercase tracking-[0.18em] whitespace-nowrap"
              >
                <span>{item}</span>
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isWine ? 'bg-coral' : 'bg-raspberry'
                  }`}
                />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
