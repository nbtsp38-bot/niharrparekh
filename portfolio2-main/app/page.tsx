import { ContactCard } from "@/components/contact/contact-card";
import { Hero } from "@/components/hero/hero";
import { Projects } from "@/components/projects/projects";
import { createMetadata, siteConfig } from "@/lib/metadata";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: {
    absolute: siteConfig.name,
  },
  description: `Welcome to ${siteConfig.name}. ${siteConfig.description}`,
  path: "/",
});

export default function HomePage(): ReactNode {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <Hero />
      <Projects />

      {/* About Section Preview */}
      <section
        id="about"
        aria-labelledby="homeBioTitle"
        className="dc-wrap py-12 sm:py-20"
      >
        <div className="grid grid-cols-1 items-center gap-10 border-y border-border py-12 lg:grid-cols-[44%_1fr] lg:gap-16 lg:py-16">
          <div className="relative mx-auto w-full max-w-md overflow-hidden rounded border border-border outline-1 outline-border outline-offset-8 sm:outline-offset-12 lg:max-w-none">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/nihar.jpg"
              alt="Nihar Parekh"
              loading="lazy"
              className="aspect-[4/3] h-auto w-full object-cover"
            />
          </div>

          <div className="dc-bio-ghost py-4">
            <div className="dc-role dc-mono">
              <span>02 · About me</span>
            </div>

            <h2
              id="homeBioTitle"
              className="mt-4 font-display text-3xl uppercase leading-none tracking-[-0.02em] text-foreground sm:text-5xl"
            >
              Hey, I&rsquo;m Nihar<span className="text-accent">.</span>
            </h2>

            <p className="mt-5 max-w-[40ch] text-sm leading-relaxed text-foreground sm:text-base">
              I turn ideas into visuals that move. Cinematic edits, motion graphics, and short-form content built to capture attention.
            </p>
            <p className="mt-3 max-w-[40ch] text-sm leading-relaxed text-muted-foreground">
              4+ years of post-production craft — kinetic typography, VFX compositing, sound design, and viewer-first storytelling.
            </p>

            <div className="mt-8 flex items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/nihar.jpg"
                alt=""
                aria-hidden="true"
                className="h-12 w-12 rounded-full object-cover"
              />
              <div>
                <p className="text-sm font-medium text-foreground sm:text-base">
                  Nihar Parekh
                </p>
                <Link
                  href="/about"
                  className="dc-mono text-[11px] text-muted-foreground transition-colors hover:text-accent"
                >
                  Read full bio &amp; experience →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactCard />
    </main>
  );
}
