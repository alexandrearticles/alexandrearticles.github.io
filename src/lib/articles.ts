import { getCollection, type CollectionEntry } from 'astro:content';
import { SEGMENT_CODE, type Lang } from '../i18n/ui';

export type Article = CollectionEntry<'articles'>;

/** Published articles, newest first. Drafts are visible only with `npm run dev`. */
export async function getArticles(): Promise<Article[]> {
  const all = await getCollection('articles', ({ data }) => import.meta.env.DEV || !data.draft);
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/** Finds the other-language version, whichever file declares translationOf. */
export function findTranslation(entry: Article, all: Article[]): Article | undefined {
  return all.find(
    (o) =>
      o.id !== entry.id &&
      o.data.lang !== entry.data.lang &&
      (o.id === entry.data.translationOf || o.data.translationOf === entry.id),
  );
}

/** Minutes of reading at 230 words per minute, minimum 1. */
export function flightTime(entry: Article): number {
  const text = (entry.body ?? '')
    .replace(/^import .*$/gm, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#>*_`\[\]()!-]/g, ' ');
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 230));
}

/** "0:12" style flight time. */
export function formatFlightTime(min: number): string {
  const h = Math.floor(min / 60);
  const m = String(min % 60).padStart(2, '0');
  return `${h}:${m}`;
}

/**
 * Flight number, e.g. "CIV 007": segment code plus the story's position in
 * chronological order across the whole site. A translation shares the number of
 * its original, so the FR and EN versions of one story carry the same flight.
 */
export function flightNumber(entry: Article, all: Article[]): string {
  const key = (a: Article) => {
    const tr = findTranslation(a, all);
    // A pair is identified by the id of its earlier (or alphabetically first) member.
    if (!tr) return a.id;
    const [first] = [a, tr].sort((x, y) => x.data.date.getTime() - y.data.date.getTime() || x.id.localeCompare(y.id));
    return first.id;
  };
  const stories = [...new Set(
    [...all].sort((a, b) => a.data.date.getTime() - b.data.date.getTime() || a.id.localeCompare(b.id)).map(key),
  )];
  const n = stories.indexOf(key(entry)) + 1;
  return `${SEGMENT_CODE[entry.data.segment]} ${String(n).padStart(3, '0')}`;
}

export function formatDate(d: Date, lang: Lang, style: 'long' | 'short' = 'long'): string {
  return d.toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', {
    year: 'numeric',
    month: style === 'long' ? 'long' : '2-digit',
    day: '2-digit',
    timeZone: 'UTC',
  });
}

export function isoDate(d: Date): string {
  return d.toISOString().slice(0, 10);
}
