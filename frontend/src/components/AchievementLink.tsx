// The hero's achievement badge: a solid yellow "Phase 2" tag (with a live pulse) followed by
// the challenge name, and a soft light that sweeps across every few seconds. On hover the
// whole pill lights up and the arrow nudges down. It jumps to the journey section.
// Used by the website (App.tsx) and the simulator's website screen.
// All motion stops for people who turn animations off (see index.css).
import { useTranslation } from 'react-i18next';

export function AchievementLink({ className = '' }: { className?: string }) {
  const { t } = useTranslation();

  return (
    <a
      href="#journey"
      className={`group relative inline-flex animate-rise items-center gap-3 overflow-hidden rounded-full bg-forest-950/70 py-1.5 pr-4 pl-1.5 text-xs font-semibold text-white/90 ring-1 ring-solar/40 backdrop-blur transition duration-300 hover:shadow-[0_0_32px_-6px] hover:shadow-solar hover:ring-solar sm:text-sm ${className}`}
    >
      {/* Light sweeping across the pill */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 animate-badge-sweep bg-gradient-to-r from-transparent via-solar/25 to-transparent"
      />

      {/* "Phase 2" tag with a pulsing dot */}
      <span className="relative inline-flex shrink-0 items-center gap-1.5 rounded-full bg-solar px-2.5 py-1 font-display text-[0.65rem] font-bold tracking-wider text-forest-950 uppercase sm:text-xs">
        <span aria-hidden className="relative flex h-1.5 w-1.5">
          <span className="absolute inset-0 animate-ping rounded-full bg-forest-950/60" />
          <span className="relative h-1.5 w-1.5 rounded-full bg-forest-950" />
        </span>
        {t('hero.badgeTag')}
      </span>

      <span className="relative transition-colors group-hover:text-solar">{t('hero.badge')}</span>

      <svg
        viewBox="0 0 16 16"
        className="relative h-3.5 w-3.5 shrink-0 text-solar transition-transform duration-300 group-hover:translate-y-0.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M8 3v10M3.5 8.5 8 13l4.5-4.5" />
      </svg>
    </a>
  );
}
