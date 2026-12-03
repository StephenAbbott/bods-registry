// The site reads the registry's own files in place. scripts/validate.py is the authority
// on what a valid entry is; these schemas only check what the pages need, so a new closed-list
// value added there does not break the site.
import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const day = z.union([z.string(), z.date()]).transform((v) =>
  typeof v === 'string' ? v : v.toISOString().slice(0, 10),
);
const list = z.array(z.string()).nullish().transform((v) => v ?? []);
const text = z.string().nullish().transform((v) => v ?? '');

const learnings = defineCollection({
  loader: glob({ pattern: '[0-9][0-9][0-9][0-9]-*.md', base: '../learnings' }),
  schema: z.object({
    title: z.string(),
    date: day,
    area: z.string(),
    status: z.string(),
    summary: z.string(),
    source: list,
    bods_versions: list,
    upstream_issues: list,
  }),
});

const implementations = defineCollection({
  loader: glob({ pattern: ['*.md', '!README.md', '!TEMPLATE.md'], base: '../implementations' }),
  schema: z.object({
    name: z.string(),
    slug: z.string(),
    type: z.string(),
    organisation: z.string(),
    organisation_url: text,
    jurisdictions: list,
    bods_versions: list,
    roles: list,
    status: z.string(),
    since: z.union([z.string(), z.number()]).nullish().transform((v) => (v == null ? '' : String(v))),
    data_url: text,
    repository_url: text,
    extensions: list,
    upstream_issues: list,
    learnings: list,
    author_relationship: z.string(),
    last_reviewed: day,
  }),
});

const extensions = defineCollection({
  loader: file('../extensions/registry.json', {
    parser: (raw) => JSON.parse(raw).extensions.map((e: { slug: string }) => ({ id: e.slug, ...e })),
  }),
  schema: z.object({
    slug: z.string(),
    name: z.string(),
    description: z.string(),
    url: z.string(),
    documentation_url: z.string(),
    repository_url: text,
    maintainer: z.object({ name: z.string(), url: text }),
    bods_versions: z.array(z.string()),
    category: z.string(),
    status: z.string(),
    dependencies: list,
    used_by: list,
    first_registered: day,
  }),
});

// The repository's own explanatory pages, rendered as About, Contribute and the section intros.
const guides = defineCollection({
  loader: glob({
    pattern: ['README.md', 'CONTRIBUTING.md', 'learnings/README.md', 'implementations/README.md', 'extensions/README.md'],
    base: '..',
    generateId: ({ entry }) => entry.replace(/\.md$/, '').replace(/\//g, '-').toLowerCase(),
  }),
});

export const collections = { learnings, implementations, extensions, guides };
