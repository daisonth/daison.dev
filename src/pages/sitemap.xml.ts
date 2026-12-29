import type { APIRoute } from "astro";
import { getNotes, getProjects } from "../lib/content";
import { tools } from "../lib/tools";

/** Lists what the site links to: no drafts, no empty listings, no unlisted tools. */
export const GET: APIRoute = async ({ site }) => {
  const [projects, notes] = await Promise.all([getProjects(), getNotes()]);
  const pages: { path: string; changed?: Date }[] = [
    { path: "/" },
    { path: "/projects/" },
    ...projects.map((p) => ({ path: `/projects/${p.id}/`, changed: p.data.date })),
    ...(notes.length ? [{ path: "/notes/" }] : []),
    ...notes.map((n) => ({ path: `/notes/${n.id}/`, changed: n.data.date })),
    { path: "/tools/" },
    ...tools.map((t) => ({ path: `/tools/${t.slug}/` })),
    { path: "/contact/" },
  ];
  const urls = pages.map(({ path, changed }) => {
    const lastmod = changed ? `<lastmod>${changed.toISOString().slice(0, 10)}</lastmod>` : "";
    return `  <url><loc>${new URL(path, site)}</loc>${lastmod}</url>`;
  });
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml" } },
  );
};
