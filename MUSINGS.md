# Publishing Musings

Musings live at [aarontabi.com/musings/](https://aarontabi.com/musings/). Each musing is a Markdown file in `content/musings/`, and its images go in `musings/images/`. GitHub Actions turns them into static pages whenever `main` changes, usually within two minutes.

## Setup

Pages CMS is connected to `a-adomako/aa-website` (set up November 2026). Sign in at [app.pagescms.org](https://app.pagescms.org) with GitHub and open the repository to see the **Musings** collection. Its fields come from `.pages.yml`; edit that file to add or change fields.

## Write and publish

1. In Pages CMS, open **Musings** and choose **Add an entry**.
2. Fill in **Title**, **Description**, **Publication date** and **Content**. Category, subtitle, social image and LinkedIn post URL are optional.
3. Leave **Status** as **Draft** while you work. Saving a draft commits it to GitHub, but it never appears on the website, in the sitemap or in the RSS feed.
4. When it's ready, set **Status** to **Published** and save. The site rebuilds and the musing goes live at `aarontabi.com/musings/<file-name>/`.

The URL comes from the file name, which Pages CMS creates from the title. If you rename the file or set **URL slug** after publishing, old links break, so don't.

**Images:** upload them in the editor. They are stored in `musings/images/`, resized into web-friendly versions at build time, and lazy-loaded. Give every image a description, which becomes its alt text; switch the editor to **Source** mode to check it reads `![your description](/musings/images/file.jpg)`.

## Preview

Pages CMS has no rendered preview. Its editor shows your formatting, and drafts stay private until published. To see the real page before publishing, preview locally:

```bash
cd outputs/aa-website
npm install        # first time only
npm run preview    # opens http://localhost:8080/musings/
```

Preview also shows drafts and any test musings (`sample: true`), each with a banner. Nothing in preview is published.

If preview prints "Image resizing is off", your Node install can't load the image library. Pages still build with the original images. Running it with Homebrew's Node (`/opt/homebrew/bin/node`) avoids this on this Mac.

## Chapters and back to top

Each `##` heading in a musing becomes a chapter. When a musing has three or more, a rail of short lines appears beside the article, one line per chapter, with the chapter being read highlighted. On a computer, hovering it shows the chapter names and clicking one jumps there. On a phone or tablet the lines sit on the right edge: drag a thumb up and down them to flick through chapters, with the page following and a bubble showing each chapter's name, or tap a line to jump straight there. Either way the address bar updates, so a chapter can be linked directly. Use the editor's heading style for section titles, not bold text, or they won't appear. `###` subheadings are not listed.

A back-to-top button appears once a reader reaches the end of the article.

## Edit or unpublish

- **Edit:** change it in Pages CMS and save. Set **Last updated** for meaningful revisions.
- **Unpublish:** set **Status** back to **Draft** and save. The page disappears on the next build.
- **Delete:** delete the entry in Pages CMS. Its images stay in `musings/images/` until you remove them.

## Sharing on LinkedIn

Open [aarontabi.com/musings/links/](https://aarontabi.com/musings/links/) for a ready-made tracked link for each published musing. It adds `utm_source=linkedin&utm_medium=social&utm_campaign=<slug>`, so Umami and GA4 credit the visit to your post. The page itself is unlisted and not indexed. The canonical URL never includes the tracking parameters.

The **Share → LinkedIn** button on each musing uses `utm_medium=share`, so readers' shares are counted separately from your own posts.

## What gets measured

Umami and GA4 record page views, referrers (including LinkedIn and search engines) and UTM campaigns automatically. The site adds these events, each tagged with the musing's slug:

| Event | When it fires |
|---|---|
| `musing_scroll` | The reader scrolls halfway through the article |
| `musing_read` | The reader reaches the end and has spent at least 40% of the estimated reading time on the page (minimum 20 seconds) |
| `musing_share` | A share button is used (`method`: `linkedin` or `copy`) |
| `musing_related_click` | A "More musings" link is clicked |
| `musing_cta_click` | "See my projects", "Get in touch" or "Join the discussion on LinkedIn" is clicked |
| `musing_chapter_click` | A chapter is chosen in the side chapter rail (`chapter`: its number, from 1; `method`: `click`, or `scrub` for a drag on a touch screen, counted once where the finger lifts) |
| `musing_back_to_top` | The back-to-top button is used |

There is no separate `musing_view` event, because both tools already count page views per URL.

## Sample content

The two sample musings were deleted in December 2026. To test a layout without publishing, add `sample: true` to a musing's frontmatter: it then appears only in local preview, never on the live site, even when its status is Published. `musings/images/sample-image.png` is left over from the samples and is unused, so it can be deleted.

## Content format

Musings are standard Markdown with YAML frontmatter, so they can move to Ghost, WordPress or another system later.

```yaml
title: "Building Systems That Actually Get Used"     # required
subtitle: "Optional line under the title"
description: "One or two sentences for listings and previews."   # required
status: draft            # draft | published
date: 2026-11-22         # publication date, required
updated: 2026-11-25      # optional
category: Engineering    # optional
slug: building-systems   # optional; defaults to the file name
image: /musings/images/preview.png   # optional social preview, 1200×630
image_alt: "Description of the preview image"
linkedin_url: https://www.linkedin.com/posts/...   # optional
```
