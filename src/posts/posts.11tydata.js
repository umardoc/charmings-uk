import { makeImage } from "../../lib/img.js";
export default {
  layout: "post.njk",
  eleventyComputed: {
    // small WebP/JPEG copy of the post's picture, for cards and the memory box
    thumb: async (data) => (data.image ? makeImage(data.image, [400, 700]).catch(() => null) : null),
  },
};
