import { GraduationCap, Send, ShieldCheck, Sparkles, Terminal } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { InstagramIcon } from './SocialIcons';
import { ScrollReveal } from './reactbits/ScrollReveal';
import { SplitText } from './reactbits/SplitText';
import { SpotlightCard } from './reactbits/SpotlightCard';

export function About() {
  const { t } = useLanguage();

  const highlightIcons = [Terminal, GraduationCap, ShieldCheck, Sparkles];

  return (
    <section id="about" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal>
          <div className="max-w-3xl">
            <span className="font-mono-code text-xs font-semibold uppercase tracking-[0.25em] text-primary">
              {t.about.eyebrow}
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight sm:text-5xl">
              <SplitText text={t.about.title} delay={30} />
            </h2>
            <p className="mt-4 text-base text-base-content/75 sm:text-lg">
              {t.about.subtitle}
            </p>
          </div>
        </ScrollReveal>

        {/* Two-Column Content */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left Bio & Timeline */}
          <div className="space-y-8 lg:col-span-6">
            <ScrollReveal delay={80}>
              <SpotlightCard className="p-6 sm:p-8">
                <div className="space-y-4 text-base leading-relaxed text-base-content/85">
                  <p>{t.about.bio1}</p>
                  <p>{t.about.bio2}</p>
                  <p>{t.about.bio3}</p>
                </div>

                {/* Direct Social Links */}
                <div className="mt-7 border-t border-primary/15 pt-6">
                  <p className="mb-3 font-mono-code text-xs uppercase tracking-widest text-primary">
                    {t.about.connectTitle}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href="https://t.me/taqvoly"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm rounded-full gap-2 px-5"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>{t.about.telegramLabel}</span>
                    </a>
                    <a
                      href="https://www.instagram.com/soibjonv.m"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline btn-sm rounded-full gap-2 border-primary/40 px-5 hover:border-primary hover:bg-primary/10 hover:text-primary"
                    >
                      <InstagramIcon className="h-3.5 w-3.5" />
                      <span>{t.about.instagramLabel}</span>
                    </a>
                  </div>
                </div>
              </SpotlightCard>
            </ScrollReveal>

            {/* Timeline */}
            <ScrollReveal delay={160}>
              <SpotlightCard className="p-6 sm:p-8">
                <h3 className="font-display text-2xl font-bold text-base-content">
                  {t.about.timelineTitle}
                </h3>
                <ul className="timeline timeline-vertical timeline-compact mt-6">
                  {t.about.timeline.map((step, idx) => (
                    <li key={step.title}>
                      {idx > 0 && <hr className="bg-primary/40" />}
                      <div className="timeline-middle">
                        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-primary/20 ring-2 ring-primary">
                          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                        </span>
                      </div>
                      <div className="timeline-end mb-6 ml-3 rounded-xl classic-border bg-base-100/70 p-4">
                        <span className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-primary">
                          {step.period}
                        </span>
                        <h4 className="mt-1 font-semibold text-base-content">{step.title}</h4>
                        <p className="mt-1 text-sm text-base-content/75">{step.desc}</p>
                      </div>
                      {idx < t.about.timeline.length - 1 && <hr className="bg-primary/40" />}
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </ScrollReveal>
          </div>

          {/* Right Quick Facts & Strengths Grid */}
          <div className="space-y-8 lg:col-span-6">
            <ScrollReveal delay={100}>
              <SpotlightCard className="p-6 sm:p-7">
                <h3 className="font-display text-2xl font-bold text-base-content">
                  {t.about.factsTitle}
                </h3>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {t.about.quickFacts.map((fact) => (
                    <div
                      key={fact.label}
                      className="rounded-xl classic-border bg-base-100/75 p-3.5 transition-colors hover:border-primary/60"
                    >
                      <span className="block font-mono-code text-[10px] uppercase tracking-wider text-primary">
                        {fact.label}
                      </span>
                      <span className="mt-1 block text-sm font-semibold text-base-content">
                        {fact.value}
                      </span>
                    </div>
                  ))}
                </div>
              </SpotlightCard>
            </ScrollReveal>

            <div>
              <ScrollReveal delay={120}>
                <h3 className="mb-5 font-display text-2xl font-bold text-base-content">
                  {t.about.highlightsTitle}
                </h3>
              </ScrollReveal>
              <div className="grid gap-5 sm:grid-cols-2">
                {t.about.highlights.map((item, idx) => {
                  const Icon = highlightIcons[idx % highlightIcons.length];
                  return (
                    <ScrollReveal key={item.title} delay={140 + idx * 70}>
                      <SpotlightCard className="h-full p-6 transition-transform duration-300 hover:-translate-y-1">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl classic-border bg-primary/10 text-primary">
                          <Icon className="h-6 w-6" />
                        </div>
                        <h4 className="mt-5 font-display text-xl font-bold text-base-content">
                          {item.title}
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-base-content/75">
                          {item.desc}
                        </p>
                      </SpotlightCard>
                    </ScrollReveal>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
