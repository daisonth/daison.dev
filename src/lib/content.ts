import { getCollection } from "astro:content";

/** Drafts show while developing, and in a build made with SHOW_DRAFTS=1 (for looking at, never for deploying). */
const showDrafts = import.meta.env.DEV || import.meta.env.SHOW_DRAFTS === "1";

const newestFirst = (a: { data: { date: Date } }, b: { data: { date: Date } }) =>
  b.data.date.valueOf() - a.data.date.valueOf();

export const getNotes = async () =>
  (await getCollection("notes", ({ data }) => showDrafts || !data.draft)).sort(newestFirst);

export const getProjects = async () => (await getCollection("projects")).sort(newestFirst);

/** The site's sections. A listing with nothing in it isn't linked, so there's never a door to an empty room. */
export async function getSections() {
  const [projects, notes] = await Promise.all([getProjects(), getNotes()]);
  return [
    { href: "/", label: "home" },
    ...(projects.length ? [{ href: "/projects/", label: "projects" }] : []),
    ...(notes.length ? [{ href: "/notes/", label: "notes" }] : []),
    { href: "/tools/", label: "tools" },
    { href: "/contact/", label: "contact" },
  ];
}
