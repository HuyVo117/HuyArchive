import type { MetadataRoute } from "next";
import { getSiteOrigin } from "@/lib/seo";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const origin = getSiteOrigin();
  return origin ? { rules: { userAgent: "*", allow: "/" }, sitemap: `${origin}/sitemap.xml` } : { rules: { userAgent: "*", disallow: "/" } };
}
