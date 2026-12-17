// "Our journey": where SolarSkin is in the Global Sustainability Challenge, in three steps.
// The badge in the hero links here. When the project moves on, update the steps in
// locales/en.json and the STATES list below.
import { useTranslation } from 'react-i18next';
import { GSC_URL } from '../content/site';
import { AchievementShield } from './AchievementShield';
import { Reveal } from './Reveal';

type Step = { h: string; status: string; p: string };
type State = 'done' | 'current' | 'next';

// One state per step in locales/en.json, in the same order
const STATES: State[] = ['done', 'current', 'next'];

const LINE: Record<State, string> = {
  done: 'border-leaf',
  current: 'border-solar',
  next: 'border-white/20',
};

const TAG: Record<State, string> = {
  done: 'bg-leaf/15 text-leaf-300 ring-1 ring-leaf/30',
  current: 'bg-solar text-forest-950',
  next: 'text-white/70 ring-1 ring-white/25',
};

export function JourneySection() {
  const { t } = useTranslation();
  const steps = t('journey.steps', { returnObjects: true }) as Step[];

  return (
    <section id="journey" className="bg-forest-950 px-4 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-7xl">
        {/* Title and intro on the left, the award shield on the right (above the title on phones) */}
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto]">
          <Reveal delayMs={150} className="lg:order-2">
            <AchievementShield className="w-44 animate-float drop-shadow-[0_18px_40px_rgba(245,184,46,0.18)] sm:w-56" />
          </Reveal>
          <Reveal className="max-w-3xl">
            <h2 className="font-display text-[clamp(1.8rem,5vw,3.75rem)] leading-none font-bold uppercase">
              {t('journey.title')}
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
              {t('journey.lead')}
            </p>
          </Reveal>
        </div>

        <ol className="mt-14 grid gap-10 md:grid-cols-3">
          {steps.map((step, i) => {
            const state = STATES[i] ?? 'next';
            return (
              <li key={step.h} aria-current={state === 'current' ? 'step' : undefined}>
                <Reveal delayMs={i * 150} className={`border-t-2 pt-6 ${LINE[state]}`}>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${TAG[state]}`}
                  >
                    {state === 'done' && (
                      <svg
                        viewBox="0 0 16 16"
                        className="h-3 w-3"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden
                      >
                        <path d="m3 8.5 3.5 3.5L13 4.5" />
                      </svg>
                    )}
                    {step.status}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold">{step.h}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/70">{step.p}</p>
                </Reveal>
              </li>
            );
          })}
        </ol>

        <a
          href={GSC_URL}
          target="_blank"
          rel="noreferrer"
          className="mt-12 inline-block text-sm font-semibold text-solar underline underline-offset-4 transition hover:text-solar-300"
        >
          {t('journey.link')}
        </a>
      </div>
    </section>
  );
}
