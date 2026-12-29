import type { APIRoute } from "astro";
import { getProjects } from "../../lib/content";
import { toMarkdown } from "../../lib/utils";

export const getStaticPaths = async () =>
  (await getProjects()).map((entry) => ({ params: { slug: entry.id }, props: { entry } }));

/** The same page as plain text, linked from llms.txt. */
export const GET: APIRoute = ({ props, site }) =>
  new Response(toMarkdown(props.entry, new URL(`/projects/${props.entry.id}/`, site)));
