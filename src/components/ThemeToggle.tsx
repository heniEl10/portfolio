"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

const subscribe = () => () => {};

export function ThemeToggle({ label }: { label: { toLight: string; toDark: string } }) {
  const { resolvedTheme, setTheme } = useTheme();
  // false during server render, true once hydrated: avoids a theme mismatch flash.
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);

  const dark = mounted && resolvedTheme === "dark";
  return (
    <button
      type="button"
      onClick={() => setTheme(dark ? "light" : "dark")}
      aria-label={dark ? label.toLight : label.toDark}
      className="ml-1 grid h-8 w-8 place-items-center rounded-md text-muted transition-colors hover:text-ink"
    >
      {mounted ? dark ? <Sun size={16} /> : <Moon size={16} /> : <span className="h-4 w-4" />}
    </button>
  );
}
