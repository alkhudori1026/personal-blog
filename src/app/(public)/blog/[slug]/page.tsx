import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { marked } from "marked";
import { createClient } from "@/lib/supabase/server";
import { formatDateIndonesian } from "@/lib/utils/blog";
import type { Post } from "@/types/blog";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

// Mengambil satu artikel terbit berdasarkan slug untuk dipakai bersama oleh metadata dan halaman
async function getPublishedPost(slug: string): Promise<Post | null> {
  const supabase = await createClient();

  const { data: post } = await supabase
    .from("posts")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle<Post>();

  return post;
}

// Menghasilkan tag <title> dan <meta> dinamis untuk SEO Google dan pratinjau tautan
export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPost(slug);

  if (!post) {
    return {
      title: "Tulisan Tidak Ditemukan | Anais",
    };
  }

  // Gunakan excerpt jika tersedia, atau potong 155 karakter pertama dari isi artikel
  const description =
    post.excerpt ||
    post.content
      .replace(/[#*`>_~\-\[\]()]/g, "")
      .slice(0, 155)
      .trim();

  return {
    title: `${post.title} | Anais`,
    description,
    openGraph: {
      title: post.title,
      description,
      type: "article",
      publishedTime: post.published_at ?? undefined,
      images: post.cover_image_url ? [post.cover_image_url] : undefined,
    },
  };
}

// Halaman baca artikel tunggal bergaya Bear Blog (Server Component)
export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const post = await getPublishedPost(slug);

  // Kembalikan status HTTP 404 jika artikel tidak ada atau masih berstatus draf
  if (!post) {
    notFound();
  }

  // Mengonversi teks Markdown dari database menjadi string HTML di sisi server
  const htmlContent = await marked.parse(post.content);

  return (
    <article className="space-y-8">
      {/* Navigasi kembali ke daftar tulisan */}
      <div>
        <Link
          href="/blog"
          className="text-sm text-neutral-500 underline-offset-4 hover:text-neutral-900 hover:underline dark:hover:text-neutral-100"
        >
          &larr; Semua tulisan
        </Link>
      </div>

      {/* Kepala artikel: judul utama dan metadata ringkas */}
      <header className="space-y-3 border-b border-neutral-200 pb-6 dark:border-neutral-800">
        <h1 className="text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
          {post.title}
        </h1>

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
          <span>{post.reading_time_minutes} menit baca</span>
        </div>
      </header>

      {/* Gambar pendukung opsional jika URL gambar diisi saat menulis */}
      {post.cover_image_url && (
        <figure className="overflow-hidden border border-neutral-200 dark:border-neutral-800">
          <img
            src={post.cover_image_url}
            alt={post.title}
            loading="lazy"
            decoding="async"
            className="h-auto w-full object-cover"
          />
        </figure>
      )}

      {/* Konten utama artikel dengan tipografi otomatis dari @tailwindcss/typography */}
      <div
        className="prose prose-neutral max-w-none dark:prose-invert prose-headings:tracking-tight prose-a:underline-offset-4 prose-pre:border prose-pre:border-neutral-200 prose-pre:bg-neutral-50 dark:prose-pre:border-neutral-800 dark:prose-pre:bg-neutral-900"
        dangerouslySetInnerHTML={{ __html: htmlContent }}
      />
    </article>
  );
}
