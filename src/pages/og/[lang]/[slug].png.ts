import type { APIRoute } from 'astro';
import { getArticles, flightNumber, formatDate } from '../../../lib/articles';
import { renderOg } from '../../../lib/og';
import { t, LANGS, type Lang } from '../../../i18n/ui';
import { SITE } from '../../../site.config';
import { display } from '../../../lib/text';

export async function getStaticPaths() {
  const all = await getArticles();
  const articlePaths = all.map((entry) => ({
    params: { lang: entry.data.lang, slug: entry.id },
    props: {
      title: display(entry.data.title, entry.data.lang),
      kicker: [
        flightNumber(entry, all),
        t(entry.data.lang, `segment.${entry.data.segment}`),
        t(entry.data.lang, `format.${entry.data.format}`),
        formatDate(entry.data.date, entry.data.lang),
      ],
      footer: SITE.author,
    },
  }));
  // One default image per language for the front page, archive and about pages.
  const sitePaths = LANGS.map((lang: Lang) => ({
    params: { lang, slug: 'site' },
    props: { title: t(lang, 'site.tagline'), kicker: [SITE.station.icao, lang.toUpperCase()], footer: `${t(lang, 'site.by')} ${SITE.author}` },
  }));
  return [...articlePaths, ...sitePaths];
}

export const GET: APIRoute = async ({ props }) => {
  const png = await renderOg(props as { title: string; kicker: string[]; footer: string });
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
