# Converting a Word file (.docx) to an article

This is optional. You can always paste your text into a new article file by hand instead.

The conversion uses **pandoc**, a free tool that you install once on your computer.
The site never changes your words: pandoc copies the text, and you check the result yourself.

## 1. Install pandoc (once)

- **Windows:** download the `.msi` installer from https://pandoc.org/installing.html and run it.
- **Mac:** download the `.pkg` installer from the same page and run it.

To check that it works, open a terminal (Mac: Terminal; Windows: PowerShell) and type:

```bash
pandoc --version
```

You should see a version number.

## 2. Convert, the easy way

In the project folder, run:

```bash
npm run new-article -- --docx "path/to/My article.docx"
```

(Tip: you can drag the Word file into the terminal window to paste its path.)

The script asks for the title, language, segment and format, then creates
`src/content/articles/<name>.md` with the header filled in and your Word text underneath.
The new article is a **draft**, so nothing is published yet.

## 3. Convert, the manual way

If you prefer to run pandoc yourself:

```bash
pandoc "My article.docx" -f docx -t gfm --wrap=none --extract-media=src/assets/my-article -o body.md
```

What each part does:

| Part | Meaning |
| --- | --- |
| `-f docx -t gfm` | read Word, write Markdown |
| `--wrap=none` | keep each paragraph on one line, as in Word |
| `--extract-media=...` | save the images from the Word file into that folder |
| `-o body.md` | the output file |

Then copy the content of `body.md` under the header of a file created with `npm run new-article`.

## 4. Check by hand (always)

Open the new file and compare it with your Word document:

- **Title:** if the Word file starts with the title, delete that first line. The title already comes from the header.
- **Headings:** `## ` is a section heading, `### ` a sub-heading.
- **Italics and bold:** `*italic*`, `**bold**`.
- **Footnotes:** they become `[^1]` in the text and `[^1]: ...` at the end. They display as numbered notes.
- **Tables:** simple tables convert well. Complex ones (merged cells) may need simplifying.
- **Quotes and apostrophes:** pandoc keeps « », ’ and no-break spaces exactly as in Word.
- **Images:** they appear as `![...](...)` lines. The build refuses those, because they cannot carry a credit
  and a licence. Rename the file from `.md` to `.mdx`, delete the `![...](...)` line and add a `<Figure>`
  instead (see the README, section "Images").

Then fill in every `TO FILL` in the header, set `draft: false`, and publish.
