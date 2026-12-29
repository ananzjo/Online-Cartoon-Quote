# Packora

Original carton-quote website for Jordan and Palestine. Design a box, preview it in 3D, and send a quote request. Arabic copy uses local Levantine wording.

This project is **not** a copy of any existing factory site. Brand, copy, layout, and contact details are original placeholders.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Publish with GitHub Pages

In the repository's **Settings → Pages**, select **GitHub Actions** as the source.
Pushes to `master` then build and deploy the site to
`https://ananzjo.github.io/Online-Cartoon-Quote/`. GitHub Pages availability
for private repositories depends on your GitHub plan.

To test the Pages build locally, run `GITHUB_PAGES=true npm run build`. The
static output is written to `out`.

## What to replace before launch

- Phone, WhatsApp, and email in `src/lib/site.ts`
- Demo minimums and city
- Factory address and real product photos if you have them
