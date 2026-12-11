import { createContext, useContext, useEffect, useState } from 'react';

const THEME_STORAGE_KEY = 'ma_portfolio_theme';
const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'classic-dark' || saved === 'classic-light') {
        return saved;
      }
    } catch {
      // Ignore storage errors
    }
    return 'classic-dark';
  });

  const toggleTheme = () => {
    setThemeState((prev) => (prev === 'classic-dark' ? 'classic-light' : 'classic-dark'));
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, isDark: theme === 'classic-dark', toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
}
