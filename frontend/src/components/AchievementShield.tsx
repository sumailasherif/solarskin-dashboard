// The award shield on the journey section: "Phase 2 · Advanced · 2026–27" for the
// Global Sustainability Challenge, in SolarSkin colours (forest green shield, solar yellow
// ribbon and sun). Our own drawing, not an official challenge logo.
// Drawn in SVG so it stays sharp at every size. Set its size with a class, e.g. "w-56".
import { useId } from 'react';
import { useTranslation } from 'react-i18next';

// The shield outline (240 × 280 drawing units): flat shoulders, a curved point at the bottom.
const SHIELD =
  'M120 8 L216 30 Q226 33 226 43 V148 Q226 214 120 272 Q14 214 14 148 V43 Q14 33 24 30 Z';

// The small sun at the top: 8 rays around a disc
const RAYS = Array.from({ length: 8 }, (_, i) => (i * Math.PI) / 4);

export function AchievementShield({ className = '' }: { className?: string }) {
  const { t } = useTranslation();
  const id = useId();

  return (
    <svg
      viewBox="0 0 240 284"
      role="img"
      aria-label={t('journey.shield.label')}
      className={className}
    >
      <defs>
        <linearGradient id={`${id}-fill`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--color-forest-700)" />
          <stop offset="1" stopColor="var(--color-forest-950)" />
        </linearGradient>
        {/* Soft sunlight from the top of the shield */}
        <radialGradient id={`${id}-glow`} cx="0.5" cy="0.05" r="0.7">
          <stop offset="0" stopColor="var(--color-solar)" stopOpacity="0.35" />
          <stop offset="1" stopColor="var(--color-solar)" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Shadow, shield, glow, and a thin yellow line just inside the edge */}
      <path d={SHIELD} transform="translate(0 6)" fill="var(--color-forest-950)" opacity="0.35" />
      <path d={SHIELD} fill={`url(#${id}-fill)`} />
      <path d={SHIELD} fill={`url(#${id}-glow)`} />
      <path
        d={SHIELD}
        transform="translate(120 140) scale(0.92) translate(-120 -140)"
        fill="none"
        stroke="var(--color-solar)"
        strokeOpacity="0.55"
        strokeWidth="1.5"
      />

      {/* Sun */}
      <g transform="translate(120 42)" fill="var(--color-solar)" stroke="var(--color-solar)">
        <circle r="7" stroke="none" />
        {RAYS.map((a) => (
          <line
            key={a}
            x1={Math.cos(a) * 11}
            y1={Math.sin(a) * 11}
            x2={Math.cos(a) * 15}
            y2={Math.sin(a) * 15}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        ))}
      </g>

      {/* Challenge name */}
      <g
        fill="var(--color-leaf-300)"
        fontSize="9.5"
        fontWeight="600"
        letterSpacing="1.6"
        textAnchor="middle"
        className="font-sans"
      >
        <text x="120" y="76">
          {t('journey.shield.top1')}
        </text>
        <text x="120" y="89">
          {t('journey.shield.top2')}
        </text>
      </g>

      {/* The big word */}
      <text
        x="120"
        y="133"
        fill="white"
        fontSize="31"
        fontWeight="700"
        textAnchor="middle"
        className="font-display"
      >
        {t('journey.shield.main')}
      </text>

      {/* Ribbon: folded tails behind, the band in front, wider than the shield */}
      <path d="M2 160 H30 V188 H2 L12 174 Z" fill="#c98d12" />
      <path d="M238 160 H210 V188 H238 L228 174 Z" fill="#c98d12" />
      <rect x="10" y="153" width="220" height="30" rx="2" fill="var(--color-solar)" />
      <text
        x="120"
        y="172.5"
        fill="var(--color-forest-950)"
        fontSize="11"
        fontWeight="700"
        letterSpacing="2.2"
        textAnchor="middle"
        className="font-display"
      >
        {t('journey.shield.ribbon')}
      </text>

      {/* Year between two short lines */}
      <g stroke="white" strokeOpacity="0.3" strokeWidth="1">
        <line x1="52" y1="217" x2="78" y2="217" />
        <line x1="162" y1="217" x2="188" y2="217" />
      </g>
      <text
        x="120"
        y="222.5"
        fill="white"
        fontSize="15"
        fontWeight="600"
        textAnchor="middle"
        className="font-display"
      >
        {t('journey.shield.year')}
      </text>
    </svg>
  );
}
