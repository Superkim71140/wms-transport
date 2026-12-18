import { MetadataRoute } from "next";
import { siteConfig } from "@/lib/seo/site-config";

const PRIVATE_PATHS = [
  "/api/",
  "/dashboard/",
  "/preview/",
  "/seo-monitor",
  "/seo-monitor/",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: PRIVATE_PATHS,
      },
      {
        userAgent: [
          "OAI-SearchBot",
          "PerplexityBot",
          "Google-Extended",
          "GPTBot",
          "ClaudeBot",
          "Claude-SearchBot",
        ],
        allow: "/",
        disallow: PRIVATE_PATHS,
      },
    ],
    sitemap: `${siteConfig.baseUrl}/sitemap.xml`,
  };
}
