import type { MetadataRoute } from "next";

// Menghasilkan aturan perayapan mesin pencari secara otomatis pada rute /robots.txt
export default function robots(): MetadataRoute.Robots {
  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ).replace(/\/$/, "");

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Melarang mesin pencari mengindeks ruang penulis dan halaman masuk
      disallow: ["/admin", "/login"],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
