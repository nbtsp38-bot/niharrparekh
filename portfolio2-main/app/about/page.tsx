import { ContactCard } from "@/components/contact/contact-card";
import { Education } from "@/components/about/education";
import { Experience } from "@/components/about/experience";
import { Skills } from "@/components/about/skills";
import { Stack } from "@/components/about/stack";
import { Nav } from "@/components/layout/nav";
import { createMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "About",
  description: "About Nihar Parekh — video editor and motion designer.",
  path: "/about",
});

export default function AboutPage(): ReactNode {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <Nav />

      <section
        id="about"
        aria-labelledby="bioTitle"
        className="dc-wrap py-14 sm:py-20"
      >
        <div className="grid grid-cols-1 items-center gap-10 border-y border-border py-12 lg:grid-cols-[44%_1fr] lg:gap-16 lg:py-16">
          {/* Portrait in offset hairline frame */}
          <div className="relative mx-auto w-full max-w-md overflow-hidden rounded border border-border outline-1 outline-border outline-offset-8 sm:outline-offset-12 lg:max-w-none">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/nihar.jpg"
              alt="Nihar Parekh"
              className="aspect-[4/5] h-auto w-full object-cover"
            />
          </div>

          {/* Bio with giant outline ghost ABOUT behind copy */}
          <div className="dc-bio-ghost py-4">
            <div className="dc-role dc-mono">
              <span>02 · About me</span>
            </div>

            <h1
              id="bioTitle"
              className="mt-4 font-display text-3xl uppercase leading-none tracking-[-0.02em] text-foreground sm:text-5xl"
            >
              Hey, I&rsquo;m Nihar<span className="text-accent">.</span>
            </h1>

            <p className="mt-5 max-w-[42ch] text-sm leading-relaxed text-foreground sm:text-base">
              I&rsquo;m a self-taught video editor and motion designer with 4+ years of experience turning complex ideas into polished visual stories.
            </p>
            <p className="mt-3 max-w-[42ch] text-sm leading-relaxed text-muted-foreground sm:text-base">
              Editing started as a pure passion for me, and I enjoy every layer of the post-production pipeline — from cinematic pacing and high-retention short-form content to kinetic typography, VFX compositing, and visual storytelling.
            </p>
            <p className="mt-3 max-w-[42ch] text-sm leading-relaxed text-muted-foreground sm:text-base">
              My core philosophy is simple: experience the edit from the viewer&rsquo;s side. I design each frame around what makes the viewer stop, stay engaged, and feel the next cut.
            </p>
          </div>
        </div>
      </section>

      <section className="dc-wrap pb-16 sm:pb-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12">
          <Experience />
          <Education />
          <Skills />
          <Stack />
        </div>
      </section>

      <ContactCard />
    </main>
  );
}
