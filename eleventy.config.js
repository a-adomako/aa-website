// Builds aarontabi.com into _site/.
// Existing pages (root *.html, css, js, assets) are copied unchanged.
// Only the Musings section is generated: Markdown in content/musings/ becomes /musings/<slug>/.
import { feedPlugin } from "@11ty/eleventy-plugin-rss";

// Image resizing needs the native "sharp" module. GitHub Actions must have it, so a failure there stops the build.
// Locally, some Node installs can't load it; preview then falls back to lazy-loaded original images.
let eleventyImageTransformPlugin = null;
try {
    ({ eleventyImageTransformPlugin } = await import("@11ty/eleventy-img"));
} catch (error) {
    if (process.env.CI) throw error;
    console.warn("[musings] Image resizing is off: sharp could not load in this Node install. Pages still build.");
}

// MUSINGS_PREVIEW=1 (npm run preview) also renders drafts and sample musings, with a visible banner.
const PREVIEW = process.env.MUSINGS_PREVIEW === "1";

export function isPublic(data) {
    return data.status === "published" && !data.sample;
}

function toDate(value) {
    if (!value) return null;
    if (value instanceof Date) return value;
    const date = new Date(String(value).length === 10 ? `${value}T00:00:00Z` : value);
    return isNaN(date) ? null : date;
}

function plainText(input) {
    return String(input || "")
        .replace(/^---[\s\S]*?---/, "")      // frontmatter
        .replace(/!\[[^\]]*\]\([^)]*\)/g, "") // markdown images
        .replace(/\]\([^)]*\)/g, "]")         // markdown link targets
        .replace(/<[^>]+>/g, " ")             // html tags
        .replace(/[#>*_`~\-[\]|]/g, " ");
}

export default function (eleventyConfig) {
    eleventyConfig.setTemplateFormats(["md", "njk"]);
    eleventyConfig.ignores.add("*.md");          // README and the publishing guide stay out of the site
    eleventyConfig.ignores.add("_site/**");
    eleventyConfig.ignores.add("supabase/**");    // the fit-chat backend is deployed to Supabase, not the site

    // Existing site, copied as-is.
    ["*.html", "CNAME", "robots.txt", "css", "js", "assets", "musings/images"].forEach(path =>
        eleventyConfig.addPassthroughCopy(path));

    eleventyConfig.addGlobalData("preview", PREVIEW);

    eleventyConfig.addCollection("musings", api =>
        api.getFilteredByGlob("content/musings/*.md")
            .filter(item => PREVIEW || isPublic(item.data))
            .sort((a, b) => b.date - a.date));

    eleventyConfig.amendLibrary("md", md => md.set({ typographer: true, linkify: true }));

    eleventyConfig.addFilter("isoDate", value => {
        const date = toDate(value);
        return date ? date.toISOString().slice(0, 10) : "";
    });
    eleventyConfig.addFilter("readableDate", value => {
        const date = toDate(value);
        return date ? date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }) : "";
    });
    eleventyConfig.addFilter("readingTime", input => {
        const words = plainText(input).split(/\s+/).filter(Boolean).length;
        return Math.max(1, Math.round(words / 230));
    });
    eleventyConfig.addFilter("byYear", items => {
        const groups = [];
        for (const item of items) {
            const year = item.date.getUTCFullYear();
            const last = groups[groups.length - 1];
            if (last && last.year === year) last.items.push(item);
            else groups.push({ year, items: [item] });
        }
        return groups;
    });
    // Up to three other musings: same category first, then most recent.
    eleventyConfig.addFilter("related", (items, page, category) => {
        return (items || [])
            .filter(item => item.url !== page.url)
            .map(item => ({ item, score: category && item.data.category === category ? 1 : 0 }))
            .sort((a, b) => b.score - a.score || b.item.date - a.item.date)
            .slice(0, 3)
            .map(entry => entry.item);
    });
    eleventyConfig.addFilter("jsonLd", value => JSON.stringify(value).replace(/</g, "\\u003c"));

    if (eleventyImageTransformPlugin) {
        eleventyConfig.addPlugin(eleventyImageTransformPlugin, {
            formats: ["webp", "auto"],
            widths: [680, 1360, "auto"],
            urlPath: "/musings/img/",
            outputDir: "_site/musings/img/",
            htmlOptions: {
                imgAttributes: {
                    loading: "lazy",
                    decoding: "async",
                    sizes: "(min-width: 744px) 680px, calc(100vw - 2.5rem)",
                },
            },
        });
    } else {
        eleventyConfig.amendLibrary("md", md => {
            const render = md.renderer.rules.image;
            md.renderer.rules.image = (tokens, idx, options, env, self) => {
                tokens[idx].attrSet("loading", "lazy");
                tokens[idx].attrSet("decoding", "async");
                return render(tokens, idx, options, env, self);
            };
        });
    }

    eleventyConfig.addPlugin(feedPlugin, {
        type: "rss",
        outputPath: "/musings/feed.xml",
        collection: { name: "musings", limit: 20 },
        metadata: {
            language: "en",
            title: "Musings — Aaron Tabi",
            subtitle: "Writing by Aaron Tabi.",
            base: "https://aarontabi.com/",
            author: { name: "Aaron Tabi" },
        },
    });
}
