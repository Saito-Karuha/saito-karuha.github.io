import type { MarkdownInstance } from 'astro';

export const sections = ['Notes', 'Bookshelf', 'Gallery'] as const;

// Astro generates the page URL from the Markdown file path.
export type Entry = MarkdownInstance<{
  title: string;
  date: string;
  lang?: string;
  category?: string;
}>;

function published(files: Record<string, Entry>) {
  return Object.values(files).sort((a, b) => Date.parse(b.frontmatter.date) - Date.parse(a.frontmatter.date));
}

export const posts = published(import.meta.glob<Entry>('../pages/blog/*.md', { eager: true }));
export const garden = published(import.meta.glob<Entry>('../pages/garden/*/*.md', { eager: true }));
