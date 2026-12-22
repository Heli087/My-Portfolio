import { createContext, useCallback, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext(null);

function getSystemScheme() {
  if (typeof window === 'undefined' || !window.matchMedia) return 'dark';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getStoredScheme() {
  try {
    const val = localStorage.getItem('color-scheme');
    return val === 'dark' || val === 'light' ? val : null;
  } catch {
    return null;
  }
}

function applyScheme(stored) {
  const meta = document.querySelector('meta[name="color-scheme"]');
  const effective = stored ?? getSystemScheme();
  if (meta) {
    meta.setAttribute('content', stored ?? 'light dark');
  }
  document.documentElement.setAttribute('data-theme', effective);
  return effective;
}

export function ThemeProvider({ children }) {
  const [storedScheme, setStoredScheme] = useState(() => getStoredScheme());
  const [resolvedTheme, setResolvedTheme] = useState(() => getStoredScheme() ?? getSystemScheme());

  useEffect(() => {
    setResolvedTheme(applyScheme(storedScheme));
  }, [storedScheme]);

  // Listen to OS preference changes when user hasn't pinned a theme
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => {
      if (!getStoredScheme()) {
        setResolvedTheme(applyScheme(null));
      }
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Cross-tab synchronization
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === 'color-scheme') {
        const next = e.newValue === 'dark' || e.newValue === 'light' ? e.newValue : null;
        setStoredScheme(next);
        setResolvedTheme(applyScheme(next));
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  // Follows modern-web-guidance two-state toggle semantics:
  // Target is opposite of currently rendered scheme; if it matches OS preference,
  // remove localStorage entry so user reverts cleanly to following system.
  const toggleTheme = useCallback(() => {
    const currentRendered = storedScheme ?? getSystemScheme();
    const target = currentRendered === 'dark' ? 'light' : 'dark';
    const system = getSystemScheme();

    try {
      if (target === system) {
        localStorage.removeItem('color-scheme');
        setStoredScheme(null);
      } else {
        localStorage.setItem('color-scheme', target);
        setStoredScheme(target);
      }
    } catch {
      setStoredScheme(target);
    }
    setResolvedTheme(target);
  }, [storedScheme]);

  return (
    <ThemeContext.Provider value={{ resolvedTheme, storedScheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
}
