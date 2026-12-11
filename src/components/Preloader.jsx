import { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

export function Preloader({ onDone }) {
  const { t } = useLanguage();
  const [progress, setProgress] = useState(0);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 1050;
    let rafId;

    const tick = (now) => {
      const pct = Math.min(((now - start) / duration) * 100, 100);
      setProgress(Math.round(pct));
      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      } else {
        setClosing(true);
        setTimeout(() => onDone?.(), 420);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onDone]);

  const handleSkip = () => {
    setClosing(true);
    setTimeout(() => onDone?.(), 260);
  };

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-base-100 transition-all duration-500 ${
        closing ? 'pointer-events-none opacity-0 scale-105' : 'opacity-100 scale-100'
      }`}
    >
      <div className="relative flex flex-col items-center px-6 text-center">
        {/* Classic Monogram Crest */}
        <div className="relative mb-6 flex h-24 w-24 items-center justify-center rounded-full classic-border-strong bg-base-200 shadow-2xl">
          <div className="absolute inset-2 rounded-full border border-primary/30 animate-spin [animation-duration:10s]" />
          <span className="font-display text-4xl font-bold tracking-wider text-primary">
            MA
          </span>
        </div>

        <h2 className="font-display text-2xl font-semibold tracking-wide sm:text-3xl">
          Muhammad Ayub
        </h2>
        <p className="mt-1 text-xs uppercase tracking-[0.26em] text-base-content/65">
          {t.preloader.subtitle}
        </p>

        {/* Progress Bar */}
        <div className="mt-7 w-64 max-w-full">
          <div className="h-1 w-full overflow-hidden rounded-full bg-base-300">
            <div
              className="h-full rounded-full bg-primary transition-all duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-2.5 flex items-center justify-between font-mono-code text-[11px] text-base-content/60">
            <span>{t.preloader.loading}</span>
            <span className="text-primary">{progress}%</span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleSkip}
          className="btn btn-ghost btn-xs mt-6 text-base-content/60 hover:text-primary"
        >
          {t.preloader.skip}
        </button>
      </div>
    </div>
  );
}
