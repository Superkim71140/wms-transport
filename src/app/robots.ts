import { MetadataRoute } from "next";
import { siteConfig } from "@/lib/seo/site-config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/api/",
        "/dashboard/",
        "/preview/",
      ],
    },
    sitemap: `${siteConfig.baseUrl}/sitemap.xml`,
  };
}
