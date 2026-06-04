"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import MenuOverlay from "@/components/MenuOverlay";

type UIContextValue = {
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  toggleMenu: () => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
};

const UIContext = createContext<UIContextValue | null>(null);

export function useUI() {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error("useUI must be used within <UIProvider>");
  return ctx;
}

// CSS vars to override — keys must match the @theme names in globals.css
const DARK_VARS: Record<string, string> = {
  "--color-bg": "#1f1f1f",
  "--color-fg": "#efe7da",
  "--color-muted": "#908a7e",
  "--color-subtle": "#4a4742",
  "--color-line": "#333130",
  "--color-surface": "#2b2a28",
};

function applyDark(root: HTMLElement) {
  root.classList.add("dark");
  for (const [k, v] of Object.entries(DARK_VARS)) {
    root.style.setProperty(k, v);
  }
}

function applyLight(root: HTMLElement) {
  root.classList.remove("dark");
  for (const k of Object.keys(DARK_VARS)) {
    root.style.removeProperty(k);
  }
}

function withTransition(root: HTMLElement, apply: () => void) {
  root.classList.add("theme-transitioning");
  apply();
  setTimeout(() => root.classList.remove("theme-transitioning"), 450);
}

export function UIProvider({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // Restore persisted preference without a transition flash on load
  useEffect(() => {
    const stored = localStorage.getItem("dark-mode");
    if (stored === "true") {
      setDarkMode(true);
      applyDark(document.documentElement);
    }
  }, []);

  const toggleDarkMode = () => {
    setDarkMode((prev) => {
      const next = !prev;
      const root = document.documentElement;
      withTransition(root, () => (next ? applyDark(root) : applyLight(root)));
      localStorage.setItem("dark-mode", String(next));
      return next;
    });
  };

  return (
    <UIContext.Provider
      value={{
        menuOpen,
        setMenuOpen,
        toggleMenu: () => setMenuOpen((o) => !o),
        darkMode,
        toggleDarkMode,
      }}
    >
      {children}
      <MenuOverlay />
    </UIContext.Provider>
  );
}
