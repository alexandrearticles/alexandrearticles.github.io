// npm run new-article
// npm run new-article -- --docx "C:/path/to/My article.docx"
//
// Asks a few questions, then creates src/content/articles/<name>.md (or .mdx) with
// every frontmatter field filled in or marked TO FILL. The article starts as a draft.
// With --docx, the body is converted from Word by pandoc (must be installed) and
// pasted under the frontmatter. Check the result by hand before publishing.
import { createInterface } from 'node:readline';
import { stdin, stdout, argv, exit } from 'node:process';
import { existsSync, writeFileSync, readdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';

const DIR = 'src/content/articles';
const docxIndex = argv.indexOf('--docx');
const docx = docxIndex > -1 ? argv[docxIndex + 1] : null;
if (docx && !existsSync(docx)) {
  console.error(`File not found: ${docx}`);
  exit(1);
}

// Line queue: works when typing and when answers are piped in.
const rl = createInterface({ input: stdin, terminal: false });
const lines = [];
const waiting = [];
let closed = false;
rl.on('line', (l) => (waiting.length ? waiting.shift()(l) : lines.push(l)));
rl.on('close', () => { closed = true; while (waiting.length) waiting.shift()(''); });
const nextLine = () => (lines.length ? Promise.resolve(lines.shift()) : closed ? Promise.resolve('') : new Promise((r) => waiting.push(r)));
async function ask(q, { choices, def } = {}) {
  const hint = choices ? ` (${choices.join(' / ')})` : '';
  const d = def ? ` [${def}]` : '';
  for (;;) {
    stdout.write(`${q}${hint}${d}: `);
    const a = (await nextLine()).trim() || def || '';
    if (closed && choices && !choices.includes(a)) { console.error('\nNo answer given.'); exit(1); }
    if (!choices || choices.includes(a)) return a;
    console.log(`  Please type one of: ${choices.join(', ')}`);
  }
}

const slugify = (s) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 70);
const yamlStr = (s) => JSON.stringify(s); // double-quoted, escapes quotes safely

console.log('\nNew article. Press Enter to accept the value in [brackets].\n');
const title = await ask('Title');
if (!title) { console.error('A title is needed.'); exit(1); }
const lang = await ask('Language', { choices: ['fr', 'en'], def: 'fr' });
const segment = await ask('Segment', { choices: ['civil-aviation', 'defence', 'space', 'other'], def: 'civil-aviation' });
const format = await ask('Format', { choices: ['article', 'analysis', 'newsletter'], def: 'article' });
const existing = readdirSync(DIR).filter((f) => /\.mdx?$/.test(f)).map((f) => f.replace(/\.mdx?$/, ''));
const translationOf = await ask(`Translation of another article? Type its file name without extension, or leave empty${existing.length ? `\n  Existing: ${existing.join(', ')}\n ` : ''}`);
const useMdx = docx ? 'no' : await ask('Will it use components (Figure, PullQuote, Callout, AircraftTimeline)?', { choices: ['yes', 'no'], def: 'yes' });
const slug = await ask('File name', { def: slugify(title) });
rl.close();

const ext = useMdx === 'yes' ? 'mdx' : 'md';
const file = join(DIR, `${slug}.${ext}`);
if (existsSync(join(DIR, `${slug}.md`)) || existsSync(join(DIR, `${slug}.mdx`))) {
  console.error(`\nA file named ${slug} already exists. Nothing was written.`);
  exit(1);
}

let body = lang === 'fr' ? 'Votre texte ici.\n' : 'Your text here.\n';
if (docx) {
  const media = join('src/assets', slug);
  const r = spawnSync('pandoc', [docx, '-f', 'docx', '-t', 'gfm', '--wrap=none', `--extract-media=${media}`], { encoding: 'utf8' });
  if (r.error) {
    console.error('\npandoc is not installed or not found. See docs/docx-to-markdown.md. Nothing was written.');
    exit(1);
  }
  if (r.status !== 0) { console.error(r.stderr); exit(1); }
  body = r.stdout;
}

const today = new Date().toISOString().slice(0, 10);
const fm = [
  '---',
  `title: ${yamlStr(title)}`,
  `subtitle: "TO FILL (or delete this line)"`,
  `date: ${today}`,
  `lang: ${lang}`,
  ...(translationOf ? [`translationOf: ${translationOf}`] : []),
  `segment: ${segment}`,
  `format: ${format}`,
  `summary: "TO FILL: the bottom line, one or two sentences, shown on cards."`,
  '# cover:                         # optional; delete the # signs to use it',
  '#   src: ../../assets/folder/image.jpg',
  '#   alt: "What the image shows"',
  '#   credit: "Photographer or source"',
  '#   licence: "CC BY 4.0"         # see README for the accepted list',
  '#   sourceUrl: "https://..."',
  'sources:',
  '  - title: "TO FILL"',
  '    url: "https://example.org"',
  '    type: primary                 # primary or secondary',
  `aiUse: "TO FILL: how you used AI tools for this piece, or 'No AI tools were used.'"`,
  'draft: true                      # change to false to publish',
  '---',
  '',
].join('\n');

writeFileSync(file, fm + '\n' + body);
console.log(`\nCreated ${file}`);
console.log('It is a draft: it shows with "npm run dev" but is not published until you set draft: false.');
console.log('Replace every "TO FILL" before publishing; the build refuses published articles that still contain one.');
if (docx) {
  console.log('\nConverted from Word. Now read it through by hand:');
  console.log('  - headings, lists, italics, footnotes and tables');
  console.log('  - if the Word file starts with the title, delete that first line: the title is already in the header');
  if (existsSync(join('src/assets', slug))) {
    console.log(`  - images were saved in src/assets/${slug}/ and appear as ![...](...) lines;`);
    console.log('    the build refuses those. Rename the file to .mdx and use <Figure> with credit and licence.');
  }
}
