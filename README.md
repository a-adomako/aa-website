# aa-website

Personal site for Aaron Tabi — [aarontabi.com](https://aarontabi.com). Static HTML/CSS/JS, deployed on GitHub Pages from `main`.

## Editing

- **Projects** — edit `js/projects.js`. Each entry drives both its card on the Projects tab and its detail page at `project.html?p=<slug>`. To log new progress on a project, append `{ date, note }` to its `updates` array and push.
- **Case studies** — standalone pages such as `creator-discovery-platform.html`, styled by `css/case-study.css`. Set `page` on a project in `js/projects.js` to link its Projects entry there.
- **Copy & layout** — `index.html` and `css/styles.css`.
- **Social preview image** — `assets/og-image.png` (1200×630), referenced from the meta tags in `index.html`.

## Musings

Writing lives in `content/musings/` as Markdown and is published through Pages CMS. See [MUSINGS.md](MUSINGS.md) for how to write, preview, publish and unpublish.

## Build and deploy

The site is built with [Eleventy](https://www.11ty.dev/) by `.github/workflows/deploy.yml` on every push to `main`, then deployed to GitHub Pages. Existing pages, `css/`, `js/` and `assets/` are copied unchanged; only Musings pages, the sitemap and the RSS feed are generated.

```bash
npm install
npm run build     # outputs _site/
npm start         # local server at http://localhost:8080
```
