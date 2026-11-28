"use client";

import { useEffect } from "react";

export function ThemeToggle() {
  useEffect(() => {
    const root = document.documentElement;
    const onStorage = (event: StorageEvent) => {
      if (event.key === "theme") {
        root.dataset.theme = event.newValue === "light" ? "light" : "dark";
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const toggle = () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle dark and light theme"
      title="Toggle dark and light theme"
      className="flex size-9 items-center justify-center rounded-md border border-line bg-surface/70 font-mono text-lg text-fg transition-colors hover:border-accent hover:text-accent-strong"
    >
      <span aria-hidden="true" className="theme-moon">☾</span>
      <span aria-hidden="true" className="theme-sun">☀</span>
    </button>
  );
}
