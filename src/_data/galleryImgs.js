import { makeImage } from "../../lib/img.js";
import gallery from "./gallery.json" with { type: "json" };
export default async () => Promise.all(gallery.map(async (g) => ({
  ...g, img: await makeImage(g.thumb, [400, 700]).catch(() => null),
})));
