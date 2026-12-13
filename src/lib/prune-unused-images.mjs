// Astro integration: after the build, deletes image files in dist/_astro that no page uses.
// This keeps images hidden for lack of a credit (and unused originals) off the public server.
import { readdirSync, readFileSync, rmSync } from 'node:fs';
import { join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const IMAGE = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif', '.gif', '.svg']);
const TEXT = new Set(['.html', '.css', '.js', '.xml', '.json', '.txt', '.webmanifest']);

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)],
  );
}

export default function pruneUnusedImages() {
  return {
    name: 'prune-unused-images',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const files = walk(root);
        const text = files.filter((f) => TEXT.has(extname(f))).map((f) => readFileSync(f, 'utf8')).join('\n');
        const removed = [];
        for (const f of files) {
          if (!f.includes(`${join(root, '_astro')}`) || !IMAGE.has(extname(f).toLowerCase())) continue;
          const name = f.split(/[\\/]/).pop();
          if (!text.includes(name)) { rmSync(f); removed.push(name); }
        }
        if (removed.length) logger.info(`Removed ${removed.length} unused image file(s) from the output.`);
      },
    },
  };
}
