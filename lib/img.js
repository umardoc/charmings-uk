// Shared image helper: makes small, modern (WebP) copies of photos at build time.
import Image from "@11ty/eleventy-img";
import path from "node:path";

const opts = (widths, formats = ["webp", "jpeg"]) => ({
  widths, formats, outputDir: "_site/img/", urlPath: "/img/",
  sharpJpegOptions: { quality: 72, progressive: true }, sharpWebpOptions: { quality: 70 },
  filenameFormat: (id, src, width, format) => `${path.basename(src, path.extname(src)).slice(0, 40)}-${id.slice(0, 6)}-${width}.${format}`,
});

// src is a site path like /wp-content/uploads/2018/05/x.jpg
export async function makeImage(src, widths) {
  const file = path.join("src", src.startsWith("/hero/") ? "static" + src : src);
  const meta = await Image(file, opts(widths));
  const webp = meta.webp, jpeg = meta.jpeg;
  const big = jpeg[jpeg.length - 1];
  return {
    src: jpeg[0].url,
    webp: webp[0].url,
    webpSet: webp.map((m) => `${m.url} ${m.width}w`).join(", "),
    jpegSet: jpeg.map((m) => `${m.url} ${m.width}w`).join(", "),
    width: big.width, height: big.height,
  };
}
