/**
 * Light/dark theme state shared through React context.
 *
 * ThemeProvider starts from the `theme` value in localStorage when it is 'light', 'dark', or
 * 'system', else 'light' (the server always renders 'light'). 'system' follows the OS color
 * scheme. The resolved light or dark class is set on <html>. CSS tokens live in src/tokens.css.
 *
 * Connects to:
 * - ThemeProvider: src/main.tsx (client) and src/entry-server.tsx (prerender); tests render it too.
 * - useTheme: src/components/site/SiteHeader.tsx (live toggle); legacy src/components/ui/ThemeToggle.tsx.
 */
import React, { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'light' | 'dark';
type Preference = 'light' | 'dark' | 'system';

/** Resolved appearance for a stored preference. System follows the OS when a window exists. */
function resolveTheme(preference: Preference): Theme {
  if (preference !== 'system') return preference;
  if (typeof window === 'undefined') return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

/** Value exposed by the context. `theme` is the resolved appearance. `preference` includes system. */
interface ThemeContextType {
  theme: Theme;
  preference: Preference;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

/** Reads the theme context. Throws when called outside a ThemeProvider. */
// The hook stays beside its provider; editing this file triggers a full reload instead of Fast Refresh.
// eslint-disable-next-line react-refresh/only-export-components
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

interface ThemeProviderProps {
  children: React.ReactNode;
}

/** Holds the theme and syncs it to the <html> class and localStorage. Storage errors are logged and ignored. */
export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [preference, setPreference] = useState<Preference>(() => {
    if (typeof window === 'undefined') return 'light';
    try {
      const saved = localStorage.getItem('theme');
      if (saved === 'light' || saved === 'dark' || saved === 'system') return saved;
    } catch (error) {
      console.warn('Theme context: Could not access localStorage', error);
    }
    return 'light';
  });
  const [theme, setTheme] = useState<Theme>(() => resolveTheme(preference));

  useEffect(() => {
    const next = resolveTheme(preference);
    setTheme(next);
    if (preference !== 'system' || typeof window === 'undefined') return undefined;
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => setTheme(resolveTheme('system'));
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, [preference]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const root = window.document.documentElement;
      root.classList.remove('light', 'dark');
      root.classList.add(theme);
      root.setAttribute('data-mode', theme);
      localStorage.setItem('theme', preference);
    } catch (error) {
      console.warn('Theme context: Could not update theme classes', error);
    }
  }, [theme, preference]);

  /** Cycles light, then dark, then the operating-system setting. */
  const toggleTheme = () => {
    setPreference((current) => (current === 'light' ? 'dark' : current === 'dark' ? 'system' : 'light'));
  };

  const value = {
    theme,
    preference,
    toggleTheme,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};
