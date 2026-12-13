import type { Lang } from '../i18n/ui';

/** Prefixes a site path with the base path (needed on GitHub Pages project sites). */
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.replace(/^\//, '');
  const joined = `${base}/${clean}`;
  // Directory-style URLs end with a slash; files (rss.xml, .png) do not.
  return /\.[a-z0-9]+$/i.test(joined) || joined.endsWith('/') ? joined : `${joined}/`;
}

export const home = (lang: Lang) => url(`${lang}/`);
export const archive = (lang: Lang) => url(`${lang}/archive/`);
export const about = (lang: Lang) => url(`${lang}/about/`);
export const articleUrl = (lang: Lang, id: string) => url(`${lang}/articles/${id}/`);

/** Reads the language from a URL path such as /repo/fr/articles/x/. Defaults to fr. */
export function langFromPath(pathname: string): Lang {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const rest = pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
  return rest.split('/').filter(Boolean)[0] === 'en' ? 'en' : 'fr';
}
