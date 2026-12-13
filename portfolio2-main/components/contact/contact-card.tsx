"use client";

import { ArrowUp, ArrowUpRight, Check, Instagram, Mail, Phone } from "lucide-react";
import Link from "next/link";
import { useState, type ReactNode } from "react";

const EMAIL = "niharparekh14@gmail.com";
const INSTAGRAM = "https://www.instagram.com/nihharise";

export function ContactCard(): ReactNode {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const handleBackToTop = (): void => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="contact" className="dc-wrap scroll-mt-8 pb-10 pt-8 sm:pb-14">
      {/* Rounded Contact Panel */}
      <div className="rounded-2xl border border-border bg-surface-primary/80 p-6 backdrop-blur-md sm:p-9 lg:p-11">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="dc-mono text-[11px] text-muted-foreground">
            Contact info
          </span>
          <span className="dc-mono inline-flex items-center gap-2 text-[11px] text-muted-foreground">
            <i className="h-1.5 w-1.5 rounded-full bg-[#C1FC34]" aria-hidden="true" />
            <span>Available for 2026 projects</span>
          </span>
        </div>

        <h2 className="mt-4 font-display text-4xl uppercase leading-[0.95] tracking-[-0.02em] text-foreground sm:text-5xl lg:text-6xl">
          Let&rsquo;s create<span className="text-accent">.</span>
        </h2>

        <p className="mt-3 max-w-[42ch] text-sm leading-relaxed text-muted-foreground sm:text-base">
          Have a project, idea, or visual story in mind? Let&rsquo;s turn it into something worth watching.
        </p>

        <div className="mt-6">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="focus-ring inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-border-strong px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-[#C1FC34] hover:bg-[#C1FC34] hover:text-[#090a0a]"
          >
            <span>{copied ? "Copied email to clipboard" : "Let’s work together"}</span>
            {copied ? (
              <Check className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Direct Real Contact Rows */}
        <div className="mt-10 divide-y divide-border border-y border-border">
          <a
            href={`mailto:${EMAIL}`}
            className="focus-ring group flex items-center justify-between gap-4 py-4 transition-colors hover:text-accent"
          >
            <span className="dc-mono inline-flex items-center gap-2.5 text-xs text-muted-foreground">
              <Mail className="h-4 w-4" aria-hidden="true" />
              Email
            </span>
            <span className="inline-flex items-center gap-2 text-sm font-medium sm:text-base">
              {EMAIL}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </span>
          </a>

          <a
            href={INSTAGRAM}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring group flex items-center justify-between gap-4 py-4 transition-colors hover:text-accent"
          >
            <span className="dc-mono inline-flex items-center gap-2.5 text-xs text-muted-foreground">
              <Instagram className="h-4 w-4" aria-hidden="true" />
              Instagram
            </span>
            <span className="inline-flex items-center gap-2 text-sm font-medium sm:text-base">
              @nihharise
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </span>
          </a>

          <a
            href="tel:+919428810041"
            className="focus-ring group flex items-center justify-between gap-4 py-4 transition-colors hover:text-accent"
          >
            <span className="dc-mono inline-flex items-center gap-2.5 text-xs text-muted-foreground">
              <Phone className="h-4 w-4" aria-hidden="true" />
              Contact
            </span>
            <span className="inline-flex items-center gap-2 text-sm font-medium sm:text-base">
              +91 94288 10041
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>

      {/* Bottom Colophon */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:text-sm">
        <span>Nihar Parekh — Video editor · Motion designer · Thanks for watching.</span>

        <div className="flex items-center gap-6">
          <Link href="/" className="focus-ring hover:text-foreground">
            Home
          </Link>
          <Link href="/projects" className="focus-ring hover:text-foreground">
            Projects
          </Link>
          <Link href="/about" className="focus-ring hover:text-foreground">
            About
          </Link>
          <button
            type="button"
            onClick={handleBackToTop}
            className="focus-ring inline-flex cursor-pointer items-center gap-1.5 hover:text-accent"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
