import type { MetadataRoute } from "next";
import { serviceGroups, services } from "@/lib/site-content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://toprack.com.ph";
  const routes = ["", "/about", "/services", "/careers", "/contact"];
  const serviceRoutes = [
    ...serviceGroups.map(({ slug }) => `/services/${slug}`),
    ...services.map(({ slug }) => `/services/${slug}`),
  ];
  return [...routes, ...serviceRoutes].map((route) => ({ url: `${base}${route}` }));
}
