import type { MarkdownInstance } from 'astro';

export const sections = ['Notes', 'Bookshelf', 'Gallery'] as const;

// Lists need only a URL and metadata, whether Astro or a standalone page supplies them.
export type Entry = Pick<MarkdownInstance<{
  title: string;
  date: string;
  lang?: string;
  category?: string;
}>, 'url' | 'frontmatter'>;

export const recurSearch = {
  url: '/blog/recursearch/',
  frontmatter: {
    title: 'RecurSearch: AutoResearch Exploration is Natively an Incrementally Growing Context of Recursive Language Model',
    date: '2026-12-24',
    lang: 'en',
    category: 'Research',
  },
} satisfies Entry;

function published(files: Record<string, Entry>, standalone: Entry[] = []) {
  return [...Object.values(files), ...standalone].sort((a, b) => Date.parse(b.frontmatter.date) - Date.parse(a.frontmatter.date));
}

export const posts = published(import.meta.glob<Entry>('../pages/blog/*.md', { eager: true }), [recurSearch]);
export const garden = published(import.meta.glob<Entry>('../pages/garden/*/*.md', { eager: true }));
