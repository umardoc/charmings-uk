import { makeImage } from "../../lib/img.js";
import site from "./site.json" with { type: "json" };
export default async () => Promise.all(site.slides.map(async (s) => ({
  ...s,
  img: await makeImage(s.src, [640, 1100, 1600]),
  blur: (await makeImage(s.src, [48])).webp,
})));
