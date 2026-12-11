import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { skillsData } from '../data/skills';
import { SkillsCanvas } from './canvas/SkillsCanvas';
import { ScrollReveal } from './reactbits/ScrollReveal';
import { SplitText } from './reactbits/SplitText';
import { SpotlightCard } from './reactbits/SpotlightCard';

export function Skills() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('all');

  const tabs = [
    { key: 'all', label: t.skills.tabs.all },
    { key: 'frontend', label: t.skills.tabs.frontend },
    { key: 'javascript', label: t.skills.tabs.javascript },
    { key: 'tools', label: t.skills.tabs.tools },
  ];

  const filteredSkills =
    activeTab === 'all'
      ? skillsData
      : skillsData.filter((skill) => skill.category === activeTab);

  return (
    <section id="skills" className="relative border-y border-primary/10 bg-base-200/30 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <span className="font-mono-code text-xs font-semibold uppercase tracking-[0.25em] text-primary">
                {t.skills.eyebrow}
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold leading-tight sm:text-5xl">
                <SplitText text={t.skills.title} delay={30} />
              </h2>
              <p className="mt-4 text-base text-base-content/75 sm:text-lg">
                {t.skills.subtitle}
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Main Content Grid: Radar Canvas + Filterable Tech Cards */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left: Interactive Canvas Radar */}
          <div className="lg:col-span-5">
            <ScrollReveal delay={100}>
              <SpotlightCard className="sticky top-24 p-6 sm:p-8">
                <div className="text-center">
                  <h3 className="font-display text-2xl font-bold text-base-content">
                    {t.skills.radarTitle}
                  </h3>
                  <p className="mt-1.5 text-xs text-base-content/65 sm:text-sm">
                    {t.skills.radarSubtitle}
                  </p>
                </div>

                <div className="mt-6 flex justify-center">
                  <SkillsCanvas axes={t.skills.radarAxes} />
                </div>

                {/* Category Summary Counts */}
                <div className="mt-6 grid grid-cols-3 gap-2 border-t border-primary/15 pt-5 text-center">
                  <div className="rounded-xl bg-base-100/70 p-2.5">
                    <span className="block font-display text-xl font-bold text-primary">7</span>
                    <span className="text-[11px] text-base-content/70">Frontend</span>
                  </div>
                  <div className="rounded-xl bg-base-100/70 p-2.5">
                    <span className="block font-display text-xl font-bold text-primary">8</span>
                    <span className="text-[11px] text-base-content/70">JS & Libs</span>
                  </div>
                  <div className="rounded-xl bg-base-100/70 p-2.5">
                    <span className="block font-display text-xl font-bold text-primary">5</span>
                    <span className="text-[11px] text-base-content/70">Deploy & AI</span>
                  </div>
                </div>
              </SpotlightCard>
            </ScrollReveal>
          </div>

          {/* Right: Tabs + Skill Cards */}
          <div className="lg:col-span-7">
            {/* Category Filter Pills */}
            <ScrollReveal delay={80}>
              <div className="mb-6 flex flex-wrap gap-2">
                {tabs.map((tab) => {
                  const isActive = activeTab === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setActiveTab(tab.key)}
                      className={`btn btn-sm rounded-full px-4 font-medium transition-all ${
                        isActive
                          ? 'btn-primary shadow-md'
                          : 'classic-border bg-base-100/70 text-base-content/80 hover:border-primary hover:text-primary'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </ScrollReveal>

            {/* Skill Cards Grid */}
            <div className="grid gap-4 sm:grid-cols-2">
              {filteredSkills.map((skill, idx) => (
                <ScrollReveal key={skill.id} delay={Math.min(idx * 35, 280)}>
                  <SpotlightCard className="group h-full p-5 transition-transform duration-300 hover:-translate-y-1">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div
                          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-mono-code text-xs font-bold shadow-inner transition-transform duration-300 group-hover:scale-110"
                          style={{
                            backgroundColor: `${skill.color}20`,
                            color: skill.color,
                            border: `1px solid ${skill.color}55`,
                          }}
                        >
                          {skill.badge}
                        </div>
                        <div>
                          <h4 className="font-semibold text-base-content">{skill.name}</h4>
                          <span className="font-mono-code text-[10px] uppercase tracking-wider text-base-content/55">
                            {t.skills.categories[skill.category]}
                          </span>
                        </div>
                      </div>
                      <span className="font-mono-code text-xs font-bold text-primary">
                        {skill.level}%
                      </span>
                    </div>

                    <p className="mt-3 text-xs leading-relaxed text-base-content/75">
                      {t.skills.items[skill.id]}
                    </p>

                    {/* Animated Progress Bar */}
                    <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-base-300">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-primary/70 to-primary transition-all duration-700"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </SpotlightCard>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
