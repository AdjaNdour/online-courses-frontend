import { createContext, useContext, useEffect, useState } from "react";
import type { PropsWithChildren } from "react";

type Theme = "dark" | "light";

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function getInitialTheme(): Theme {
  const savedTheme = window.localStorage.getItem("online-courses-theme");
  const theme = savedTheme === "light" ? "light" : "dark";
  document.documentElement.dataset.theme = theme;
  return theme;
}

function ThemeToggle() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("ThemeToggle must be rendered inside ThemeProvider.");
  }

  const { theme, toggleTheme } = context;
  const targetTheme = theme === "dark" ? "light" : "dark";
  const label =
    targetTheme === "light" ? "Activer le mode clair" : "Activer le mode sombre";

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={toggleTheme}
      className="theme-toggle fixed bottom-20 right-4 z-[60] inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 bg-[#171518]/95 px-3.5 text-[10px] font-bold text-white shadow-xl backdrop-blur-xl transition hover:-translate-y-0.5 hover:border-[#D98DA3]/50 sm:bottom-5 sm:right-5 sm:min-h-12 sm:px-4 sm:text-xs"
    >
      {theme === "dark" ? (
        <svg
          className="size-4"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="12"
            cy="12"
            r="3.8"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <path
            d="M12 2.5v2m0 15v2m9.5-9.5h-2m-15 0h-2m16.2-6.7-1.4 1.4M6.7 17.3l-1.4 1.4m13.4 0-1.4-1.4M6.7 6.7 5.3 5.3"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      ) : (
        <svg
          className="size-4"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M20.3 15.5A8.5 8.5 0 0 1 8.5 3.7 8.5 8.5 0 1 0 20.3 15.5Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
      <span>{targetTheme === "light" ? "Mode clair" : "Mode sombre"}</span>
    </button>
  );
}

export function ThemeProvider({ children }: PropsWithChildren) {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("online-courses-theme", theme);
  }, [theme]);

  const contextValue: ThemeContextValue = {
    theme,
    toggleTheme: () =>
      setTheme((currentTheme) =>
        currentTheme === "dark" ? "light" : "dark",
      ),
  };

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
      <ThemeToggle />
    </ThemeContext.Provider>
  );
}
