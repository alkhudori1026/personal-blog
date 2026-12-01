import { createClient } from "@/lib/supabase/server";
import type { PostSummary } from "@/types/blog";

// Mengamankan karakter khusus agar tidak merusak struktur dokumen XML
function escapeXml(unsafe: string): string {
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

// Route Handler untuk menghasilkan umpan RSS 2.0 pada alamat /rss.xml
export async function GET() {
  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ).replace(/\/$/, "");

  const supabase = await createClient();

  // Mengambil 20 artikel terbit terbaru untuk dimasukkan ke dalam umpan RSS
  const { data: posts } = await supabase
    .from("posts")
    .select(
      "id, title, slug, excerpt, topic, cover_image_url, reading_time_minutes, is_published, published_at, created_at, updated_at",
    )
    .eq("is_published", true)
    .order("published_at", { ascending: false })
    .limit(20)
    .returns<PostSummary[]>();

  const publishedPosts = posts ?? [];

  const rssItemsXml = publishedPosts
    .map((post) => {
      const postUrl = `${siteUrl}/blog/${post.slug}`;
      // Standar RSS 2.0 mewajibkan format tanggal RFC-822 (toUTCString)
      const pubDate = new Date(
        post.published_at ?? post.created_at,
      ).toUTCString();
      const description = post.excerpt
        ? escapeXml(post.excerpt)
        : escapeXml(
            `Catatan bertopik ${post.topic} (${post.reading_time_minutes} menit baca).`,
          );

      return `
    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${postUrl}</link>
      <guid isPermaLink="true">${postUrl}</guid>
      <pubDate>${pubDate}</pubDate>
      <category>${escapeXml(post.topic)}</category>
      <description>${description}</description>
    </item>`;
    })
    .join("");

  const rssFeedXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Anais — Catatan &amp; Tulisan Pribadi</title>
    <link>${siteUrl}</link>
    <description>Kumpulan catatan seputar rekayasa perangkat lunak, produktivitas, dan pola pikir.</description>
    <language>id-ID</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${siteUrl}/rss.xml" rel="self" type="application/rss+xml" />
    ${rssItemsXml}
  </channel>
</rss>`;

  return new Response(rssFeedXml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "s-maxage=3600, stale-while-revalidate",
    },
  });
}
