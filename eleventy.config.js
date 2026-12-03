export default function (eleventyConfig) {
  // Photos, audio and video keep their old WordPress addresses so old links still work.
  eleventyConfig.addPassthroughCopy({ "src/wp-content": "wp-content" });
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/js");
  eleventyConfig.addPassthroughCopy({ "src/static": "/" });
  eleventyConfig.ignores.add("src/drafts/**");

  eleventyConfig.addCollection("posts", (api) =>
    api.getFilteredByGlob("src/posts/*.html").sort((a, b) => b.date - a.date)
  );

  eleventyConfig.addCollection("categories", (api) => {
    const map = new Map();
    for (const p of api.getFilteredByGlob("src/posts/*.html").sort((a, b) => b.date - a.date)) {
      for (const c of p.data.categories || []) {
        if (!map.has(c.slug)) map.set(c.slug, { slug: c.slug, name: c.name, posts: [] });
        map.get(c.slug).posts.push(p);
      }
    }
    return [...map.values()];
  });

  eleventyConfig.addCollection("authors", (api) => {
    const map = new Map();
    for (const p of api.getFilteredByGlob("src/posts/*.html").sort((a, b) => b.date - a.date)) {
      const s = p.data.authorSlug;
      if (!map.has(s)) map.set(s, { slug: s, name: p.data.author, posts: [] });
      map.get(s).posts.push(p);
    }
    return [...map.values()].sort((a, b) => b.posts.length - a.posts.length);
  });

  eleventyConfig.addFilter("inCategory", (posts, slug) =>
    posts.filter((p) => (p.data.categories || []).some((c) => c.slug === slug))
  );
  eleventyConfig.addFilter("byAuthor", (posts, slug) => posts.filter((p) => p.data.authorSlug === slug));
  eleventyConfig.addFilter("limit", (arr, n) => arr.slice(0, n));
  eleventyConfig.addFilter("readableDate", (d) =>
    new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })
  );
  eleventyConfig.addFilter("year", (d) => new Date(d).getFullYear());
  eleventyConfig.addFilter("isoDate", (d) => new Date(d).toISOString().slice(0, 10));

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    htmlTemplateEngine: false, // post bodies are plain HTML, never templates
    markdownTemplateEngine: "njk",
  };
}
