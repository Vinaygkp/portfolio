import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from "react";

export type ThemeMode = "night" | "day";

const STORAGE_KEY = "portfolio-theme";

interface ThemeContextValue {
  theme: ThemeMode;
  isDay: boolean;
  toggleTheme: () => void;
  setTheme: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "night",
  isDay: false,
  toggleTheme: () => {},
  setTheme: () => {},
});

function getInitialTheme(): ThemeMode {
  if (typeof window === "undefined") return "night";
  try {
    const attr = document.documentElement.getAttribute("data-theme");
    if (attr === "day" || attr === "night") return attr;
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "day" || saved === "night") return saved;
  } catch {}
  return "night";
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.style.colorScheme = theme === "day" ? "light" : "dark";
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {}
  }, [theme]);

  const setTheme = useCallback((mode: ThemeMode) => {
    setThemeState(mode);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => (prev === "night" ? "day" : "night"));
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, isDay: theme === "day", toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
