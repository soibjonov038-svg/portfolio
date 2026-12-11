import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Eye,
  Globe,
  Layers,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { Autoplay, EffectCoverflow, Keyboard, Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { useLanguage } from '../context/LanguageContext';
import { projectsData } from '../data/projects';
import { ScrollReveal } from './reactbits/ScrollReveal';
import { SplitText } from './reactbits/SplitText';
import { SpotlightCard } from './reactbits/SpotlightCard';
import { TiltedCard } from './reactbits/TiltedCard';

const CATEGORY_KEYS = ['all', 'ecommerce', 'tickets', 'gaming', 'landing', 'creative'];

export function Projects() {
  const { lang, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProject, setActiveProject] = useState(null);
  const [modalTab, setModalTab] = useState('overview');

  const featuredProjects = useMemo(
    () => projectsData.filter((p) => p.featured),
    []
  );

  const categoryCounts = useMemo(() => {
    const counts = { all: projectsData.length };
    CATEGORY_KEYS.slice(1).forEach((cat) => {
      counts[cat] = projectsData.filter((p) => p.category === cat).length;
    });
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projectsData.filter((p) => {
      const matchesCat = selectedCategory === 'all' || p.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      const title = (p.title[lang] || p.title.uz).toLowerCase();
      const desc = (p.desc[lang] || p.desc.uz).toLowerCase();
      const tech = p.tech.join(' ').toLowerCase();
      const domain = p.domain.toLowerCase();
      return (
        title.includes(q) ||
        desc.includes(q) ||
        tech.includes(q) ||
        domain.includes(q)
      );
    });
  }, [selectedCategory, searchQuery, lang]);

  const openModal = (project, defaultTab = 'overview') => {
    setActiveProject(project);
    setModalTab(defaultTab);
  };

  return (
    <section id="projects" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal>
          <div className="max-w-3xl">
            <span className="font-mono-code text-xs font-semibold uppercase tracking-[0.25em] text-primary">
              {t.projects.eyebrow}
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight sm:text-5xl">
              <SplitText text={t.projects.title} delay={30} />
            </h2>
            <p className="mt-4 text-base text-base-content/75 sm:text-lg">
              {t.projects.subtitle}
            </p>
          </div>
        </ScrollReveal>

        {/* Featured Swiper JS Carousel */}
        <ScrollReveal delay={100}>
          <div className="mt-12 rounded-3xl classic-border bg-base-200/60 p-5 sm:p-8 shadow-xl">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono-code text-[11px] uppercase tracking-widest text-primary">
                  <Sparkles className="h-3.5 w-3.5" />
                  {t.projects.featuredBadge}
                </span>
                <h3 className="mt-1 font-display text-2xl font-bold text-base-content sm:text-3xl">
                  {t.projects.featuredTitle}
                </h3>
              </div>

              {/* Custom Swiper Controls */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  className="swiper-prev-btn btn btn-circle btn-sm classic-border bg-base-100 text-primary hover:bg-primary hover:text-primary-content"
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  className="swiper-next-btn btn btn-circle btn-sm classic-border bg-base-100 text-primary hover:bg-primary hover:text-primary-content"
                  aria-label="Next slide"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <Swiper
              modules={[EffectCoverflow, Navigation, Pagination, Autoplay, Keyboard]}
              effect="coverflow"
              grabCursor
              centeredSlides
              loop
              autoplay={{ delay: 3800, disableOnInteraction: true }}
              keyboard={{ enabled: true }}
              coverflowEffect={{
                rotate: 12,
                stretch: 0,
                depth: 120,
                modifier: 1.4,
                slideShadows: false,
              }}
              navigation={{
                prevEl: '.swiper-prev-btn',
                nextEl: '.swiper-next-btn',
              }}
              pagination={{ clickable: true }}
              breakpoints={{
                0: { slidesPerView: 1, spaceBetween: 16 },
                640: { slidesPerView: 1.5, spaceBetween: 20 },
                1024: { slidesPerView: 2.3, spaceBetween: 28 },
              }}
              className="portfolio-swiper pb-12!"
            >
              {featuredProjects.map((project) => (
                <SwiperSlide key={project.id}>
                  <div className="group overflow-hidden rounded-2xl classic-border-strong bg-base-100 shadow-xl">
                    {/* Project Cover Image Header */}
                    <div
                      className={`relative h-48 overflow-hidden bg-gradient-to-br ${project.gradient} p-5 flex flex-col justify-between`}
                    >
                      <img
                        src={project.image}
                        alt={project.title[lang] || project.title.uz}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/30" />

                      <div className="relative z-10 flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-full bg-red-400/90" />
                          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
                          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
                        </div>
                        <span
                          className="rounded-full px-2.5 py-0.5 font-mono-code text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-md"
                          style={{
                            backgroundColor: `${project.accent}44`,
                            border: `1px solid ${project.accent}99`,
                          }}
                        >
                          {t.projects.filters[project.category]}
                        </span>
                      </div>

                      <div className="relative z-10">
                        <p className="font-mono-code text-xs text-white/85 flex items-center gap-1.5">
                          <Globe className="h-3.5 w-3.5" style={{ color: project.accent }} />
                          {project.domain}
                        </p>
                        <h4 className="mt-1 font-display text-2xl font-bold text-white line-clamp-1 drop-shadow">
                          {project.title[lang] || project.title.uz}
                        </h4>
                      </div>
                    </div>

                    {/* Slide Body */}
                    <div className="p-5">
                      <p className="text-sm text-base-content/75 line-clamp-2 min-h-[40px]">
                        {project.desc[lang] || project.desc.uz}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.tech.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="badge badge-sm classic-border bg-base-200 font-mono-code text-[11px]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-5 flex items-center gap-2.5 border-t border-primary/15 pt-4">
                        <button
                          type="button"
                          onClick={() => openModal(project, 'preview')}
                          className="btn btn-sm flex-1 rounded-xl classic-border bg-base-200 hover:border-primary hover:text-primary"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span>{t.projects.previewModal}</span>
                        </button>
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-primary btn-sm flex-1 rounded-xl"
                        >
                          <span>{t.projects.visitSite}</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </ScrollReveal>

        {/* Filter Bar & Search */}
        <ScrollReveal delay={140}>
          <div className="mt-14 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {CATEGORY_KEYS.map((key) => {
                const isSelected = selectedCategory === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSelectedCategory(key)}
                    className={`btn btn-sm rounded-full px-4 font-medium transition-all ${
                      isSelected
                        ? 'btn-primary shadow-md'
                        : 'classic-border bg-base-200/75 text-base-content/80 hover:border-primary hover:text-primary'
                    }`}
                  >
                    <span>{t.projects.filters[key]}</span>
                    <span className="ml-1 font-mono-code text-[11px] opacity-75">
                      ({categoryCounts[key]})
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Search Input */}
            <label className="input input-bordered flex items-center gap-2 rounded-full classic-border bg-base-200/80 lg:w-96 focus-within:border-primary">
              <Search className="h-4 w-4 text-primary/80" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.projects.searchPlaceholder}
                className="grow bg-transparent text-sm focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="btn btn-ghost btn-xs btn-circle"
                  aria-label="Clear search"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </label>
          </div>

          <div className="mt-4 flex items-center gap-2 font-mono-code text-xs text-base-content/65">
            <Layers className="h-3.5 w-3.5 text-primary" />
            <span>
              {t.projects.showingCount} <strong className="text-primary">{filteredProjects.length}</strong>{' '}
              {t.projects.ofCount}
            </span>
          </div>
        </ScrollReveal>

        {/* All 15 Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="mt-10 rounded-2xl classic-border bg-base-200/60 p-12 text-center">
            <p className="text-base text-base-content/75">{t.projects.noResults}</p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="btn btn-primary btn-sm mt-4 rounded-full px-6"
            >
              {t.projects.resetFilters}
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, idx) => (
              <ScrollReveal key={project.id} delay={Math.min(idx * 40, 260)}>
                <TiltedCard maxTilt={5} className="h-full">
                  <SpotlightCard className="group flex h-full flex-col overflow-hidden">
                    {/* Project Cover Visual Top */}
                    <div
                      className={`relative h-48 bg-gradient-to-br ${project.gradient} p-4 flex flex-col justify-between overflow-hidden`}
                    >
                      <img
                        src={project.image}
                        alt={project.title[lang] || project.title.uz}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/35" />

                      <div className="relative z-10 flex items-center justify-between">
                        <span className="rounded-full bg-black/45 px-2.5 py-0.5 font-mono-code text-[11px] font-semibold text-white/90 backdrop-blur-sm">
                          #{String(project.id).padStart(2, '0')}
                        </span>
                        <span
                          className="rounded-full px-2.5 py-0.5 font-mono-code text-[10px] font-semibold text-white backdrop-blur-md"
                          style={{
                            backgroundColor: `${project.accent}44`,
                            border: `1px solid ${project.accent}95`,
                          }}
                        >
                          {t.projects.filters[project.category]}
                        </span>
                      </div>

                      <div className="relative z-10">
                        <div className="inline-flex items-center gap-1.5 rounded-full bg-black/55 px-3 py-1 backdrop-blur-md border border-white/10">
                          <span
                            className="h-2 w-2 rounded-full animate-pulse"
                            style={{ backgroundColor: project.accent }}
                          />
                          <span className="font-mono-code text-[11px] text-white/95">
                            {project.domain}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Card Details */}
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <h3 className="font-display text-xl font-bold text-base-content transition-colors group-hover:text-primary">
                          {project.title[lang] || project.title.uz}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-base-content/75">
                          {project.desc[lang] || project.desc.uz}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {project.tech.map((tech) => (
                            <span
                              key={tech}
                              className="badge badge-sm classic-border bg-base-100/80 font-mono-code text-[11px] text-base-content/80"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-5 flex items-center gap-2.5 border-t border-primary/15 pt-4">
                        <button
                          type="button"
                          onClick={() => openModal(project, 'overview')}
                          className="btn btn-sm flex-1 rounded-xl classic-border bg-base-100/90 hover:border-primary hover:text-primary"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span>{t.projects.previewModal}</span>
                        </button>
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-primary btn-sm flex-1 rounded-xl"
                        >
                          <span>{t.projects.visitSite}</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  </SpotlightCard>
                </TiltedCard>
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>

      {/* DaisyUI Project Quick-View & Live Iframe Modal */}
      {activeProject && (
        <div className="modal modal-open z-50 bg-black/70 backdrop-blur-sm">
          <div className="modal-box max-w-4xl classic-border-strong bg-base-100 p-0 overflow-hidden shadow-2xl">
            {/* Modal Header */}
            <div
              className={`bg-gradient-to-r ${activeProject.gradient} px-6 py-5 text-white flex items-start justify-between gap-4`}
            >
              <div>
                <span className="font-mono-code text-xs uppercase tracking-widest text-white/75">
                  {activeProject.domain}
                </span>
                <h3 className="mt-1 font-display text-2xl font-bold sm:text-3xl">
                  {activeProject.title[lang] || activeProject.title.uz}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="btn btn-circle btn-sm bg-black/30 border-white/20 text-white hover:bg-black/60"
                aria-label={t.projects.modal.close}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Tabs */}
            <div className="border-b border-primary/15 bg-base-200/60 px-6 pt-3 flex items-center justify-between flex-wrap gap-2">
              <div className="tabs tabs-bordered">
                <button
                  type="button"
                  onClick={() => setModalTab('overview')}
                  className={`tab font-medium ${
                    modalTab === 'overview' ? 'tab-active text-primary font-semibold' : ''
                  }`}
                >
                  {t.projects.modal.infoTab}
                </button>
                <button
                  type="button"
                  onClick={() => setModalTab('preview')}
                  className={`tab font-medium ${
                    modalTab === 'preview' ? 'tab-active text-primary font-semibold' : ''
                  }`}
                >
                  {t.projects.modal.livePreview}
                </button>
              </div>
              <a
                href={activeProject.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-xs rounded-full mb-2 gap-1.5"
              >
                <span>{t.projects.modal.openNewTab}</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>

            {/* Modal Body */}
            <div className="p-6">
              {modalTab === 'overview' ? (
                <div className="space-y-5">
                  <div className="overflow-hidden rounded-xl classic-border">
                    <img
                      src={activeProject.image}
                      alt={activeProject.title[lang] || activeProject.title.uz}
                      className="h-52 w-full object-cover sm:h-64"
                    />
                  </div>
                  <p className="text-base leading-relaxed text-base-content/85">
                    {activeProject.desc[lang] || activeProject.desc.uz}
                  </p>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-xl classic-border bg-base-200/60 p-4">
                      <span className="font-mono-code text-[11px] uppercase tracking-wider text-primary">
                        {t.projects.modal.category}
                      </span>
                      <p className="mt-1 font-semibold">
                        {t.projects.filters[activeProject.category]}
                      </p>
                    </div>
                    <div className="rounded-xl classic-border bg-base-200/60 p-4">
                      <span className="font-mono-code text-[11px] uppercase tracking-wider text-primary">
                        {t.projects.modal.liveUrl}
                      </span>
                      <p className="mt-1 font-mono-code text-sm truncate">
                        <a
                          href={activeProject.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link link-primary"
                        >
                          {activeProject.url}
                        </a>
                      </p>
                    </div>
                  </div>

                  <div>
                    <span className="font-mono-code text-[11px] uppercase tracking-wider text-primary">
                      {t.projects.modal.techUsed}
                    </span>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {activeProject.tech.map((tech) => (
                        <span
                          key={tech}
                          className="badge classic-border bg-base-200 px-3.5 py-3 font-mono-code text-xs"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="text-xs text-base-content/70">{t.projects.modal.iframeNote}</p>
                  <div className="overflow-hidden rounded-xl classic-border bg-white">
                    <iframe
                      title={activeProject.domain}
                      src={activeProject.url}
                      className="h-[400px] w-full border-0"
                      loading="lazy"
                    />
                  </div>
                </div>
              )}

              <div className="mt-6 flex justify-end gap-3 border-t border-primary/15 pt-4">
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="btn btn-ghost btn-sm rounded-full px-5"
                >
                  {t.projects.modal.close}
                </button>
                <a
                  href={activeProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm rounded-full px-6"
                >
                  <span>{t.projects.modal.openNewTab}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
          <div className="modal-backdrop" onClick={() => setActiveProject(null)} />
        </div>
      )}
    </section>
  );
}
