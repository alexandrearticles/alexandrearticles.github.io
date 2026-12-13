// French typography as a display rule only. The source files are never edited:
// these functions run on the rendered output.
import { visit, SKIP } from 'unist-util-visit';

const NBSP = ' ';
const NNBSP = ' '; // narrow no-break space

/**
 * Replaces ordinary spaces with no-break spaces where French typography requires them.
 * It only swaps spaces that the author already typed; it never adds or removes characters.
 */
export function frenchSpacing(text) {
  return text
    .replace(/ ([;!?])/g, `${NNBSP}$1`)
    .replace(/ ([:»%€])/g, `${NBSP}$1`)
    .replace(/« /g, `«${NBSP}`)
    .replace(/(\d) (?=\d{3}(?!\d))/g, `$1${NNBSP}`);
}

const SKIP_TAGS = new Set(['code', 'pre', 'script', 'style', 'kbd', 'samp']);

function langOf(file) {
  const fm = file?.data?.astro?.frontmatter;
  return fm?.lang;
}

/** Rehype plugin: applies frenchSpacing to text nodes of articles whose frontmatter says lang: fr. */
export function rehypeFrenchTypography() {
  return (tree, file) => {
    if (langOf(file) !== 'fr') return;
    // Screen-reader label of footnote return links, in French.
    visit(tree, 'element', (node) => {
      const p = node.properties || {};
      if ('dataFootnoteBackref' in p && typeof p.ariaLabel === 'string') {
        p.ariaLabel = p.ariaLabel.replace(/^Back to reference/, 'Retour à l’appel de note');
      }
    });
    visit(tree, (node) => {
      if (node.type === 'element' && SKIP_TAGS.has(node.tagName)) return SKIP;
      if (node.type === 'text' && typeof node.value === 'string') {
        node.value = frenchSpacing(node.value);
      }
    });
  };
}
