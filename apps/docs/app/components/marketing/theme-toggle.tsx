"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { Button } from "@glossy-ui/react";

const subscribeToMount = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    subscribeToMount,
    getClientSnapshot,
    getServerSnapshot,
  );
  const isDark = resolvedTheme === "dark";
  const actionLabel = mounted
    ? `Switch to ${isDark ? "light" : "dark"} theme`
    : "Toggle color theme";

  return (
    <Button
      aria-label={actionLabel}
      className="size-10 min-h-10 border-glossy-border bg-glossy-surface shadow-none hover:bg-glossy-surface-raised hover:brightness-100 active:brightness-100"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      size="md"
      style={{ color: "var(--glossy-foreground)", padding: 0 }}
      title={actionLabel}
      type="button"
      variant="default"
    >
      {mounted ? (
        isDark ? (
          <Sun aria-hidden="true" className="size-5" />
        ) : (
          <Moon aria-hidden="true" className="size-5" />
        )
      ) : (
        <span aria-hidden="true" className="size-5" />
      )}
    </Button>
  );
}
