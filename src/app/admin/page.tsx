import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { formatDateIndonesian } from "@/lib/utils/blog";
import { logout } from "@/app/login/actions";
import { togglePublishPost } from "./actions";
import { DeletePostButton } from "./delete-post-button";
import type { PostSummary } from "@/types/blog";

export const metadata: Metadata = {
  title: "Dasbor Penulis",
  robots: {
    index: false,
    follow: false,
  },
};

const TARGET_POSTS = 20;
const TARGET_TOPICS = 5;

export default async function AdminPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // Mengambil ringkasan seluruh artikel (termasuk draf) dari database
  const { data: posts, error } = await supabase
    .from("posts")
    .select(
      "id, title, slug, excerpt, topic, cover_image_url, reading_time_minutes, is_published, published_at, created_at, updated_at",
    )
    .order("created_at", { ascending: false })
    .returns<PostSummary[]>();

  const allPosts = posts ?? [];
  const publishedPosts = allPosts.filter((post) => post.is_published);
  const publishedCount = publishedPosts.length;
  const uniqueTopics = Array.from(
    new Set(publishedPosts.map((post) => post.topic.toLowerCase())),
  );
  const topicCount = uniqueTopics.length;
  const isPhaseTwoUnlocked =
    publishedCount >= TARGET_POSTS && topicCount >= TARGET_TOPICS;

  return (
    <main className="mx-auto max-w-2xl px-6 py-12">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-6 dark:border-neutral-800">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">
            Dasbor Penulis
          </h1>
          <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
            Masuk sebagai <span className="font-medium">{user.email}</span>
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/admin/new"
            className="border border-neutral-900 bg-neutral-900 px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800 dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-200"
          >
            + Tulis Artikel
          </Link>

          <form action={logout}>
            <button
              type="submit"
              className="cursor-pointer border border-neutral-300 px-3 py-1.5 text-sm transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800"
            >
              Keluar
            </button>
          </form>
        </div>
      </header>

      {/* Kartu Pelacak Syarat Fase 2 (Milestone Gate) */}
      <section
        aria-label="Progres Milestone Fase 1"
        className="mt-8 border border-neutral-200 p-5 dark:border-neutral-800"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold">
            Syarat Menuju Fase 2 (Portofolio)
          </h2>
          <span className="font-mono text-xs text-neutral-500">
            {isPhaseTwoUnlocked ? "TERBUKA" : "FASE 1 AKTIF"}
          </span>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <div className="flex justify-between text-xs">
              <span>Artikel Terbit</span>
              <span className="font-mono font-medium">
                {publishedCount} / {TARGET_POSTS}
              </span>
            </div>
            <progress
              value={Math.min(publishedCount, TARGET_POSTS)}
              max={TARGET_POSTS}
              className="mt-1.5 h-1.5 w-full accent-neutral-900 dark:accent-neutral-100"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs">
              <span>Topik Berbeda</span>
              <span className="font-mono font-medium">
                {topicCount} / {TARGET_TOPICS}
              </span>
            </div>
            <progress
              value={Math.min(topicCount, TARGET_TOPICS)}
              max={TARGET_TOPICS}
              className="mt-1.5 h-1.5 w-full accent-neutral-900 dark:accent-neutral-100"
            />
          </div>
        </div>

        {uniqueTopics.length > 0 && (
          <p className="mt-3 text-xs text-neutral-500">
            Topik terbit saat ini: {uniqueTopics.join(", ")}
          </p>
        )}
      </section>

      {/* Daftar Seluruh Tulisan */}
      <section aria-label="Daftar Artikel" className="mt-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-sm font-semibold">
            Semua Tulisan ({allPosts.length})
          </h2>
          <Link
            href="/blog"
            className="text-xs text-neutral-500 underline-offset-4 hover:underline"
          >
            Lihat halaman publik &rarr;
          </Link>
        </div>

        {error && (
          <p role="alert" className="text-sm text-red-600">
            Gagal memuat daftar artikel: {error.message}
          </p>
        )}

        {allPosts.length === 0 ? (
          <p className="border border-dashed border-neutral-300 p-8 text-center text-sm text-neutral-500 dark:border-neutral-700">
            Belum ada tulisan tersimpan. Klik <strong>+ Tulis Artikel</strong>{" "}
            di atas untuk memulai.
          </p>
        ) : (
          <ul className="divide-y divide-neutral-200 border-y border-neutral-200 dark:divide-neutral-800 dark:border-neutral-800">
            {allPosts.map((post) => (
              <li
                key={post.id}
                className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`px-1.5 py-0.5 font-mono text-[11px] ${
                        post.is_published
                          ? "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900"
                          : "border border-neutral-300 text-neutral-600 dark:border-neutral-700 dark:text-neutral-400"
                      }`}
                    >
                      {post.is_published ? "TERBIT" : "DRAF"}
                    </span>
                    <span className="font-mono text-xs text-neutral-500">
                      #{post.topic}
                    </span>
                    <span className="text-xs text-neutral-400">&bull;</span>
                    <span className="text-xs text-neutral-500">
                      {post.reading_time_minutes} mnt baca
                    </span>
                  </div>

                  <h3 className="font-medium leading-snug">{post.title}</h3>

                  <p className="font-mono text-xs text-neutral-500">
                    /blog/{post.slug} &middot;{" "}
                    {post.is_published
                      ? `Terbit ${formatDateIndonesian(post.published_at)}`
                      : `Dibuat ${formatDateIndonesian(post.created_at)}`}
                  </p>
                </div>

                {/* Tombol Aksi Per Baris */}
                <div className="flex shrink-0 items-center gap-3">
                  <Link
                    href={`/admin/edit/${post.id}`}
                    className="text-xs font-medium text-neutral-900 underline-offset-4 hover:underline dark:text-neutral-100"
                  >
                    Edit
                  </Link>

                  {post.is_published && (
                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-xs text-neutral-600 underline-offset-4 hover:underline dark:text-neutral-400"
                    >
                      Buka
                    </Link>
                  )}

                  <form action={togglePublishPost}>
                    <input type="hidden" name="id" value={post.id} />
                    <input
                      type="hidden"
                      name="is_published"
                      value={String(post.is_published)}
                    />
                    <button
                      type="submit"
                      className="cursor-pointer text-xs text-neutral-700 underline-offset-4 hover:underline dark:text-neutral-300"
                    >
                      {post.is_published ? "Tarik ke Draf" : "Terbitkan"}
                    </button>
                  </form>

                  <DeletePostButton postId={post.id} postTitle={post.title} />
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
