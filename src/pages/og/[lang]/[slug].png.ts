import type { APIRoute } from 'astro';
import { getArticles, flightNumber, formatDate } from '../../../lib/articles';
import { renderOg } from '../../../lib/og';
import { t, LANGS, type Lang } from '../../../i18n/ui';
import { SITE } from '../../../site.config';
import { display } from '../../../lib/text';
import sharp from 'sharp';
import type { ImageMetadata } from 'astro';

// Reads the cover image from disk and crops it to the 4:3 frame of the share image.
async function coverJpeg(src: ImageMetadata): Promise<Buffer | undefined> {
  const path = (src as ImageMetadata & { fsPath?: string }).fsPath;
  if (!path) return undefined;
  return sharp(path).resize(872, 654, { fit: 'cover', position: 'centre' }).jpeg({ quality: 82 }).toBuffer();
}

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
      cover: entry.data.cover ? { src: entry.data.cover.src, credit: entry.data.cover.credit } : undefined,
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
  const { cover, ...rest } = props as { title: string; kicker: string[]; footer: string; cover?: { src: ImageMetadata; credit: string } };
  const photo = cover ? await coverJpeg(cover.src) : undefined;
  const png = await renderOg({ ...rest, photo, photoCredit: cover?.credit });
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
