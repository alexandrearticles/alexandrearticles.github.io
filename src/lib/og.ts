// Share images (1200x630 PNG) for LinkedIn, X and others, generated at build time.
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { SITE } from '../site.config';

const font = (pkg: string, file: string) => readFileSync(join(process.cwd(), 'node_modules/@fontsource', pkg, 'files', file));
const fonts = [
  { name: 'Fraunces', data: font('fraunces', 'fraunces-latin-700-normal.woff'), weight: 700 as const, style: 'normal' as const },
  { name: 'Serif', data: font('source-serif-4', 'source-serif-4-latin-400-italic.woff'), weight: 400 as const, style: 'italic' as const },
  { name: 'Mono', data: font('ibm-plex-mono', 'ibm-plex-mono-latin-500-normal.woff'), weight: 500 as const, style: 'normal' as const },
  { name: 'Label', data: font('ibm-plex-sans-condensed', 'ibm-plex-sans-condensed-latin-600-normal.woff'), weight: 600 as const, style: 'normal' as const },
];

const C = { paper: '#f6f2e9', raised: '#fbf8f2', ink: '#13213c', muted: '#46536b', soft: '#c9c0ad', grid: '#e3dccc', signal: '#b93a0b', night: '#0e1524' };

const plane = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><g fill="${C.ink}" transform="rotate(45 200 200)"><path d="M212 158 L384 240 L386 252 L374 254 L330 248 L212 222 Z"/><path d="M188 158 L16 240 L14 252 L26 254 L70 248 L188 222 Z"/><rect x="259" y="164" width="16" height="50" rx="7"/><rect x="125" y="164" width="16" height="50" rx="7"/><path d="M211 306 L284 343 L285 354 L211 340 Z"/><path d="M189 306 L116 343 L115 354 L189 340 Z"/><path d="M200 30 C210 30 214 52 214 84 L214 322 C214 342 208 360 200 368 C192 360 186 342 186 322 L186 84 C186 52 190 30 200 30 Z"/></g></svg>`;
const planeUri = `data:image/svg+xml;base64,${Buffer.from(plane).toString('base64')}`;

// Minimal element helper so we do not need React.
type El = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, ...children: (El | string | null | false)[]): El => ({
  type,
  props: { style, children: children.filter(Boolean) },
});

export interface OgInput {
  title: string;
  kicker: string[]; // e.g. ['GEN 001', 'Defence', 'Analysis', '13/12/2026']
  footer: string;   // e.g. 'Alexandre Chanoux'
  /** Cover photo (JPEG data), shown in a dark frame on the right. Without it, the chart grid is shown. */
  photo?: Buffer;
  photoCredit?: string;
}

export async function renderOg({ title, kicker, footer, photo, photoCredit }: OgInput): Promise<Buffer> {
  const base = title.length > 90 ? 54 : title.length > 60 ? 64 : title.length > 35 ? 76 : 88;
  // With a photo the title column is about half as wide, so the type is smaller.
  const size = photo ? Math.round(base * (title.length > 90 ? 0.85 : 0.8)) : base;
  const cells = kicker.map((k, i) =>
    h('div', {
      display: 'flex', padding: '10px 18px', fontFamily: 'Mono', fontSize: 22, letterSpacing: 1,
      color: i === 0 ? C.paper : C.ink, background: i === 0 ? C.ink : C.raised,
      borderRight: i < kicker.length - 1 ? `1px solid ${C.soft}` : 'none',
    }, k),
  );
  const tree = h('div', {
    width: '1200px', height: '630px', display: 'flex', flexDirection: 'column',
    background: C.paper, padding: '44px 60px 40px', position: 'relative', boxSizing: 'border-box',
  },
    ...(photo
      ? [
          // cover photo in the dark frame, right side (same panel as the front page)
          h('div', {
            position: 'absolute', right: 60, top: 226, width: '380px', height: '300px', display: 'flex', flexDirection: 'column',
            background: C.night, border: `2px solid ${C.ink}`,
          },
            { type: 'img', props: { src: `data:image/jpeg;base64,${photo.toString('base64')}`, width: 380, height: 270, style: { objectFit: 'cover' } } },
            h('div', { display: 'flex', flexGrow: 1, alignItems: 'center', padding: '0 14px', fontFamily: 'Label', fontSize: 14, letterSpacing: 2, color: '#a7b0c2', textTransform: 'uppercase', borderTop: '1px solid #3a465e' }, photoCredit ?? ''),
          ),
        ]
      : [
          // chart grid and aircraft, right side
          h('div', {
            position: 'absolute', right: 0, top: 0, width: '420px', height: '630px', display: 'flex',
            backgroundImage: `linear-gradient(${C.grid} 1px, transparent 1px), linear-gradient(90deg, ${C.grid} 1px, transparent 1px)`,
            backgroundSize: '42px 42px',
          }),
          { type: 'img', props: { src: planeUri, width: 300, height: 300, style: { position: 'absolute', right: 50, top: 150, opacity: 0.12 } } },
        ]),
    // header
    h('div', { position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', paddingBottom: 14, borderBottom: `5px double ${C.ink}` },
      h('div', { display: 'flex', fontFamily: 'Fraunces', fontSize: 40, color: C.ink, letterSpacing: -0.5 }, SITE.name),
      h('div', { display: 'flex', fontFamily: 'Mono', fontSize: 20, color: C.muted, letterSpacing: 2, background: C.paper, padding: '0 0 4px 12px' }, SITE.station.icao),
    ),
    // flight strip
    h('div', { position: 'relative', display: 'flex', marginTop: 40, border: `2px solid ${C.ink}`, alignSelf: 'flex-start' }, ...cells),
    // title
    h('div', {
      position: 'relative', display: 'flex', marginTop: 34, fontFamily: 'Fraunces', fontSize: size, lineHeight: 1.06,
      color: C.ink, letterSpacing: -1, maxWidth: photo ? 640 : 1000, flexGrow: 1, flexShrink: 1, minHeight: 0, overflow: 'hidden',
    }, title),
    // footer
    h('div', { position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: `2px solid ${C.ink}`, paddingTop: 16 },
      h('div', { display: 'flex', fontFamily: 'Label', fontSize: 24, letterSpacing: 3, color: C.ink, textTransform: 'uppercase' }, footer),
      h('div', { display: 'flex', width: 120, height: 14, background: C.signal }),
    ),
  );
  const svg = await satori(tree as any, { width: 1200, height: 630, fonts });
  return new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
}
