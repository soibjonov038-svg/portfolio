import { Globe, Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { Magnet } from './reactbits/Magnet';

const LANG_OPTIONS = [
  { code: 'uz', label: 'UZ', title: "O'zbek" },
  { code: 'ru', label: 'RU', title: 'Русский' },
  { code: 'en', label: 'EN', title: 'English' },
];

export function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const { isDark, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { label: t.nav.home, path: '/', sectionId: 'home' },
    { label: t.nav.about, path: '/about', sectionId: 'about' },
    { label: t.nav.skills, path: '/skills', sectionId: 'skills' },
    { label: t.nav.projects, path: '/projects', sectionId: 'projects' },
    { label: t.nav.contact, path: '/contact', sectionId: 'contact' },
  ];

  const handleNavClick = (item, e) => {
    setMobileOpen(false);
    // If on home page and clicking a section, smooth-scroll directly while keeping clean routing
    if (location.pathname === '/' && item.sectionId) {
      e.preventDefault();
      const target = document.getElementById(item.sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    if (item.path === '/' && location.pathname === '/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleContactJump = () => {
    setMobileOpen(false);
    if (location.pathname === '/') {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/contact');
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'classic-glass border-b border-primary/20 shadow-lg'
          : 'bg-base-100/80 backdrop-blur-md border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          to="/"
          onClick={(e) => handleNavClick(navItems[0], e)}
          className="group flex items-center gap-3 focus:outline-none"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl classic-border-strong bg-base-200 transition-transform duration-300 group-hover:scale-105">
            <span className="font-display text-xl font-bold tracking-wider text-primary">
              MA
            </span>
          </div>
          <div className="hidden sm:block leading-tight">
            <span className="block font-display text-lg font-bold tracking-wide text-base-content">
              Muhammad Ayub
            </span>
            <span className="block font-mono-code text-[10px] uppercase tracking-[0.2em] text-primary/85">
              META IT SCHOOL
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {navItems.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={(e) => handleNavClick(item, e)}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
                  active
                    ? 'bg-primary/15 text-primary font-semibold'
                    : 'text-base-content/80 hover:bg-base-200 hover:text-primary'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls: Language Switcher (UZ/RU/EN) + Theme + CTA */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Language Switcher Pill */}
          <div
            className="flex items-center rounded-full classic-border bg-base-200/90 p-1 shadow-inner"
            role="group"
            aria-label="Language switcher"
          >
            <Globe className="ml-1.5 mr-1 hidden h-3.5 w-3.5 text-primary sm:block" />
            {LANG_OPTIONS.map((opt) => {
              const isSelected = lang === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  title={opt.title}
                  onClick={() => setLang(opt.code)}
                  className={`rounded-full px-2.5 py-1 font-mono-code text-xs font-semibold transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-primary text-primary-content shadow-sm scale-[1.03]'
                      : 'text-base-content/75 hover:text-primary'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            title={isDark ? t.nav.themeLight : t.nav.themeDark}
            aria-label="Toggle classic theme"
            className="btn btn-circle btn-sm classic-border bg-base-200 text-primary hover:bg-primary hover:text-primary-content"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Desktop Hire Me CTA */}
          <div className="hidden md:block">
            <Magnet strength={0.2}>
              <button
                type="button"
                onClick={handleContactJump}
                className="btn btn-primary btn-sm rounded-full px-5 font-semibold shadow-md"
              >
                {t.nav.hireMe}
              </button>
            </Magnet>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="btn btn-ghost btn-sm btn-circle lg:hidden"
            aria-label={t.nav.menu}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      <div
        className={`overflow-hidden transition-all duration-300 lg:hidden ${
          mobileOpen ? 'max-h-96 border-t border-primary/15' : 'max-h-0'
        }`}
      >
        <nav className="flex flex-col gap-1 bg-base-200/95 px-4 py-4 backdrop-blur-lg">
          {navItems.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={(e) => handleNavClick(item, e)}
                className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-primary/15 text-primary font-semibold'
                    : 'text-base-content/85 hover:bg-base-300/60'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <button
            type="button"
            onClick={handleContactJump}
            className="btn btn-primary btn-sm mt-2 rounded-xl font-semibold"
          >
            {t.nav.hireMe}
          </button>
        </nav>
      </div>
    </header>
  );
}
