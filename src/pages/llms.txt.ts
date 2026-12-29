import type { APIRoute } from "astro";
import { getNotes, getProjects } from "../lib/content";
import { tools } from "../lib/tools";

/** The site in plain Markdown for AI tools (llmstxt.org): what's here, and a text version of each project and note. */
export const GET: APIRoute = async ({ site }) => {
  const link = (title: string, path: string, about: string) => `- [${title}](${new URL(path, site)}): ${about}`;
  const [projects, notes] = await Promise.all([getProjects(), getNotes()]);
  const sections = [
    "# Daison Thomas",
    "> Software developer. Likes writing code, solving problems, and designing systems that are fast, reliable and secure.",
    `Contact: ${new URL("/contact/", site)}. Code: https://github.com/daisonth`,
    ["## Projects", "", ...projects.map((p) => link(p.data.title, `/projects/${p.id}.md`, p.data.description))].join("\n"),
    notes.length && ["## Notes", "", ...notes.map((n) => link(n.data.title, `/notes/${n.id}.md`, n.data.description))].join("\n"),
    ["## Tools", "", ...tools.map((t) => link(t.name, `/tools/${t.slug}/`, t.description))].join("\n"),
  ];
  return new Response(`${sections.filter(Boolean).join("\n\n")}\n`);
};
