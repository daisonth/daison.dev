/** Formats a Date as e.g. "02 Oct 2026" — used consistently across notes and projects. */
export function formatDate(date: Date): string {
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

/** A project or note as Markdown, with the facts the page shows around it. */
export function toMarkdown(
  entry: { data: { title: string; description: string; date: Date; url?: string; repo?: string }; body?: string },
  page: URL,
): string {
  const { title, description, date, url, repo } = entry.data;
  const facts = [
    "By Daison Thomas",
    `Date: ${formatDate(date)}`,
    `Page: ${page}`,
    url && `Website: ${url}`,
    repo && `Code: ${repo}`,
  ].filter(Boolean);
  return `# ${title}\n\n> ${description}\n\n${facts.map((fact) => `- ${fact}`).join("\n")}\n\n${(entry.body ?? "").trim()}\n`;
}
