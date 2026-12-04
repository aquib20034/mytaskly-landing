import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/config";
import { guides, posts } from "@/lib/editorial";
import { comparisons } from "@/lib/compare";

const SITE_LAST_UPDATED = "2026-12-04";

const paths = [
  "",
  "/product",
  "/projects",
  "/crm",
  "/hr",
  "/chat",
  "/savings",
  "/pricing",
  "/faq",
  "/learn",
  "/blog",
  ...posts.map((post) => `/blog/${post.slug}`),
  ...guides.map((guide) => `/learn/${guide.slug}`),
  ...comparisons.map((item) => `/compare/${item.slug}`),
  "/changelog",
  "/contact",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  // A fixed date per deploy-time constant avoids telling Google every page changed on every crawl.
  const lastModified = new Date(SITE_LAST_UPDATED);
  return paths.map((path) => ({
    url: `${SITE_URL}${path || "/"}`,
    lastModified,
    changeFrequency: path === "" || path === "/changelog" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "/pricing" || path === "/product" ? 0.9 : 0.7,
  }));
}
