import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/parent",
        "/dashboard",
        "/patients",
        "/admin",
        "/account",
        "/provisional",
        "/share",
        "/verification",
      ],
    },
    sitemap: "https://mon-enfant.vercel.app/sitemap.xml",
  };
}
