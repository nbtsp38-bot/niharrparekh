import { ContactCard } from "@/components/contact/contact-card";
import { Nav } from "@/components/layout/nav";
import { Projects } from "@/components/projects/projects";
import { createMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "Projects",
  description: "Selected work and motion edits by Nihar Parekh.",
  path: "/projects",
});

export default function ProjectsPage(): ReactNode {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <Nav />
      <Projects />
      <ContactCard />
    </main>
  );
}
