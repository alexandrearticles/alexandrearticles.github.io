import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getArticles } from '../../lib/articles';
import { t, LANGS, type Lang } from '../../i18n/ui';
import { SITE } from '../../site.config';
import { articleUrl, home } from '../../lib/urls';

export function getStaticPaths() {
  return LANGS.map((lang) => ({ params: { lang } }));
}

// One feed per language: /fr/rss.xml and /en/rss.xml
export async function GET(context: APIContext) {
  const lang = context.params.lang as Lang;
  const items = (await getArticles()).filter((a) => a.data.lang === lang && !a.data.draft);
  return rss({
    title: `${SITE.name} (${lang.toUpperCase()})`,
    description: `${t(lang, 'site.tagline')}, ${t(lang, 'site.by')} ${SITE.author}.`,
    site: new URL(home(lang), context.site).href,
    items: items.map((a) => ({
      title: a.data.title,
      description: a.data.summary,
      pubDate: a.data.date,
      link: new URL(articleUrl(lang, a.id), context.site).href,
      categories: [t(lang, `segment.${a.data.segment}`), t(lang, `format.${a.data.format}`)],
      author: SITE.author,
    })),
    customData: `<language>${lang === 'fr' ? 'fr-fr' : 'en-gb'}</language>`,
  });
}
