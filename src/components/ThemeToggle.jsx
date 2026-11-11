"use client";

import { useState } from "react";

function getInitialTheme() {
  if (typeof window === "undefined") return "dark";
  return document.documentElement.dataset.theme || "dark";
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState(getInitialTheme);

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    document.documentElement.style.colorScheme = nextTheme;
    localStorage.setItem("daily-life-tools-theme", nextTheme);
    setTheme(nextTheme);
  }

  const nextTheme = theme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="theme-toggle"
      aria-label={`Switch to ${nextTheme} theme`}
      title={`Switch to ${nextTheme} theme`}
    >
      <span aria-hidden="true" className="theme-toggle__icon">
        {theme === "dark" ? "☀" : "☾"}
      </span>
      <span className="theme-toggle__label">{nextTheme}</span>
    </button>
  );
}
