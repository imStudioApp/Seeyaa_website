import type { MetadataRoute } from "next";
import { GUIDE_PATH, infoLinks, SITE_ROOT } from "./site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", GUIDE_PATH, ...infoLinks.map(({ href }) => href)];
  return paths.map((path) => ({ url: new URL(path === "/" ? "" : `${path.slice(1)}/`, SITE_ROOT).href }));
}
