# Gymi Mathe (study-maths)

A study web app for maths at Swiss Gymnasien (St. Gallen, Zurich, IB Analysis & Approaches). Works on laptop and phone.

- **Lernpfad**: pick curriculum and school year, see the topics in prerequisite order, plus extras other schools teach that year.
- **17 interactive lessons** with endless practice and step-by-step solutions, covering all of St. Gallen year 2 plus the year-1 basics (Funktionsbegriff, lineare Gleichungen, Gleichungssysteme) and Quadriken.
- **Curricula**: St. Gallen (cantonal), Zurich (MNG Rämibühl, Kantonsschule Zürich Nord, Kantonsschule Zürcher Unterland) and IB AA.
- **Lücke finden**: checks the prerequisites of a topic one by one to find the earliest real gap.
- German by default with an English switch; light/dark theme follows the system, with a manual override.
- Progress is stored only in the student's browser.

## Structure

No build step: plain ES modules served as static files.

- `public/index.html`: page shell and styles
- `public/js/data.js`: topics, prerequisites, English names, per-school Zurich years
- `public/js/core.js`: shared helpers (state, i18n, number formatting, answer parser, coordinate plane)
- `public/js/app.js`: rendering, Lernpfad, Lücke finden, router
- `public/js/lessons/<ID>.js`: one file per lesson, exporting `widget(el)`, `gen()` and `text {de, en}`; register it in `lessons/index.js`

To test locally: `cd public && python3 -m http.server`, then open http://localhost:8000 (modules don't load from file://).
- `wrangler.jsonc`: Cloudflare Worker serving `public/` as static assets

## Deploy

Connect the repo in Cloudflare (Workers & Pages → Create → Import a repository). Every push to `main` deploys.

## Sources

Topic map based on the Lehrplan Gymnasium Kanton St. Gallen (Mathematik), the Lehrplan MNG Rämibühl Zürich, and the IB Mathematics: Analysis & Approaches subject brief. Explanations and exercises are original, not taken from school scripts.

Built with help from Claude (Anthropic).
