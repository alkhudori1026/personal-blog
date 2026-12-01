import type { Metadata } from "next";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { formatDateIndonesian } from "@/lib/utils/blog";
import type { PostSummary } from "@/types/blog";

export const metadata: Metadata = {
  title: "Tulisan | Anais",
  description:
    "Arsip lengkap seluruh catatan dan artikel yang telah diterbitkan.",
};

interface BlogIndexPageProps {
  searchParams: Promise<{ topic?: string }>;
}

// Halaman daftar seluruh artikel publik dengan filter topik berbasis URL (Server Component)
export default async function BlogIndexPage({
  searchParams,
}: BlogIndexPageProps) {
  const { topic: rawTopic } = await searchParams;
  const activeTopic = rawTopic?.trim().toLowerCase() || null;

  const supabase = await createClient();

  // Mengambil seluruh artikel berstatus terbit tanpa kolom 'content' agar transfer ringan
  const { data: posts, error } = await supabase
    .from("posts")
    .select(
      "id, title, slug, excerpt, topic, cover_image_url, reading_time_minutes, is_published, published_at, created_at, updated_at",
    )
    .eq("is_published", true)
    .order("published_at", { ascending: false })
    .returns<PostSummary[]>();

  const publishedPosts = posts ?? [];

  // Mengumpulkan daftar topik unik dari artikel yang sudah terbit
  const availableTopics = Array.from(
    new Set(publishedPosts.map((post) => post.topic.toLowerCase())),
  ).sort();

  // Menyaring artikel jika parameter ?topic=... aktif di URL
  const filteredPosts = activeTopic
    ? publishedPosts.filter((post) => post.topic.toLowerCase() === activeTopic)
    : publishedPosts;

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight">Tulisan</h1>
        <p className="text-sm text-neutral-600 dark:text-neutral-400">
          {publishedPosts.length} catatan diterbitkan sejauh ini.
        </p>
      </header>

      {/* Navigasi filter topik berbasis URL tanpa JavaScript klien */}
      {availableTopics.length > 0 && (
        <nav
          aria-label="Filter berdasarkan topik"
          className="flex flex-wrap items-center gap-2 border-y border-neutral-200 py-3 text-xs dark:border-neutral-800"
        >
          <Link
            href="/blog"
            className={`px-2.5 py-1 font-mono transition-colors ${
              !activeTopic
                ? "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900"
                : "text-neutral-600 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-800"
            }`}
          >
            semua
          </Link>

          {availableTopics.map((topic) => {
            const isSelected = activeTopic === topic;
            return (
              <Link
                key={topic}
                href={`/blog?topic=${encodeURIComponent(topic)}`}
                className={`px-2.5 py-1 font-mono transition-colors ${
                  isSelected
                    ? "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900"
                    : "text-neutral-600 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-800"
                }`}
              >
                #{topic}
              </Link>
            );
          })}
        </nav>
      )}

      {error && (
        <p role="alert" className="text-sm text-red-600">
          Gagal memuat daftar tulisan: {error.message}
        </p>
      )}

      {filteredPosts.length === 0 ? (
        <p className="py-8 text-sm text-neutral-500">
          {activeTopic
            ? `Belum ada tulisan pada topik "#${activeTopic}".`
            : "Belum ada tulisan yang diterbitkan."}
        </p>
      ) : (
        <ul className="space-y-8">
          {filteredPosts.map((post) => (
            <li key={post.id}>
              <article className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-neutral-500">
                  <time dateTime={post.published_at ?? undefined}>
                    {formatDateIndonesian(post.published_at)}
                  </time>
                  <span>&middot;</span>
                  <Link
                    href={`/blog?topic=${encodeURIComponent(post.topic)}`}
                    className="hover:text-neutral-900 hover:underline dark:hover:text-neutral-100"
                  >
                    #{post.topic}
                  </Link>
                  <span>&middot;</span>
                  <span>{post.reading_time_minutes} mnt baca</span>
                </div>

                <h2 className="text-lg font-semibold leading-snug">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="underline-offset-4 hover:underline"
                  >
                    {post.title}
                  </Link>
                </h2>

                {post.excerpt && (
                  <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {post.excerpt}
                  </p>
                )}
              </article>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
