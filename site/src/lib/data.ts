import { getCollection, type CollectionEntry } from 'astro:content';

export async function learnings() {
  return (await getCollection('learnings')).sort((a, b) => b.data.date.localeCompare(a.data.date) || a.data.title.localeCompare(b.data.title));
}
export async function implementations() {
  return (await getCollection('implementations')).sort((a, b) => a.data.name.localeCompare(b.data.name));
}
/** slug → display name, for naming a learning's source. */
export async function implementationNames() {
  return new Map((await getCollection('implementations')).map((e) => [e.data.slug, e.data.name]));
}
/** The text under "## Summary" in a profile, for cards. */
export function profileSummary(entry: CollectionEntry<'implementations'>): string {
  const m = (entry.body ?? '').match(/^## Summary\s*\n+([\s\S]*?)(?=\n## |$)/m);
  return (m?.[1] ?? '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[*_`]/g, '').trim().split(/\n\s*\n/)[0];
}
/** A profile's learnings: those it lists, and those that name it as their source. */
export function learningsFor(profile: CollectionEntry<'implementations'>, all: CollectionEntry<'learnings'>[]) {
  return all
    .filter((l) => profile.data.learnings.includes(`${l.id}.md`) || l.data.source.includes(profile.data.slug))
    .sort((a, b) => b.data.date.localeCompare(a.data.date));
}
export function counts<T>(items: T[], key: (t: T) => string | string[]) {
  const m = new Map<string, number>();
  for (const i of items) for (const k of [key(i)].flat()) m.set(k, (m.get(k) ?? 0) + 1);
  return m;
}
