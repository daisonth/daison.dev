/**
 * Structured data (schema.org), so a search engine knows that this site, its projects and its articles are by the same
 * person. Only facts that are also visible on the pages belong here.
 */
const site = "https://daison.dev";
const me = { "@id": `${site}/#me` };

export const person = {
  "@type": "Person",
  ...me,
  name: "Daison Thomas",
  url: `${site}/`,
  jobTitle: "Software developer",
  sameAs: ["https://github.com/daisonth"],
};

export const website = {
  "@type": "WebSite",
  "@id": `${site}/#site`,
  url: `${site}/`,
  name: "daison.dev",
  alternateName: "Daison Thomas",
  author: me,
};

/** The "daison.dev > Projects > WhoPacked" line that can appear in search results. */
export const breadcrumbs = (section: string, path: string, title: string) => ({
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "daison.dev", item: `${site}/` },
    { "@type": "ListItem", position: 2, name: section, item: `${site}${path}` },
    { "@type": "ListItem", position: 3, name: title },
  ],
});

type Entry = { title: string; description: string; date: Date };

export const project = (data: Entry & { url?: string; repo?: string }, page: URL, image?: URL) => ({
  "@type": "CreativeWork",
  name: data.title,
  description: data.description,
  dateModified: data.date.toISOString().slice(0, 10),
  mainEntityOfPage: page,
  url: data.url ?? page,
  sameAs: data.repo,
  image,
  creator: person,
});

export const article = (data: Entry, page: URL) => ({
  "@type": "BlogPosting",
  headline: data.title,
  description: data.description,
  datePublished: data.date.toISOString().slice(0, 10),
  mainEntityOfPage: page,
  author: person,
});
