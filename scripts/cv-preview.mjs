// Turns the CV in src/assets/cv/ (one PDF) into images, one per page, in src/assets/cv/preview/.
// The About page shows these images, so visitors can read the CV without downloading it.
// Runs before every build and before `npm run dev`; the images are never edited by hand.
// If the PDF cannot be read, the build still goes on: the About page then shows only the download button.
import { readdirSync, readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const DIR = 'src/assets/cv';
const OUT = join(DIR, 'preview');
const SCALE = 3; // 3 pixels per PDF point: sharp enough to zoom in on the full-size image

rmSync(OUT, { recursive: true, force: true });
const pdf = readdirSync(DIR).filter((f) => f.toLowerCase().endsWith('.pdf')).sort()[0];
if (!pdf) process.exit(0);

try {
  const { getDocument } = await import('pdfjs-dist/legacy/build/pdf.mjs');
  const doc = await getDocument({ data: new Uint8Array(readFileSync(join(DIR, pdf))), isEvalSupported: false, verbosity: 0 }).promise;
  mkdirSync(OUT, { recursive: true });
  for (let n = 1; n <= doc.numPages; n++) {
    const page = await doc.getPage(n);
    const viewport = page.getViewport({ scale: SCALE });
    const { canvas, context } = doc.canvasFactory.create(Math.ceil(viewport.width), Math.ceil(viewport.height));
    context.fillStyle = '#ffffff'; // white paper behind the page
    context.fillRect(0, 0, canvas.width, canvas.height);
    await page.render({ canvasContext: context, canvas, viewport }).promise;
    writeFileSync(join(OUT, `page-${String(n).padStart(2, '0')}.png`), canvas.toBuffer('image/png'));
  }
  console.log(`CV preview: ${doc.numPages} page(s) made from ${pdf}.`);
} catch (err) {
  rmSync(OUT, { recursive: true, force: true });
  console.warn(`\n[CV preview] Could not turn ${pdf} into an image (${err?.message ?? err}).`);
  console.warn('[CV preview] The site is built anyway; the About page shows only the download button.\n');
}
