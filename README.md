# NEET PYQ Solutions

Static site built with Astro. No database, no admin panel, no logins.

## Run it
    npm install
    npm run dev        # preview at http://localhost:4321
    npm run build      # builds the site + search index into dist/

## Add a question
Create a file in `src/content/questions/`, e.g. `2024-physics-my-question.md`.
Copy any existing file and change it. Frontmatter holds subject, chapter, year,
question, 4 options, answer (0=A, 1=B, 2=C, 3=D), concept, mistake.
The text below the `---` is the solution. Math works with `$...$`.
The file name becomes the URL: /neet/2024-physics-my-question/

## Before going live
1. Set your real domain in `astro.config.mjs` (`site`) and `public/robots.txt`.
2. Put your email on `src/pages/about.astro`; have `privacy.astro` reviewed.
3. Push to GitHub, connect to Cloudflare Pages (build command `npm run build`, output `dist`).
4. Add the site in Google Search Console and submit `/sitemap-index.xml`.
5. Replace the sample questions with real ones you have verified yourself.
6. Apply for AdSense once you have a good number of original pages. Replace the
   "Ad space" boxes with your AdSense code.

## Add many questions from a spreadsheet
1. Fill in a sheet using the columns in `questions-template.csv`
   (subject, chapter, year, question, option_a..option_d, answer as A/B/C/D,
   concept, solution, mistake, plus optional question_diagram, solution_diagram,
   diagram_alt, slug). Write the solution as a numbered list; math works with `$...$`.
2. Export it as CSV (File > Download > CSV in Google Sheets).
3. Run `npm run import -- yourfile.csv`. Rows with problems are listed by row number.
   Existing files are skipped unless you add `--overwrite`.

## Diagrams
Put the image (SVG, PNG or JPG) in `public/diagrams/` and write its file name in
`questionDiagram` (shown under the question) and/or `solutionDiagram` (shown at the top of
the solution). Add `diagramAlt` describing the picture: it helps accessibility and Google Images.
See `2023-physics-parallel-resistance.md` for an example.

## Layouts
Phones get a single column, large tap targets, subject chips, and a fixed
Previous / All / Next bar at the bottom. Laptops (900px and wider) get a filter sidebar
on the home page and a two-column question page: question on the left, solution on the right.
