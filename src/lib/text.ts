import type { Lang } from '../i18n/ui';
// @ts-ignore: plain JS module shared with the Markdown pipeline
import { frenchSpacing } from './typography.mjs';

/** Display helper for titles and summaries coming from frontmatter. */
export function display(text: string | undefined, lang: Lang): string {
  if (!text) return '';
  return lang === 'fr' ? (frenchSpacing(text) as string) : text;
}
