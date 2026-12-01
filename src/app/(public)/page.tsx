import type { Metadata } from "next";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { formatDateIndonesian } from "@/lib/utils/blog";
import type { PostSummary } from "@/types/blog";

export const metadata: Metadata = {
  title: "Anais — Catatan & Tulisan Pribadi",
  description:
    "Kumpulan catatan seputar rekayasa perangkat lunak, produktivitas, pola pikir, dan hal-hal yang sedang dipelajari.",
};

// Halaman beranda publik (Server Component)
export default async function HomePage() {
  const supabase = await createClient();

  // Mengambil 5 tulisan terbaru yang sudah berstatus terbit
  const { data: posts } = await supabase
    .from("posts")
    .select(
      "id, title, slug, excerpt, topic, cover_image_url, reading_time_minutes, is_published, published_at, created_at, updated_at",
    )
    .eq("is_published", true)
    .order("published_at", { ascending: false })
    .limit(5)
    .returns<PostSummary[]>();

  const latestPosts = posts ?? [];

  return (
    <div className="space-y-12">
      {/* Pengantar singkat bergaya Bear Blog */}
      <section className="space-y-4 leading-relaxed text-neutral-700 dark:text-neutral-300">
        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
          Halo, saya Anais.
        </h1>
        <p>
          Ini adalah ruang catatan pribadi tempat saya mengurai pikiran tentang
          pengembangan web, sistem kerja, buku yang dibaca, dan proses belajar
          sehari-hari.
        </p>
        <p>
          Semua tulisan di sini disusun tanpa algoritma, tanpa iklan, dan tanpa
          pelacakan—hanya teks yang jujur dan terstruktur.
        </p>
      </section>

      {/* Daftar 5 tulisan terbaru */}
      <section aria-labelledby="latest-posts-heading" className="space-y-5">
        <div className="flex items-baseline justify-between">
          <h2
            id="latest-posts-heading"
            className="text-sm font-semibold uppercase tracking-wider text-neutral-500"
          >
            Tulisan Terbaru
          </h2>
          <Link
            href="/blog"
            className="text-xs text-neutral-500 underline-offset-4 hover:text-neutral-900 hover:underline dark:hover:text-neutral-100"
          >
            Lihat semua &rarr;
          </Link>
        </div>

        {latestPosts.length === 0 ? (
          <p className="text-sm text-neutral-500">
            Belum ada tulisan yang diterbitkan saat ini.
          </p>
        ) : (
          <ul className="space-y-4">
            {latestPosts.map((post) => (
              <li
                key={post.id}
                className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline sm:gap-4"
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className="font-medium underline-offset-4 hover:underline"
                >
                  {post.title}
                </Link>

                <div className="flex shrink-0 items-center gap-2 font-mono text-xs text-neutral-500">
                  <time dateTime={post.published_at ?? undefined}>
                    {formatDateIndonesian(post.published_at)}
                  </time>
                  <span>&middot;</span>
                  <span>{post.reading_time_minutes} mnt</span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
