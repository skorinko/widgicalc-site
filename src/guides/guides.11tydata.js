// Guides are written in English first (Markdown). Each one is an Article with breadcrumbs and, when it has
// faqItems, an FAQPage.
export default {
  schema: ["article", "faq"],
  tags: ["guide"],
  eleventyComputed: {
    permalink: (d) => (d.page.fileSlug === "guides" ? "/guides/" : `/guides/${d.page.fileSlug}/`),
    pageKey: (d) => (d.page.fileSlug === "guides" ? "guides" : `guide-${d.page.fileSlug}`),
    crumbs: (d) => (d.page.fileSlug === "guides" ? [{ name: "Guides" }] : [{ name: "Guides", url: "/guides/" }, { name: d.short || d.title }]),
  },
};
