import type { APIRoute } from "astro";

// Everyone is welcome, AI crawlers included.
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL("/sitemap.xml", site)}\n`);
