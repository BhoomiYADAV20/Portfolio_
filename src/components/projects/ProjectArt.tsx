import React from 'react';
import { motion } from 'framer-motion';
import { ProjectArtVariant } from '../../data/projects';

interface ProjectArtProps {
  variant: ProjectArtVariant;
  tone: 'cherry' | 'cream' | 'blush';
  title: string;
  screenshotUrl?: string;
  showPlaceholderSlot?: boolean;
  compact?: boolean;
}

const toneClasses: Record<'cherry' | 'cream' | 'blush', string> = {
  cherry: 'bg-[#3D1120] text-ivory',
  cream: 'bg-cream text-cherry',
  blush: 'bg-blush text-cherry',
};

export const ProjectArt: React.FC<ProjectArtProps> = ({
  variant,
  tone,
  title,
  screenshotUrl,
  showPlaceholderSlot = true,
  compact = false,
}) => {
  if (screenshotUrl) {
    return (
      <div className="relative h-full w-full overflow-hidden border border-[var(--border-hairline)] bg-[#240D16]">
        <img
          src={screenshotUrl}
          alt={`${title} interface preview`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  const isDarkPlate = tone === 'cherry';
  const strokePrimary = isDarkPlate ? '#F7F1E9' : 'var(--bg-cherry)';
  const strokeAccent = isDarkPlate ? '#FF6B81' : '#D6336C';
  const strokeSoft = isDarkPlate ? 'rgba(255, 214, 201, 0.25)' : 'rgba(100, 30, 50, 0.22)';
  const fillSoft = isDarkPlate ? 'rgba(214, 51, 108, 0.18)' : 'rgba(214, 51, 108, 0.1)';

  return (
    <div
      className={`relative h-full w-full overflow-hidden border border-[var(--border-hairline)] ${toneClasses[tone]}`}
      aria-label={`${title} engineering illustration`}
    >
      <svg
        viewBox="0 0 640 420"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid meet"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Subtle tensor / graph coordinate grid */}
        <g stroke={strokeSoft} strokeWidth="0.8">
          <line x1="64" y1="0" x2="64" y2="420" />
          <line x1="576" y1="0" x2="576" y2="420" />
          <line x1="0" y1="54" x2="640" y2="54" />
          <line x1="0" y1="348" x2="640" y2="348" />
        </g>

        {/* 01: EVA — Animated voice waveform + sliding Excel/Slides/Docs cards */}
        {variant === 'eva' && (
          <g>
            {/* Voice waveform bars */}
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => {
              const x = 112 + i * 16;
              const baseH = 18 + ((i * 19) % 44);
              return (
                <motion.rect
                  key={i}
                  x={x}
                  y={165 - baseH / 2}
                  width="6"
                  height={baseH}
                  rx="3"
                  fill={i % 3 === 0 ? strokeAccent : strokePrimary}
                  animate={{ scaleY: [0.55, 1.25, 0.7] }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    repeatType: 'reverse',
                    delay: i * 0.08,
                  }}
                  style={{ transformOrigin: `${x + 3}px 165px` }}
                />
              );
            })}
            <text
              x="112"
              y="222"
              fill={strokeAccent}
              fontSize="10"
              fontFamily="JetBrains Mono, monospace"
            >
              VOICE STREAM &#xB7; model.listen()
            </text>

            {/* Sliding Excel, Slides, Docs cards */}
            {[
              { y: 82, label: 'EXCEL \u00B7 TASK WORKFLOW', delay: 0 },
              { y: 152, label: 'SLIDES \u00B7 DECK SUPPORT', delay: 0.2 },
              { y: 222, label: 'DOCS \u00B7 SUMMARIZATION', delay: 0.4 },
            ].map((card) => (
              <motion.g
                key={card.label}
                initial={{ x: 24, opacity: 0.4 }}
                animate={{ x: [12, 0, 12], opacity: [0.85, 1, 0.85] }}
                transition={{
                  duration: 3.6,
                  repeat: Infinity,
                  delay: card.delay,
                }}
              >
                <rect
                  x="336"
                  y={card.y}
                  width="212"
                  height="48"
                  fill={fillSoft}
                  stroke={strokeAccent}
                  strokeWidth="1"
                />
                <circle cx="356" cy={card.y + 24} r="4" fill={strokeAccent} />
                <text
                  x="372"
                  y={card.y + 28}
                  fill={strokePrimary}
                  fontSize="10.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {card.label}
                </text>
              </motion.g>
            ))}
          </g>
        )}

        {/* 02: AI SmartControl — 21-point hand skeleton animating + gesture-to-command flow */}
        {variant === 'smartcontrol' && (
          <g>
            {/* 21-point hand landmark skeleton */}
            <g stroke={strokePrimary} strokeWidth="1.35" fill="none" strokeOpacity="0.85">
              {/* Wrist to fingers */}
              <path d="M 210 296 L 178 248 L 152 208 L 130 176 L 114 152" />
              <path d="M 210 296 L 194 218 L 190 162 L 188 122 L 186 92" />
              <path d="M 210 296 L 218 208 L 220 144 L 222 102 L 224 74" />
              <path d="M 210 296 L 242 218 L 250 158 L 256 118 L 260 92" />
              <path d="M 210 296 L 266 236 L 284 188 L 296 154 L 306 130" />
              <path d="M 194 218 L 218 208 L 242 218 L 266 236" />
            </g>
            {[
              [210, 296],
              [178, 248],
              [152, 208],
              [130, 176],
              [114, 152],
              [194, 218],
              [190, 162],
              [188, 122],
              [186, 92],
              [218, 208],
              [220, 144],
              [222, 102],
              [224, 74],
              [242, 218],
              [250, 158],
              [256, 118],
              [260, 92],
              [266, 236],
              [284, 188],
              [296, 154],
              [306, 130],
            ].map(([cx, cy], idx) => (
              <motion.circle
                key={idx}
                cx={cx}
                cy={cy}
                r={idx === 0 ? 5 : 3.5}
                fill={idx % 4 === 0 ? strokeAccent : strokePrimary}
                animate={{ scale: [1, 1.35, 1] }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  delay: idx * 0.06,
                }}
                style={{ transformOrigin: `${cx}px ${cy}px` }}
              />
            ))}

            {/* Gesture-to-Command pipeline */}
            {[
              { y: 106, text: 'GESTURE -> SYS CONTROL' },
              { y: 176, text: 'VOICE   -> AI Q&A' },
              { y: 246, text: 'INPUT   -> MATH SOLVER' },
            ].map((row, idx) => (
              <g key={row.text}>
                <motion.line
                  x1="316"
                  y1={row.y + 18}
                  x2="366"
                  y2={row.y + 18}
                  stroke={strokeAccent}
                  strokeWidth="1.4"
                  animate={{ strokeDashoffset: [0, -16] }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: 'linear', delay: idx * 0.2 }}
                />
                <rect
                  x="368"
                  y={row.y}
                  width="184"
                  height="36"
                  fill={fillSoft}
                  stroke={strokePrimary}
                  strokeOpacity="0.45"
                />
                <text
                  x="380"
                  y={row.y + 22}
                  fill={strokePrimary}
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {row.text}
                </text>
              </g>
            ))}
          </g>
        )}

        {/* 03: Focuz timer dial and streak markers */}
        {variant === 'focuz' && (
          <g>
            <circle
              cx="224"
              cy="192"
              r="102"
              fill="none"
              stroke={strokeSoft}
              strokeWidth="1.2"
            />
            <circle
              cx="224"
              cy="192"
              r="82"
              fill="none"
              stroke={strokePrimary}
              strokeOpacity="0.25"
              strokeWidth="1"
            />
            <motion.circle
              cx="224"
              cy="192"
              r="102"
              fill="none"
              stroke={strokeAccent}
              strokeWidth="3"
              strokeLinecap="round"
              animate={{ strokeDashoffset: [480, 120, 480] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '224px 192px', rotate: '-90deg' }}
            />
            <text
              x="224"
              y="188"
              textAnchor="middle"
              fill={strokePrimary}
              fontSize="11"
              fontFamily="JetBrains Mono, monospace"
            >
              SESSION LOOP
            </text>
            <text
              x="224"
              y="214"
              textAnchor="middle"
              fill={strokeAccent}
              fontSize="10"
              fontFamily="JetBrains Mono, monospace"
            >
              FASTAPI &#xB7; GENAI
            </text>

            {/* Streak markers */}
            <text
              x="384"
              y="128"
              fill={strokePrimary}
              fontSize="10.5"
              fontFamily="JetBrains Mono, monospace"
            >
              STREAKS &amp; BREAKS
            </text>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <motion.rect
                key={i}
                x={384 + i * 28}
                y="148"
                width="18"
                height="18"
                fill={strokeAccent}
                animate={{ opacity: [0.25, 1, 0.25] }}
                transition={{ duration: 2.2, repeat: Infinity, delay: i * 0.25 }}
              />
            ))}
            {[
              { y: 196, label: 'POST /sessions/start' },
              { y: 242, label: 'POST /tasks/expand' },
            ].map((r) => (
              <g key={r.label}>
                <rect
                  x="384"
                  y={r.y}
                  width="174"
                  height="34"
                  fill={fillSoft}
                  stroke={strokePrimary}
                  strokeOpacity="0.4"
                />
                <text
                  x="396"
                  y={r.y + 21}
                  fill={strokePrimary}
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {r.label}
                </text>
              </g>
            ))}
          </g>
        )}

        {/* 04: Brain Tumor MRI — Abstract slice outlines + sweeping scan line + 4 class highlights */}
        {variant === 'brain-mri' && (
          <g>
            <circle
              cx="320"
              cy="188"
              r="112"
              fill={fillSoft}
              stroke={strokeSoft}
              strokeWidth="1"
            />
            {/* Abstract geometric hemisphere outlines */}
            <path
              d="M 312 108 C 262 108, 232 146, 234 188 C 236 232, 264 266, 312 266 Z"
              fill="none"
              stroke={strokePrimary}
              strokeWidth="1.5"
            />
            <path
              d="M 328 108 C 378 108, 408 146, 406 188 C 404 232, 376 266, 328 266 Z"
              fill="none"
              stroke={strokePrimary}
              strokeWidth="1.5"
            />
            <ellipse
              cx="286"
              cy="184"
              rx="22"
              ry="34"
              fill="none"
              stroke={strokeAccent}
              strokeOpacity="0.55"
              strokeWidth="1"
            />
            <ellipse
              cx="354"
              cy="184"
              rx="22"
              ry="34"
              fill="none"
              stroke={strokeAccent}
              strokeOpacity="0.55"
              strokeWidth="1"
            />

            {/* Sweeping scan line */}
            <motion.line
              x1="210"
              x2="430"
              y1="100"
              y2="100"
              stroke={strokeAccent}
              strokeWidth="2"
              animate={{ y1: [96, 276, 96], y2: [96, 276, 96] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* 4 class labels highlighting in turn */}
            {[
              { x: 96, y: 108, label: '01 \u00B7 GLIOMA', delay: 0 },
              { x: 446, y: 108, label: '02 \u00B7 MENINGIOMA', delay: 0.9 },
              { x: 96, y: 278, label: '03 \u00B7 PITUITARY', delay: 1.8 },
              { x: 446, y: 278, label: '04 \u00B7 NO TUMOR', delay: 2.7 },
            ].map((cls) => (
              <motion.text
                key={cls.label}
                x={cls.x}
                y={cls.y}
                fill={strokeAccent}
                fontSize="10.5"
                fontFamily="JetBrains Mono, monospace"
                animate={{ opacity: [0.35, 1, 0.35] }}
                transition={{ duration: 3.6, repeat: Infinity, delay: cls.delay }}
              >
                {cls.label}
              </motion.text>
            ))}
          </g>
        )}

        {/* 05: EMI Prediction — Imbalanced -> Balanced SMOTE bars + pipeline to Random Forest */}
        {variant === 'emi' && (
          <g>
            {/* Left: Class bars morphing from imbalanced to balanced */}
            <text
              x="104"
              y="98"
              fill={strokePrimary}
              fontSize="10"
              fontFamily="JetBrains Mono, monospace"
            >
              SMOTE RESAMPLING
            </text>
            <line x1="96" y1="276" x2="276" y2="276" stroke={strokePrimary} strokeOpacity="0.5" />
            <rect x="122" y="136" width="44" height="140" fill={strokePrimary} fillOpacity="0.85" />
            <motion.rect
              x="194"
              width="44"
              fill={strokeAccent}
              animate={{ y: [232, 136, 232], height: [44, 140, 44] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            />
            <text x="118" y="294" fill={strokePrimary} fontSize="9.5" fontFamily="JetBrains Mono, monospace">
              MAJ
            </text>
            <text x="198" y="294" fill={strokeAccent} fontSize="9.5" fontFamily="JetBrains Mono, monospace">
              MIN
            </text>

            {/* Pipeline flow arrow */}
            <motion.line
              x1="288"
              y1="206"
              x2="358"
              y2="206"
              stroke={strokeAccent}
              strokeWidth="1.6"
              animate={{ strokeDashoffset: [0, -18] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
            />

            {/* Random Forest node box */}
            <rect
              x="368"
              y="148"
              width="178"
              height="112"
              fill={fillSoft}
              stroke={strokePrimary}
              strokeOpacity="0.55"
            />
            <text
              x="457"
              y="196"
              textAnchor="middle"
              fill={strokePrimary}
              fontSize="11"
              fontFamily="JetBrains Mono, monospace"
            >
              RANDOM FOREST
            </text>
            <text
              x="457"
              y="218"
              textAnchor="middle"
              fill={strokeAccent}
              fontSize="9.5"
              fontFamily="JetBrains Mono, monospace"
            >
              MLFLOW TRACKING
            </text>
          </g>
        )}

        {/* 06: Yes Bank Stock Price — Self-drawing line series + forecast band (no prices) */}
        {variant === 'yesbank' && (
          <g>
            {/* Forecast confidence band */}
            <motion.path
              d="M 88 268 L 154 232 L 214 252 L 280 184 L 340 206 L 406 140 L 474 162 L 548 110 L 548 168 L 474 206 L 406 184 L 340 242 L 280 224 L 214 282 L 154 266 L 88 296 Z"
              fill={fillSoft}
              animate={{ opacity: [0.35, 0.8, 0.35] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
            <motion.path
              d="M 88 282 L 154 249 L 214 267 L 280 204 L 340 224 L 406 162 L 474 184 L 548 139"
              fill="none"
              stroke={strokeAccent}
              strokeWidth="2.2"
              animate={{ strokeDashoffset: [620, 0] }}
              transition={{ duration: 2.8, repeat: Infinity, repeatDelay: 1.5, ease: 'easeInOut' }}
            />
            <text
              x="88"
              y="98"
              fill={strokePrimary}
              fontSize="10.5"
              fontFamily="JetBrains Mono, monospace"
            >
              REGRESSION &amp; ENSEMBLE FORECAST BAND
            </text>
          </g>
        )}

        {/* Gallery 07-13: Animated monoline engineering icons */}
        {(variant === 'shopper' ||
          variant === 'phonepe' ||
          variant === 'aerial' ||
          variant === 'text-simplifier' ||
          variant === 'travel-mlops' ||
          variant === 'fashion-trend' ||
          variant === 'pocket-mitra') && (
          <g>
            <motion.circle
              cx="320"
              cy="192"
              r="86"
              fill={fillSoft}
              stroke={strokeAccent}
              strokeWidth="1.2"
              animate={{ rotate: 360 }}
              transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
              style={{ transformOrigin: '320px 192px' }}
            />
            <circle
              cx="320"
              cy="192"
              r="46"
              fill="none"
              stroke={strokePrimary}
              strokeWidth="1.5"
            />
            <circle cx="320" cy="192" r="5" fill={strokeAccent} />
            <text
              x="320"
              y="314"
              textAnchor="middle"
              fill={strokePrimary}
              fontSize="10.5"
              fontFamily="JetBrains Mono, monospace"
            >
              {variant.toUpperCase()} &#xB7; ENGINEERING MODULE
            </text>
          </g>
        )}
      </svg>

      {showPlaceholderSlot && !compact && (
        <div
          className={`pointer-events-none absolute bottom-2.5 left-3 right-3 flex items-center justify-between border px-3 py-1.5 backdrop-blur-[2px] ${
            isDarkPlate
              ? 'border-peach/25 bg-[#240D16]/85 text-peach'
              : 'border-[var(--border-hairline)] bg-ivory/90 text-charcoal-muted'
          }`}
        >
          <span className="font-mono text-[9.5px] uppercase tracking-[0.14em]">
            Screenshots coming soon &#xB7; /public/projects/
          </span>
        </div>
      )}
    </div>
  );
};
