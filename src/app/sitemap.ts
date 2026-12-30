import type { MetadataRoute } from "next";
import { products, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/about", "/products", "/contact", ...products.map((p) => `/products/${p.slug}`)];
  return paths.map((path) => ({ url: site.url + path }));
}
