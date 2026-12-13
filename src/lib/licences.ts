// Licences accepted for images. Anything else must use "Other" plus a licenceUrl.
export const LICENCES = [
  'CC0',
  'Public domain',
  'CC BY 2.0',
  'CC BY 3.0',
  'CC BY 4.0',
  'CC BY-SA 2.0',
  'CC BY-SA 3.0',
  'CC BY-SA 4.0',
  'Own work',
  'Used with permission',
  'Other',
] as const;
export type Licence = (typeof LICENCES)[number];

export const LICENCE_URL: Partial<Record<Licence, string>> = {
  CC0: 'https://creativecommons.org/publicdomain/zero/1.0/',
  'CC BY 2.0': 'https://creativecommons.org/licenses/by/2.0/',
  'CC BY 3.0': 'https://creativecommons.org/licenses/by/3.0/',
  'CC BY 4.0': 'https://creativecommons.org/licenses/by/4.0/',
  'CC BY-SA 2.0': 'https://creativecommons.org/licenses/by-sa/2.0/',
  'CC BY-SA 3.0': 'https://creativecommons.org/licenses/by-sa/3.0/',
  'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/',
};

/** Throws (and so stops the build) when an image lacks credit or licence. */
export function assertImageRights(
  where: string,
  p: { credit?: string; licence?: string; licenceUrl?: string; alt?: string },
): void {
  const missing: string[] = [];
  if (!p.alt || !p.alt.trim()) missing.push('alt');
  if (!p.credit || !p.credit.trim()) missing.push('credit');
  if (!p.licence || !p.licence.trim()) missing.push('licence');
  if (missing.length) {
    throw new Error(`[image rights] ${where}: missing ${missing.join(', ')}. Every image needs alt, credit and licence.`);
  }
  if (!(LICENCES as readonly string[]).includes(p.licence!)) {
    throw new Error(`[image rights] ${where}: licence "${p.licence}" is not in the accepted list (${LICENCES.join(', ')}).`);
  }
  if (p.licence === 'Other' && !p.licenceUrl) {
    throw new Error(`[image rights] ${where}: licence "Other" needs a licenceUrl.`);
  }
}
