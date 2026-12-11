import { ArrowDown, ArrowUpRight, Award, Code2, Layers, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { HeroCanvas } from './canvas/HeroCanvas';
import { CountUp } from './reactbits/CountUp';
import { Magnet } from './reactbits/Magnet';
import { RotatingText } from './reactbits/RotatingText';
import { ScrollReveal } from './reactbits/ScrollReveal';
import { SplitText } from './reactbits/SplitText';
import { SpotlightCard } from './reactbits/SpotlightCard';

export function Hero({ onNavigateSection }) {
  const { t } = useLanguage();

  const handleScrollTo = (id) => {
    if (onNavigateSection) {
      onNavigateSection(id);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-4rem)] overflow-hidden pb-16 pt-10 sm:pt-16 lg:pb-24 lg:pt-20"
    >
      {/* Interactive HTML5 Canvas Constellation Background */}
      <HeroCanvas />

      {/* Classic Radial Ambient Glow */}
      <div
        className="pointer-events-none absolute -top-28 left-1/2 h-[440px] w-[440px] -translate-x-1/2 rounded-full opacity-20 blur-3xl"
        style={{
          background: 'radial-gradient(circle, var(--color-primary), transparent 70%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Typography & CTAs */}
          <div className="lg:col-span-7">
            <ScrollReveal delay={50}>
              <div className="inline-flex items-center gap-2 rounded-full classic-border bg-base-200/85 px-4 py-1.5 text-xs font-medium tracking-wide text-primary shadow-sm backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{t.hero.badge}</span>
              </div>
            </ScrollReveal>

            <div className="mt-6">
              <p className="text-sm font-medium uppercase tracking-[0.22em] text-base-content/70 sm:text-base">
                {t.hero.greeting}
              </p>

              <h1 className="mt-2 font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
                <SplitText text={t.hero.name} delay={55} by="words" />
              </h1>

              <div className="mt-4 flex flex-wrap items-center gap-2.5 text-lg font-medium sm:text-2xl">
                <span className="text-base-content/75">{t.hero.rolePrefix}</span>
                <span className="rounded-xl classic-border bg-base-200/80 px-3.5 py-1 font-semibold">
                  <RotatingText
                    texts={t.hero.roles}
                    interval={2800}
                    className="shiny-text"
                  />
                </span>
              </div>
            </div>

            <ScrollReveal delay={180}>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-base-content/80 sm:text-lg">
                {t.hero.description}
              </p>
            </ScrollReveal>

            {/* Primary CTA Buttons */}
            <ScrollReveal delay={260}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Magnet strength={0.25}>
                  <button
                    type="button"
                    onClick={() => handleScrollTo('projects')}
                    className="btn btn-primary btn-lg rounded-full px-7 font-semibold shadow-lg transition-all hover:shadow-primary/25"
                  >
                    <span>{t.hero.ctaProjects}</span>
                    <ArrowUpRight className="h-5 w-5" />
                  </button>
                </Magnet>

                <Magnet strength={0.2}>
                  <button
                    type="button"
                    onClick={() => handleScrollTo('contact')}
                    className="btn btn-outline btn-lg rounded-full border-primary/40 px-7 font-semibold text-base-content hover:border-primary hover:bg-primary/10 hover:text-primary"
                  >
                    {t.hero.ctaContact}
                  </button>
                </Magnet>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Classic Editorial Crest & Live Signature Card */}
          <div className="lg:col-span-5">
            <ScrollReveal delay={220} direction="left">
              <SpotlightCard className="p-6 sm:p-8 shadow-2xl">
                <div className="flex flex-col items-center text-center">
                  {/* Ornamental Rotating Monogram Ring */}
                  <div className="animate-float-gentle relative flex h-40 w-40 items-center justify-center rounded-full classic-border-strong bg-base-100/90 shadow-inner sm:h-48 sm:w-48">
                    <div className="absolute inset-3 rounded-full border border-dashed border-primary/40 animate-spin [animation-duration:28s]" />
                    <div className="absolute inset-6 rounded-full border border-primary/20" />
                    <div className="relative flex flex-col items-center">
                      <span className="font-display text-5xl font-bold tracking-widest text-primary sm:text-6xl">
                        MA
                      </span>
                      <span className="mt-1 font-mono-code text-[10px] uppercase tracking-[0.22em] text-base-content/70">
                        {t.hero.crestBadge}
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-bold text-base-content">
                    {t.hero.crestTitle}
                  </h3>
                  <p className="mt-1.5 text-sm text-base-content/70">
                    {t.hero.crestSubtitle}
                  </p>

                  {/* Tech Pills Preview */}
                  <div className="mt-6 flex flex-wrap justify-center gap-2">
                    {['React', 'Tailwind CSS', 'DaisyUI', 'Swiper JS', 'Canvas JS', 'React Bits'].map(
                      (item) => (
                        <span
                          key={item}
                          className="badge badge-outline border-primary/30 bg-base-100/70 px-3 py-2.5 font-mono-code text-xs text-base-content/85"
                        >
                          {item}
                        </span>
                      )
                    )}
                  </div>

                  {/* Direct Social Badges */}
                  <div className="mt-6 grid w-full grid-cols-2 gap-3 border-t border-primary/15 pt-5">
                    <a
                      href="https://t.me/taqvoly"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm rounded-xl classic-border bg-base-100/80 font-mono-code text-xs hover:border-primary hover:text-primary"
                    >
                      @taqvoly
                    </a>
                    <a
                      href="https://www.instagram.com/soibjonv.m"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm rounded-xl classic-border bg-base-100/80 font-mono-code text-xs hover:border-primary hover:text-primary"
                    >
                      @soibjonv.m
                    </a>
                  </div>
                </div>
              </SpotlightCard>
            </ScrollReveal>
          </div>
        </div>

        {/* Bottom Stats Bar */}
        <ScrollReveal delay={320}>
          <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
            <SpotlightCard className="p-5">
              <div className="flex items-center justify-between">
                <span className="font-display text-3xl font-bold text-primary sm:text-4xl">
                  <CountUp
                    to={t.hero.stats.projectsValue}
                    suffix={t.hero.stats.projectsSuffix}
                  />
                </span>
                <Layers className="h-6 w-6 text-primary/70" />
              </div>
              <p className="mt-2 text-xs font-medium uppercase tracking-wider text-base-content/70">
                {t.hero.stats.projectsLabel}
              </p>
            </SpotlightCard>

            <SpotlightCard className="p-5">
              <div className="flex items-center justify-between">
                <span className="font-display text-3xl font-bold text-primary sm:text-4xl">
                  <CountUp
                    to={t.hero.stats.experienceValue}
                    suffix={t.hero.stats.experienceSuffix}
                    duration={900}
                  />
                </span>
                <Award className="h-6 w-6 text-primary/70" />
              </div>
              <p className="mt-2 text-xs font-medium uppercase tracking-wider text-base-content/70">
                {t.hero.stats.experienceLabel}
              </p>
            </SpotlightCard>

            <SpotlightCard className="p-5">
              <div className="flex items-center justify-between">
                <span className="font-display text-3xl font-bold text-primary sm:text-4xl">
                  <CountUp
                    to={t.hero.stats.techValue}
                    suffix={t.hero.stats.techSuffix}
                  />
                </span>
                <Code2 className="h-6 w-6 text-primary/70" />
              </div>
              <p className="mt-2 text-xs font-medium uppercase tracking-wider text-base-content/70">
                {t.hero.stats.techLabel}
              </p>
            </SpotlightCard>

            <SpotlightCard className="p-5">
              <div className="flex items-center justify-between">
                <span className="font-display text-3xl font-bold text-primary sm:text-4xl">
                  {t.hero.stats.schoolValue}
                </span>
                <Sparkles className="h-6 w-6 text-primary/70" />
              </div>
              <p className="mt-2 text-xs font-medium uppercase tracking-wider text-base-content/70">
                {t.hero.stats.schoolLabel}
              </p>
            </SpotlightCard>
          </div>
        </ScrollReveal>

        {/* Scroll Indicator */}
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => handleScrollTo('about')}
            className="group flex flex-col items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-base-content/55 transition-colors hover:text-primary"
          >
            <span>{t.hero.scrollDown}</span>
            <ArrowDown className="h-4 w-4 animate-bounce text-primary" />
          </button>
        </div>
      </div>
    </section>
  );
}
