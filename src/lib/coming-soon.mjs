// Astro integration: when SITE.comingSoon is true (src/site.config.ts), the published site is replaced
// by a single "coming soon" page. Every other address shows the same page, and search engines are asked
// not to index anything. Set comingSoon back to false to publish the full site again.
import { readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const page = (name) => `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>${name}</title>
<style>
  html { background: #f6f2e9; color: #14213d; }
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; padding: 2rem; box-sizing: border-box;
         font-family: Georgia, 'Times New Roman', serif; text-align: center; }
  main { border-top: 4px double currentColor; border-bottom: 1px solid currentColor; padding: 2rem 1rem; max-width: 34rem; }
  h1 { font-size: clamp(2rem, 7vw, 3.4rem); line-height: 1.05; margin: 0 0 1rem; font-weight: 600; }
  p { margin: 0.3rem 0; font-size: 1.1rem; }
  .en { color: #4a5266; font-style: italic; }
</style>
</head>
<body>
<main>
  <h1>${name}</h1>
  <p>Site en préparation.</p>
  <p class="en" lang="en">Coming soon.</p>
</main>
</body>
</html>
`;

export default function comingSoon({ enabled, name }) {
  return {
    name: 'coming-soon',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        if (!enabled) return;
        const root = fileURLToPath(dir);
        for (const entry of readdirSync(root)) rmSync(join(root, entry), { recursive: true, force: true });
        const html = page(name);
        writeFileSync(join(root, 'index.html'), html);
        writeFileSync(join(root, '404.html'), html);
        writeFileSync(join(root, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
        logger.warn('Coming soon mode is ON: only a placeholder page is published (see comingSoon in src/site.config.ts).');
      },
    },
  };
}
