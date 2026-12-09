"use client";

import * as React from "react";
import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const cycleTheme = () => {
    if (theme === "system") {
      setTheme(resolvedTheme === "dark" ? "light" : "dark");
    } else if (theme === "light") {
      setTheme("dark");
    } else {
      setTheme("system");
    }
  };

  const label = !mounted
    ? "Toggle color theme"
    : theme === "system"
      ? "Theme: System (click to switch)"
      : theme === "dark"
        ? "Theme: Dark (click to switch)"
        : "Theme: Light (click to switch)";

  return (
    <button
      type="button"
      onClick={cycleTheme}
      aria-label={label}
      title={label}
      className={cn(
        "border-border bg-surface text-text-secondary hover:bg-surface-muted hover:text-text inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition-colors",
        className
      )}
    >
      {!mounted ? (
        <Sun aria-hidden="true" className="h-4 w-4 opacity-50" />
      ) : theme === "system" ? (
        <Monitor aria-hidden="true" className="h-4 w-4" />
      ) : theme === "dark" ? (
        <Moon aria-hidden="true" className="h-4 w-4" />
      ) : (
        <Sun aria-hidden="true" className="h-4 w-4" />
      )}
    </button>
  );
}
