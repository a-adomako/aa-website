# aa-website

Personal site for Aaron Tabi — [aarontabi.com](https://aarontabi.com). Static HTML/CSS/JS plus the Eleventy-built Musings section. Every push to `main` runs `.github/workflows/deploy.yml`, which builds `_site/` and deploys it to GitHub Pages (Pages source: GitHub Actions). Pushing alone is not enough if that workflow fails; check the Actions tab.

## Editing

- **Projects** — edit `js/projects.js`. Each entry drives both its card on the Projects tab and its detail page at `project.html?p=<slug>`. To log new progress on a project, append `{ date, note }` to its `updates` array and push.
- **Role picker** — edit `js/roles.js`. The "Or browse my work by role" block under the chat on Home shows each role's pitch, three proof numbers and the projects listed by slug. Each role's call to action opens the contact form, and the chosen role is sent with the message. Keep client names out.
- **"Ask me anything" chat** — the "Ask me anything." line in the Home hero opens a blurred overlay where visitors type questions (`js/fit-chat.js`; the drifting example questions are the `EXAMPLES` list at its top). It calls the `fit-chat` Supabase Edge Function in `supabase/functions/fit-chat/`, which answers with OpenAI from `knowledge.md` and logs every question and answer to the `fit_chat_logs` table (date, conversation, question, answer, whether it could answer). To change what it knows, edit `knowledge.md` (public: no client or colleague names), then run `node supabase/scripts/build-knowledge.mjs && supabase functions deploy fit-chat --no-verify-jwt`. The OpenAI key lives only in the project's Edge Function secrets as `OPENAI_API_KEY`. Read the log in the Supabase table editor; `answered = false` rows are questions it had no information for.
- **Case studies** — standalone pages such as `creator-discovery-platform.html`, styled by `css/case-study.css`. Set `page` on a project in `js/projects.js` to link its Projects entry there.
- **Copy & layout** — `index.html` and `css/styles.css`.
- **Social preview image** — `assets/og-image.png` (1200×630), referenced from the meta tags in `index.html`.

## Musings

Writing lives in `content/musings/` as Markdown and is published through Pages CMS. See [MUSINGS.md](MUSINGS.md) for how to write, preview, publish and unpublish.

The article page is `_includes/musing.njk` (inside `_includes/musings-base.njk`), styled by `css/musings.css`. `js/musings.js` adds the share buttons, the reading events, the chapter rail (one line per `##` heading, shown when there are three or more; hover to see names with a mouse, drag along it to scrub through chapters on touch screens) and the back-to-top button. After changing either file, bump its `?v=` number in `musings-base.njk` so browsers fetch the new copy.

Don't use a `<nav>` element inside a page: `styles.css` styles every `nav` as the fixed site header. The chapter rail is a `div` with `role="navigation"` for that reason.

## Build and deploy

The site is built with [Eleventy](https://www.11ty.dev/) by `.github/workflows/deploy.yml` on every push to `main`, then deployed to GitHub Pages. Existing pages, `css/`, `js/` and `assets/` are copied unchanged; only Musings pages, the sitemap and the RSS feed are generated.

```bash
npm install
npm run build     # outputs _site/
npm start         # local server at http://localhost:8080
```

On this Mac, run these with Homebrew's Node (`/opt/homebrew/bin/node`). Another Node install on the PATH can't load the image library, which turns image resizing off.
