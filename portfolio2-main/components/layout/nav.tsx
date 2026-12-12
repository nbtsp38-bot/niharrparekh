"use client";

import { ArrowUpRight, Check, Menu, Moon, Sun, Volume2, VolumeX, X } from "lucide-react";
import { useTheme } from "next-themes";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useSyncExternalStore, type ReactNode } from "react";

const EMAIL = "niharparekh14@gmail.com";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
] as const;

function useIsMounted(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}

export function Nav({
  soundOn,
  onToggleSound,
}: {
  soundOn?: boolean;
  onToggleSound?: () => void;
}): ReactNode {
  const pathname = usePathname();
  const mounted = useIsMounted();
  const { setTheme, resolvedTheme } = useTheme();
  const isDark = mounted && resolvedTheme === "dark";
  const [copied, setCopied] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleContact = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <header className="dc-wrap dc-top-line">
      <Link href="/" className="focus-ring dc-identity" aria-label="Nihar Parekh, home">
        <svg className="dc-logo" viewBox="0 0 68 40" fill="currentColor" aria-hidden="true">
          <path
            fillRule="evenodd"
            d="M0,39 9,1H18L28.3,23.8 33.7,1H42.2L33.3,39H24.7L14,16.2 8.6,39Z M36.7 39 45.7 1 55.7 1C64.8 1 69.1 6.8 67.4 14.5 65.7 22.1 59.4 26.3 51.6 26.3H48.5L45.5 39ZM50.2 18.8H52.5C55.7 18.8 58.2 17.5 59 13.8 59.8 10.8 57.8 8.5 54.8 8.5H52.6Z"
          />
        </svg>
        <span>Nihar Parekh</span>
      </Link>

      {/* Centered floating glass capsule (desktop/tablet) */}
      <nav aria-label="Main" className="dc-nav hidden md:flex">
        {NAV_ITEMS.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className="focus-ring"
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Right tools: Sound toggle (when on hero), theme switch, Contact pill, mobile menu */}
      <div className="flex items-center gap-3 sm:gap-5">
        {onToggleSound ? (
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundOn ? "Mute showreel preview" : "Play reel preview with sound"}
            aria-pressed={soundOn}
            className="focus-ring inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            {soundOn ? (
              <Volume2 className="h-4 w-4 text-accent" aria-hidden="true" />
            ) : (
              <VolumeX className="h-4 w-4" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">Sound {soundOn ? "on" : "off"}</span>
          </button>
        ) : null}

        <button
          type="button"
          onClick={() => setTheme(isDark ? "light" : "dark")}
          aria-label={
            mounted
              ? isDark
                ? "Switch to light theme"
                : "Switch to dark theme"
              : "Toggle theme"
          }
          aria-pressed={mounted ? isDark : undefined}
          className="focus-ring inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:text-foreground"
        >
          {mounted && isDark ? (
            <Sun className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Moon className="h-4 w-4" aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          onClick={handleContact}
          aria-label={copied ? `Copied ${EMAIL}` : `Copy ${EMAIL}`}
          className="focus-ring dc-talk cursor-pointer text-xs sm:text-sm"
        >
          <span>{copied ? "Copied" : "Contact"}</span>
          {copied ? (
            <Check className="h-4 w-4" aria-hidden="true" />
          ) : (
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="focus-ring inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border text-foreground md:hidden"
        >
          {menuOpen ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Menu className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen ? (
        <nav
          aria-label="Mobile navigation"
          className="absolute inset-x-0 top-[calc(100%+12px)] z-30 flex flex-col rounded-xl border border-border-strong bg-background/95 p-4 shadow-2xl backdrop-blur-md md:hidden"
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-between border-b border-border py-3.5 text-lg font-medium tracking-tight last:border-b-0"
            >
              <span>{item.label}</span>
              <span className="text-accent">↘</span>
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
