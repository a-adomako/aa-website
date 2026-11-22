// Shared settings for every musing in content/musings/.
const PREVIEW = process.env.MUSINGS_PREVIEW === "1";

const visible = data => PREVIEW || (data.status === "published" && !data.sample);
const slugOf = data => data.slug || data.page.fileSlug;

export default {
    layout: "musing.njk",
    eleventyComputed: {
        // Drafts and samples are never written to the live site.
        permalink: data => (visible(data) ? `/musings/${slugOf(data)}/` : false),
        musingSlug: data => slugOf(data),
        metaTitle: data => `${data.title} — Aaron Tabi`,
        metaDescription: data => data.description,
        ogType: () => "article",
        ogImage: data => data.image || "",
        ogImageAlt: data => data.image_alt || "",
        noindex: data => !(data.status === "published" && !data.sample),
    },
};
