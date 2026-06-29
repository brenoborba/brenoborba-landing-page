"use client";

import { motion } from "framer-motion";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-card border border-border">
        <span className="w-4 h-4" />
        <span className="font-mono text-xs font-semibold text-muted-foreground">
          Theme
        </span>
      </div>
    );
  }

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-card border border-border hover:border-primary/50 transition-colors cursor-pointer"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      <motion.span
        key={isDark ? "moon" : "sun"}
        initial={{ rotate: -90, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        transition={{ duration: 0.25 }}
        className="text-sm"
      >
        {isDark ? "☀️" : "🌙"}
      </motion.span>
      <span className="font-mono text-xs font-semibold text-muted-foreground">
        {isDark ? "Light" : "Dark"}
      </span>
    </button>
  );
}
