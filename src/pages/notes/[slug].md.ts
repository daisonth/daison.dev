import type { APIRoute } from "astro";
import { getNotes } from "../../lib/content";
import { toMarkdown } from "../../lib/utils";

export const getStaticPaths = async () =>
  (await getNotes()).map((entry) => ({ params: { slug: entry.id }, props: { entry } }));

/** The same page as plain text, linked from llms.txt. */
export const GET: APIRoute = ({ props, site }) =>
  new Response(toMarkdown(props.entry, new URL(`/notes/${props.entry.id}/`, site)));
