import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://mon-enfant.vercel.app/" },
    { url: "https://mon-enfant.vercel.app/conditions" },
    { url: "https://mon-enfant.vercel.app/confidentialite" },
    { url: "https://mon-enfant.vercel.app/mentions-legales" },
  ];
}
