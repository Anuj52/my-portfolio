import type { ThemeMode } from '../App';
import CourtInType from './court/CourtInType';

interface HeroProps {
  theme: ThemeMode;
}

export default function Hero({ theme }: HeroProps) {
  return (
    <section id="home" aria-labelledby="hero-title" className="bg-canvas pt-6 pb-8 sm:pt-7 sm:pb-10 lg:pt-8 lg:pb-10">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[68px]">
        {/* Identity masthead — name/role left, single concise research statement right */}
        <div className="grid grid-cols-1 gap-4 pb-5 md:grid-cols-12 md:items-end md:gap-8 lg:pb-6">
          <div className="md:col-span-7">
            <h1
              id="hero-title"
              className="font-display text-[clamp(2.35rem,4.5vw,4.15rem)] font-bold leading-[1.02] tracking-[-0.04em] text-fg"
            >
              Anuj Chaudhary
              <span className="text-[var(--court-axis)]" aria-hidden="true">
                .
              </span>
            </h1>
            <p className="mt-2 font-sans text-[17px] font-medium leading-snug text-fg sm:text-[19px]">
              Machine Learning &amp; AI Engineer
            </p>
          </div>

          <p className="max-w-[38ch] font-sans text-[16px] leading-[1.52] text-muted md:col-span-5 md:justify-self-end lg:text-[17px]">
            I train language models on Indian court judgments. I study what they miss in long
            documents and how to check their answers against the source.
          </p>
        </div>

        {/* Fine drafting rule with subtle end ticks */}
        <div className="court-rule-ticks" aria-hidden="true" />

        {/* Opening interactive demonstration: Court in Type */}
        <CourtInType theme={theme} />
      </div>
    </section>
  );
}
