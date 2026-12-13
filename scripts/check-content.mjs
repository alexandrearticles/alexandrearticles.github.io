// Runs before every build. Stops the build on content that would break the rules:
// bare Markdown images (no credit or licence possible) and broken translation links.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const dir = 'src/content/articles';
const files = readdirSync(dir, { recursive: true })
  .map(String)
  .filter((f) => /\.(md|mdx)$/.test(f) && !f.split('/').pop().startsWith('_'));

const errors = [];
const warnings = [];
const ids = new Set(files.map((f) => f.replace(/\.(md|mdx)$/, '').toLowerCase()));

for (const f of files) {
  if (/^site\.(md|mdx)$/i.test(f.split('/').pop())) {
    errors.push(`${f}  the file name "site" is reserved for the default share image. Rename the file.`);
  }
  const text = readFileSync(join(dir, f), 'utf8');
  const lines = text.split('\n');
  let inCode = false;
  lines.forEach((line, i) => {
    if (/^\s*(```|~~~)/.test(line)) inCode = !inCode;
    if (!inCode && /!\[[^\]]*\]\([^)]*\)/.test(line)) {
      errors.push(`${f}:${i + 1}  Markdown image found. Use <Figure ... credit="..." licence="..." /> in an .mdx file instead.`);
    }
    if (!inCode && /<img\b/i.test(line)) {
      errors.push(`${f}:${i + 1}  <img> tag found. Use <Figure> so credit and licence are shown.`);
    }
  });
  const isDraft = /^draft:\s*true\b/m.test(text);
  // Figures waiting for a credit are allowed: they are left out of the live site.
  const pendingFigures = [...text.matchAll(/<Figure\s+src="([^"]+)"[^>]*?credit="TO FILL"/gs)].map((m) => m[1]);
  if (pendingFigures.length) {
    warnings.push(`${f}  ${pendingFigures.length} image(s) hidden until credit and licence are filled in:\n      ${pendingFigures.join('\n      ')}`);
  }
  const withoutPendingFigures = text.replace(/credit="TO FILL"|licence="TO FILL"/g, '');
  if (!isDraft && /TO FILL/.test(withoutPendingFigures)) {
    errors.push(`${f}  still contains "TO FILL". Complete those fields, or set draft: true.`);
  }
  if (/^aiUse:\s*["']?\s*["']?\s*$/m.test(text)) {
    errors.push(`${f}  aiUse is empty. Describe how AI was used, or write that it was not.`);
  }
  const m = text.match(/^translationOf:\s*["']?([^"'\n]+?)["']?\s*$/m);
  if (m && !ids.has(m[1].trim().toLowerCase())) {
    errors.push(`${f}  translationOf: "${m[1].trim()}" does not match any file in ${dir}.`);
  }
}

if (errors.length) {
  console.error('\nContent check failed:\n' + errors.map((e) => '  ' + e).join('\n') + '\n');
  process.exit(1);
}
if (warnings.length) console.log('\nNote:\n' + warnings.map((w) => '  ' + w).join('\n') + '\n');
console.log(`Content check passed (${files.length} article files).`);
