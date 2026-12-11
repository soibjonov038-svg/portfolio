import { Send } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { InstagramIcon } from './SocialIcons';

export function Footer() {
  const { lang, setLang, t, supportedLangs } = useLanguage();

  const links = [
    { label: t.nav.home, to: '/' },
    { label: t.nav.about, to: '/about' },
    { label: t.nav.skills, to: '/skills' },
    { label: t.nav.projects, to: '/projects' },
    { label: t.nav.contact, to: '/contact' },
  ];

  return (
    <footer className="border-t border-primary/20 bg-base-100/75 backdrop-blur-md py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl classic-border-strong bg-base-200">
                <span className="font-display text-xl font-bold text-primary">MA</span>
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-base-content">
                  Muhammad Ayub
                </h3>
                <p className="font-mono-code text-[10px] uppercase tracking-[0.2em] text-primary">
                  META IT SCHOOL
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-base-content/70">
              {t.footer.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4">
            <h4 className="font-mono-code text-xs font-semibold uppercase tracking-widest text-primary">
              {t.footer.quickLinks}
            </h4>
            <ul className="mt-4 grid grid-cols-2 gap-2.5 text-sm">
              {links.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-base-content/75 transition-colors hover:text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Language Switcher */}
          <div className="md:col-span-3">
            <h4 className="font-mono-code text-xs font-semibold uppercase tracking-widest text-primary">
              {t.footer.socialLinks}
            </h4>
            <div className="mt-4 flex items-center gap-3">
              <a
                href="https://t.me/taqvoly"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-circle btn-sm classic-border bg-base-200 text-primary hover:bg-primary hover:text-primary-content"
                aria-label="Telegram @taqvoly"
              >
                <Send className="h-4 w-4" />
              </a>
              <a
                href="https://www.instagram.com/soibjonv.m"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-circle btn-sm classic-border bg-base-200 text-primary hover:bg-primary hover:text-primary-content"
                aria-label="Instagram @soibjonv.m"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
            </div>

            {/* Footer Quick Language Switcher */}
            <div className="mt-5 flex items-center gap-1.5">
              {supportedLangs.map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`btn btn-xs rounded-full font-mono-code uppercase ${
                    lang === code
                      ? 'btn-primary'
                      : 'btn-ghost classic-border text-base-content/70'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-primary/15 pt-6 text-xs text-base-content/60 sm:flex-row">
          <p>{t.footer.rights}</p>
          <p className="font-mono-code text-[11px]">{t.footer.madeWith}</p>
        </div>
      </div>
    </footer>
  );
}
