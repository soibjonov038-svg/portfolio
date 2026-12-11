import { CheckCircle2, GraduationCap, MapPin, Send, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { InstagramIcon } from './SocialIcons';
import { Magnet } from './reactbits/Magnet';
import { ScrollReveal } from './reactbits/ScrollReveal';
import { SplitText } from './reactbits/SplitText';
import { SpotlightCard } from './reactbits/SpotlightCard';

export function Contact() {
  const { t } = useLanguage();
  const [form, setForm] = useState({
    name: '',
    contact: '',
    subject: '',
    message: '',
  });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const selectedSubject = form.subject || t.contact.subjectOptions[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.contact.trim() || !form.message.trim()) {
      setError(t.contact.errorRequired);
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const telegramShareUrl = `https://t.me/taqvoly?text=${encodeURIComponent(
    `${form.name ? `Ism: ${form.name}\n` : ''}${
      form.contact ? `Aloqa: ${form.contact}\n` : ''
    }Mavzu: ${selectedSubject}\n\n${form.message}`
  )}`;

  return (
    <section id="contact" className="relative border-t border-primary/10 bg-base-200/30 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal>
          <div className="max-w-3xl">
            <span className="font-mono-code text-xs font-semibold uppercase tracking-[0.25em] text-primary">
              {t.contact.eyebrow}
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight sm:text-5xl">
              <SplitText text={t.contact.title} delay={30} />
            </h2>
            <p className="mt-4 text-base text-base-content/75 sm:text-lg">
              {t.contact.subtitle}
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left Info Card */}
          <div className="lg:col-span-5">
            <ScrollReveal delay={80}>
              <SpotlightCard className="h-full p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full classic-border bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-400">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>{t.contact.availability}</span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-bold text-base-content">
                    {t.contact.infoTitle}
                  </h3>

                  <div className="mt-6 space-y-4">
                    <div className="flex items-start gap-3.5 rounded-xl classic-border bg-base-100/70 p-4">
                      <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                      <div>
                        <p className="font-mono-code text-[11px] uppercase tracking-wider text-primary">
                          {t.contact.locationLabel}
                        </p>
                        <p className="mt-0.5 font-medium text-base-content">
                          {t.contact.locationValue}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5 rounded-xl classic-border bg-base-100/70 p-4">
                      <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                      <div>
                        <p className="font-mono-code text-[11px] uppercase tracking-wider text-primary">
                          {t.contact.experienceLabel}
                        </p>
                        <p className="mt-0.5 font-medium text-base-content">
                          {t.contact.experienceValue}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Social Action Buttons */}
                <div className="mt-8 space-y-3 border-t border-primary/15 pt-6">
                  <Magnet strength={0.15} className="w-full">
                    <a
                      href="https://t.me/taqvoly"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary w-full rounded-xl justify-between font-semibold"
                    >
                      <span>{t.contact.telegramCta}</span>
                      <Send className="h-4 w-4" />
                    </a>
                  </Magnet>

                  <Magnet strength={0.15} className="w-full">
                    <a
                      href="https://www.instagram.com/soibjonv.m"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline w-full rounded-xl justify-between border-primary/40 font-semibold hover:border-primary hover:bg-primary/10 hover:text-primary"
                    >
                      <span>{t.contact.instagramCta}</span>
                      <InstagramIcon className="h-4 w-4" />
                    </a>
                  </Magnet>
                </div>
              </SpotlightCard>
            </ScrollReveal>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <ScrollReveal delay={140}>
              <SpotlightCard className="p-6 sm:p-8">
                <h3 className="font-display text-2xl font-bold text-base-content flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-primary" />
                  <span>{t.contact.formTitle}</span>
                </h3>

                {submitted ? (
                  <div className="mt-6 rounded-2xl classic-border-strong bg-emerald-500/10 p-6 space-y-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-400" />
                      <div>
                        <h4 className="font-display text-xl font-bold text-base-content">
                          {t.contact.successTitle}
                        </h4>
                        <p className="mt-1 text-sm text-base-content/80">
                          {t.contact.successDesc}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-3 pt-2">
                      <a
                        href={telegramShareUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary btn-sm rounded-full gap-2 px-5"
                      >
                        <Send className="h-3.5 w-3.5" />
                        <span>{t.contact.sendTelegramBtn}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setForm({ name: '', contact: '', subject: '', message: '' });
                        }}
                        className="btn btn-ghost btn-sm rounded-full"
                      >
                        {t.projects.resetFilters}
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    {error && (
                      <div className="alert alert-error rounded-xl text-sm py-2.5">
                        <span>{error}</span>
                      </div>
                    )}

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="form-control">
                        <label className="label">
                          <span className="label-text font-medium">{t.contact.nameLabel}</span>
                        </label>
                        <input
                          type="text"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder={t.contact.namePlaceholder}
                          className="input input-bordered w-full rounded-xl classic-border bg-base-100/85 focus:border-primary focus:outline-none"
                        />
                      </div>

                      <div className="form-control">
                        <label className="label">
                          <span className="label-text font-medium">{t.contact.emailLabel}</span>
                        </label>
                        <input
                          type="text"
                          value={form.contact}
                          onChange={(e) => setForm({ ...form, contact: e.target.value })}
                          placeholder={t.contact.emailPlaceholder}
                          className="input input-bordered w-full rounded-xl classic-border bg-base-100/85 focus:border-primary focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-medium">{t.contact.subjectLabel}</span>
                      </label>
                      <select
                        value={selectedSubject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        className="select select-bordered w-full rounded-xl classic-border bg-base-100/85 focus:border-primary focus:outline-none"
                      >
                        {t.contact.subjectOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-medium">{t.contact.messageLabel}</span>
                      </label>
                      <textarea
                        rows={4}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder={t.contact.messagePlaceholder}
                        className="textarea textarea-bordered w-full rounded-xl classic-border bg-base-100/85 focus:border-primary focus:outline-none"
                      />
                    </div>

                    <div className="pt-2">
                      <Magnet strength={0.18}>
                        <button
                          type="submit"
                          className="btn btn-primary rounded-full px-8 font-semibold shadow-md"
                        >
                          <span>{t.contact.submitBtn}</span>
                          <Send className="h-4 w-4" />
                        </button>
                      </Magnet>
                    </div>
                  </form>
                )}
              </SpotlightCard>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
