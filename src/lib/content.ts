import { getCollection, type CollectionEntry } from "astro:content";
import { SECTIONS } from "../consts";

export type Section = keyof typeof SECTIONS;
export type Entry = CollectionEntry<Section>;

export function url(path = "") {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, "");
  return base + "/" + path.replace(/^\/+/, "");
}
export function entryUrl(entry: Entry) {
  return url(entry.collection + "/" + entry.id + "/");
}
export function assetUrl(path: string) {
  return /^https:\/\//i.test(path) ? path : url(path);
}
export function formatDate(date: Date) {
  return new Intl.DateTimeFormat("ko-KR", { dateStyle: "medium", timeZone: "UTC" }).format(date);
}
export async function entriesFor<T extends Section>(section: T) {
  const entries = await getCollection(section, ({ data }) => !data.draft);
  return entries.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf() || a.id.localeCompare(b.id));
}
export function wikiGroups(entries: CollectionEntry<"wiki">[]) {
  const groups = new Map<string, CollectionEntry<"wiki">[]>();
  for (const entry of [...entries].sort((a, b) => a.data.order - b.data.order || a.id.localeCompare(b.id))) {
    const group = groups.get(entry.data.category) ?? [];
    group.push(entry);
    groups.set(entry.data.category, group);
  }
  return groups;
}
