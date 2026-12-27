import type { MetadataRoute } from "next";
import { siteUrl } from "./seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/about",
    "/services",
    "/stories/more-than-a-promotion",
    "/ai-policy",
    "/user-terms",
  ].map(path => ({ url: siteUrl + path }));
}
