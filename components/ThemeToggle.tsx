"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { FiMoon, FiSun } from "react-icons/fi";

export default function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return <span aria-hidden='true' className='ml-2 inline-block h-9 w-[76px]' />;
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label='Toggle color theme'
      className='theme-toggle ml-2 border border-[var(--line)] px-3 py-2 text-xs font-bold'
    >
      {isDark ? (
        <>
          <FiMoon aria-hidden="true" className="mr-1 inline-block h-4 w-4" /> Dark
        </>
      ) : (
        <>
          <FiSun aria-hidden="true" className="mr-1 inline-block h-4 w-4" /> Light
        </>
      )}
    </button>
  );
}
