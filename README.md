# Alexandre’s Flight Log

A personal publishing site for long-form articles on commercial aviation, space and defence,
in French and English.

This file explains how to use the site without being a developer.

---

## Contents

1. [How the site works](#1-how-the-site-works)
2. [Publish an article](#2-publish-an-article)
3. [The article header (frontmatter)](#3-the-article-header-frontmatter)
4. [Writing: text, headings, notes](#4-writing-text-headings-notes)
5. [Components: figures, pull quotes, callouts, timeline](#5-components-figures-pull-quotes-callouts-timeline)
6. [Images and licences](#6-images-and-licences)
7. [Translations](#7-translations)
8. [About page, contact details and CV](#8-about-page-contact-details-and-cv)
9. [First deployment on GitHub Pages (once)](#9-first-deployment-on-github-pages-once)
10. [Working on your computer (optional)](#10-working-on-your-computer-optional)
11. [When the build fails](#11-when-the-build-fails)
12. [Changing the name, colours or interface text](#12-changing-the-name-colours-or-interface-text)
13. [Moving to Cloudflare Pages (optional)](#13-moving-to-cloudflare-pages-optional)

---

## 1. How the site works

- Each article is **one text file** in `src/content/articles/`.
- When you add or change a file on GitHub, GitHub rebuilds the whole site and publishes it.
  This takes about two minutes, and it is free.
- **Your text is never rewritten.** The site only controls how it looks. The one display rule:
  in French articles, an ordinary space that you typed before `; : ! ? »` or after `«` is shown
  as a no-break space, so the sign never starts a new line. The file itself is not changed.
- Before publishing, the site checks your files and **refuses to publish** if:
  - an image has no credit or no licence;
  - a published article still contains `TO FILL`;
  - a translation link points to a file that does not exist;
  - a header field is missing or misspelled.

The folders you will use:

| Folder | What is in it |
| --- | --- |
| `src/content/articles/` | your articles, one file each |
| `src/assets/` | images (one sub-folder per article is tidy) |
| `src/content/pages/` | the About page, one file per language |
| `src/data/timelines/` | data for the aircraft timeline |

You can ignore everything else.

---

## 2. Publish an article

### The simplest way: on the GitHub website, nothing to install

1. Open your repository on github.com and go to `src/content/articles/`.
2. Click **Add file** > **Create new file**.
3. Name it, for example `rafale-export-2026.md`. Use lower case, no spaces, no accents:
   the file name becomes the web address.
4. Copy the header below (section 3), fill it in, write or paste your text under it.
5. Click **Commit changes**, keep "Commit directly to the main branch", confirm.
6. Open the **Actions** tab: a yellow dot means the site is building, a green tick means it is online.

To edit an article later: open the file on GitHub, click the pencil icon, change it, **Commit changes**.

To delete one: open the file, click the **...** menu, **Delete file**, **Commit changes**.

### On your computer

See section 10. It lets you preview the site before publishing and gives you
`npm run new-article`, which creates the file and the header for you.

---

## 3. The article header (frontmatter)

Every article starts with a header between two `---` lines. Copy this one:

```yaml
---
title: "The title of the article"
subtitle: "An optional second line"
date: 2026-12-13
lang: fr
translationOf: other-file-name
segment: civil-aviation
format: analysis
summary: "The bottom line, in one or two sentences. Shown on the front page and in the archive."
cover:
  src: ../../assets/my-article/cover.jpg
  alt: "Describe what the image shows, for blind readers"
  caption: "Short label, for example the aircraft type"
  credit: "Name of the photographer or source"
  licence: "CC BY 4.0"
  sourceUrl: "https://link-to-the-original-image"
sources:
  - title: "Annual report 2025"
    url: "https://example.com/report.pdf"
    type: primary
  - title: "Newspaper article about it"
    url: "https://example.com/article"
    type: secondary
aiUse: "How you used AI tools for this piece. For example: 'No AI tools were used.'"
draft: false
---
```

| Field | Required | What to put |
| --- | --- | --- |
| `title` | yes | The headline, in quotes. |
| `subtitle` | no | Delete the line if you do not want one. |
| `date` | yes | Publication date, written `YYYY-MM-DD`. |
| `lang` | yes | `fr` or `en`: the language of this file. |
| `translationOf` | no | The file name (without `.md`) of the same article in the other language. See section 7. |
| `segment` | yes | `civil-aviation`, `defence`, `space` or `other`. |
| `format` | yes | `article`, `analysis` or `newsletter`. |
| `summary` | yes | The bottom line. Shown on cards, under "L’essentiel / Bottom line", and in LinkedIn previews. It is always shown in full on the front page, never cut, whatever its length. |
| `cover` | no | The main photo. Shown at the top of the article, in the dark photo panel of the front page when the article is the lead, as a thumbnail in the departures board and archive, and in the LinkedIn preview image. Delete the whole block if you do not use one. `alt`, `credit` and `licence` are required when it is there; `caption` is optional. |
| `sources` | no | Your references. `type` is `primary` (official documents, data, filings) or `secondary` (press, analysis). Shown at the end of the article. |
| `aiUse` | yes | The text of the "Methodology and AI use" box at the end of the article. |
| `draft` | no | `true` hides the article from the public site. `false` publishes it. |

Tip: text containing a colon `:` or quotes must stay inside the double quotes `"..."`.
To put a double quote inside, use the typographic one (“ ” or « ») or write `\"`.

The **flight time** (reading time) and the **flight number** (for example `DEF 004`)
are calculated automatically.

---

## 4. Writing: text, headings, notes

Articles are written in **Markdown**, plain text with a few signs:

```markdown
A normal paragraph. Leave an empty line between paragraphs.

## A section heading

### A sub-heading

*italic*, **bold**, [a link](https://example.com)

- a bullet point
- another one

1. a numbered point
2. another one

> A quotation from someone else, set as an indented block.

A sentence with a footnote.[^1]

[^1]: The text of the footnote, shown at the end.
```

Tables:

```markdown
| Aircraft | Seats |
| --- | --- |
| A | 150 |
```

---

## 5. Components: figures, pull quotes, callouts, timeline

Components only work in files ending in **`.mdx`** (not `.md`). Rename the file if needed.
No import line is needed: just write them in the text.

**Figure** (an image with caption, credit and licence):

```mdx
<Figure
  src="my-article/hangar.jpg"
  alt="What the image shows"
  caption="Your caption"
  credit="Name of the author"
  licence="CC BY-SA 4.0"
  sourceUrl="https://commons.wikimedia.org/wiki/File:..."
/>
```

`src` is the path inside `src/assets/`. Add `wide` to let a figure run wider than the text, or `size="small"` for a smaller, centred one.

Two figures side by side:

```mdx
<FigureRow>
  <Figure src="..." alt="..." credit="..." licence="..." />
  <Figure src="..." alt="..." credit="..." licence="..." />
</FigureRow>
```

**Pull quote** (repeats a line from your article in large type):

```mdx
<PullQuote>The line you want to highlight.</PullQuote>
```

**Callout** (a box for side information). `type` is `note`, `context` or `data`:

```mdx
<Callout type="data" title="Key figures">
Your text, with **Markdown** if you like.
</Callout>
```

**Aircraft timeline** (silhouettes on a shared scale; hover, tap or Tab shows a note).
Put the data in `src/data/timelines/my-timeline.json`:

```json
{
  "items": [
    { "name": "Aircraft name", "year": 1970, "length": 70.7, "wingspan": 59.6, "note": "Your short note." }
  ]
}
```

Lengths are in metres. Then in the article:

```mdx
<AircraftTimeline data="my-timeline" caption="Your caption" />
```

**Sources** and the **AI box** are added automatically at the end of every article from the header.

In `.mdx` files, the characters `<` and `{` have a special meaning. If your text contains them
(for example "<5 %"), write `\<` and `\{`. They display normally.

---

## 6. Images and licences

**Only use images you are allowed to use**, and always credit them.

Good free sources: Wikimedia Commons, NASA, ESA, official press kits (check their terms), your own photos.
Do not use manufacturer logos (Airbus, Boeing...) or the ESSEC logo.

1. Put the image in `src/assets/`, ideally in a folder named after the article.
2. Use it as a `cover` in the header, or with `<Figure>` in an `.mdx` file.
3. Give `alt`, `credit` and `licence`. The build stops if one is missing.

Accepted values for `licence`:

`CC0`, `Public domain`, `CC BY 2.0`, `CC BY 3.0`, `CC BY 4.0`, `CC BY-SA 2.0`, `CC BY-SA 3.0`,
`CC BY-SA 4.0`, `Pixabay Content License`, `Wikimedia Commons`, `AI-generated`, `Own work`, `Used with permission`, `Other`.

For a photo from Wikimedia Commons, you can write `credit="Wikimedia Commons" licence="Wikimedia Commons"`:
only "Wikimedia Commons" is shown under the photo. Note that most Commons licences (CC BY, CC BY-SA) ask for the
photographer's name; adding it in `credit` (for example `credit="Jane Doe / Wikimedia Commons"`) is the safest option.

For `AI-generated`, put the tool in `credit` (for example `credit="Generated with Gemini"`).

While you collect credits, a draft article may use `credit="TO FILL" licence="TO FILL"`:
the preview (`npm run dev`) shows a red "Credit missing" tag, and publishing is refused until it is filled in.

With `Other`, also add `licenceUrl: "https://..."` pointing to the licence terms.

Plain Markdown images (`![...](...)`) and `<img>` tags are refused, because they cannot show a credit.

---

## 7. Translations

Each language version is its own file. To link them, add `translationOf` to **one** of the two files,
with the other file's name:

```yaml
# in src/content/articles/export-rafale.md (French)
lang: fr
translationOf: rafale-exports
```

The site then shows a "Read in English / Lire en français" button on both, and tells search
engines that they are the same article. They also share the same flight number.

The front page of each language lists every article once: in that language if a translation exists,
otherwise in its original language, marked FR or EN.

---

## 8. About page, contact details and CV

- **Bio:** edit `src/content/pages/about-fr.md` and `src/content/pages/about-en.md` and replace the `[...]` placeholder with your text.
- **Contact details** (LinkedIn, email) are in `src/site.config.ts`, under `contact`. They appear on the About page
  and in the footer. A phone number is optional: uncomment the `phone` line there to show it on the About page.
- **CV:** put your CV as one PDF file in `src/assets/cv/` (for example `CV-Alexandre-Chanoux.pdf`).
  As soon as the file is there, the About page shows the CV as an image (one per page, readable without
  downloading, with a "View full size" link) and a "Download my CV" button. The image is made from the PDF
  automatically at each build, so to update the CV you only replace the PDF. Keep a single PDF in that folder.

---

### Hide the site while it is not ready

In `src/site.config.ts`, `comingSoon: true` publishes only a "Site en préparation / Coming soon" page,
at every address, hidden from search engines. Set it to `comingSoon: false` and commit to publish the full site.
Note: the GitHub repository itself stays public, so the texts can still be read on github.com.

---

## 9. First deployment on GitHub Pages (once)

Do these steps in this order.

**A. Create your GitHub account**

1. Go to https://github.com/signup and create an account.
2. Choose your **username** carefully: it becomes part of the site address,
   `https://USERNAME.github.io`. A professional name works best on LinkedIn.

**B. Create the repository**

1. On github.com, click **+** (top right) > **New repository**.
2. **Repository name:** exactly `USERNAME.github.io` (with your username).
   This gives the short address `https://USERNAME.github.io`.
   (Any other name also works, but the address becomes `https://USERNAME.github.io/NAME`.)
3. Choose **Public**. GitHub Pages is free for public repositories.
4. Leave "Add a README", ".gitignore" and "license" **unticked**: the repository must start empty.
5. Click **Create repository**.

**C. Tell GitHub to publish with GitHub Actions**

1. In the repository, click **Settings** (top bar).
2. In the left menu, under "Code and automation", click **Pages**.
3. Under "Build and deployment" > **Source**, choose **GitHub Actions**.

**D. Put the site's files in the repository**

Either push them from your computer (section 10), or let Claude push them for you.

**E. Watch the first build**

1. Click the **Actions** tab. A run called "Deploy to GitHub Pages" appears.
2. Wait for the green tick (about two minutes).
3. Open `https://USERNAME.github.io`. The root address sends visitors to the French front page.

If the first run failed because step C was done after the push: open the failed run and click
**Re-run all jobs**.

**F. Check the LinkedIn preview (optional)**

Paste an article link into https://www.linkedin.com/post-inspector/ to see the preview card,
with the share image made for that article.

From now on, every change you commit to the `main` branch is published automatically.

---

## 10. Working on your computer (optional)

This lets you preview articles before publishing.

**Install once:**

1. **Node.js** version 22 or later: https://nodejs.org (the "LTS" button).
2. **GitHub Desktop**: https://desktop.github.com. Sign in with your GitHub account.
3. In GitHub Desktop: **File** > **Clone repository**, choose your site.
4. Open a terminal in that folder (GitHub Desktop: **Repository** > **Open in Terminal** or **Open in Command Prompt**) and run, once:

```bash
npm install
```

**Every time:**

| Command | What it does |
| --- | --- |
| `npm run dev` | starts a preview at http://localhost:4321, updated as you save. Drafts are visible here. Stop it with Ctrl+C. |
| `npm run new-article` | asks a few questions and creates a new article file with its header |
| `npm run new-article -- --docx "file.docx"` | same, and converts a Word file into the body (see `docs/docx-to-markdown.md`) |
| `npm run build` | builds the final site into `dist/`, with all the checks. Useful to test before publishing. |
| `npm run check` | runs the checks only |

To publish: in GitHub Desktop, write a short summary (e.g. "New article on engine supply"),
click **Commit to main**, then **Push origin**.

---

## 11. When the build fails

You will see a red cross in the **Actions** tab, and GitHub may send you an email.
The site stays online with the previous version.

1. Click the failed run, then the **build** job.
2. Open the step with the red cross (usually "Check content and build the site").
3. Read the message. The site's own messages are written to be clear, for example:
   - `still contains "TO FILL"`: complete the header or set `draft: true`.
   - `[image rights] ... missing credit`: add the missing field to the image.
   - `Markdown image found`: replace it with `<Figure>` in an `.mdx` file.
   - `translationOf: "x" does not match any file`: check the spelling of the file name.
   - `segment: Invalid option`: use one of the allowed values (section 3).
   - In `.mdx` files, `Could not parse expression` or `Unexpected character`: a `<` or `{` in your text needs a `\` in front.
4. Fix the file and commit again.

---

## 12. Changing the name, colours or interface text

| What | Where |
| --- | --- |
| Site name, author, masthead station code, contact details | `src/site.config.ts` |
| Colours, fonts, sizes (day and night) | `src/styles/tokens.css` |
| Interface words in French and English (menus, labels) | `src/i18n/ui.ts` |
| Favicon | `public/favicon.svg` |

---

## 13. Moving to Cloudflare Pages (optional)

The site works the same on Cloudflare Pages (also free).

1. On https://dash.cloudflare.com: **Workers & Pages** > **Create** > **Pages** > **Connect to Git**, pick the repository.
2. Build command: `npm run build`. Build output directory: `dist`.
3. Environment variables: `SITE_URL` = your Cloudflare address (e.g. `https://flight-log.pages.dev`),
   `BASE_PATH` = `/`, `NODE_VERSION` = `22`.
4. Save and deploy.

---

## Technical notes (for a developer helping you)

- Astro 7 static output, TypeScript, content collections (`src/content.config.ts`), MDX, plain CSS with custom properties.
- French spacing: `src/lib/typography.mjs` (rehype plugin, display only). Smart punctuation is disabled so the author's characters are kept.
- Content rules: `scripts/check-content.mjs` (runs before every build) and the Zod schema; image rights also enforced in `src/components/mdx/Figure.astro`.
- Share images: `src/pages/og/[lang]/[slug].png.ts` with satori and resvg, at build time.
- `SITE_URL` and `BASE_PATH` come from `actions/configure-pages` in `.github/workflows/deploy.yml`.
