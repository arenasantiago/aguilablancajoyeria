import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://aguilablancajoyeria.store";

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/api", "/checkout", "/carrito", "/pedido"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
