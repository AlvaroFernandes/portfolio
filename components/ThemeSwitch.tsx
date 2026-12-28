"use client";

import { useTheme } from "@/context/ThemeContext";
import React, { useSyncExternalStore } from "react";
import { BsMoon, BsSun } from "react-icons/bs";

const ThemeSwitch = () => {
  const { theme, toogleTheme } = useTheme();
  // The static HTML is built in light mode; pick the icon only once the real theme is known.
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  return (
    <button
      className="fixed bottom-5 right-5 dark:bg-gray-100/80 bg-gray-800/80 text-gray-200 dark:text-gray-950 w-[3rem] h-[3rem] backdrop-blur-[0.5rem] border-white/40 shadow-2xl rounded-full flex items-center justify-center hover:scale-[1.15] active:scale-105 transition-all"
      onClick={toogleTheme}
      aria-label="Toggle dark mode"
    >
      {mounted && (theme === "dark" ? <BsSun /> : <BsMoon />)}
    </button>
  );
};

export default ThemeSwitch;
