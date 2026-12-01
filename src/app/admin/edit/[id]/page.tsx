import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { PostEditorForm } from "../../post-editor-form";
import type { Post } from "@/types/blog";

export const metadata: Metadata = {
  title: "Sunting Artikel | Dasbor Penulis",
  robots: {
    index: false,
    follow: false,
  },
};

interface EditPostPageProps {
  params: Promise<{ id: string }>;
}

// Halaman sunting artikel berdasarkan ID database (Server Component)
export default async function EditPostPage({ params }: EditPostPageProps) {
  const { id } = await params;
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // Mengambil data utuh artikel (baik draf maupun terbit) berdasarkan kolom id
  const { data: post } = await supabase
    .from("posts")
    .select("*")
    .eq("id", id)
    .maybeSingle<Post>();

  if (!post) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-2xl px-6 py-12">
      <header className="mb-8 space-y-2 border-b border-neutral-200 pb-6 dark:border-neutral-800">
        <Link
          href="/admin"
          className="text-sm text-neutral-500 underline-offset-4 hover:underline"
        >
          &larr; Kembali ke dasbor
        </Link>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h1 className="text-xl font-semibold tracking-tight">
            Sunting Artikel
          </h1>
          {post.is_published && (
            <Link
              href={`/blog/${post.slug}`}
              className="text-xs text-neutral-500 underline-offset-4 hover:underline"
            >
              Lihat versi tayang &rarr;
            </Link>
          )}
        </div>
      </header>

      <PostEditorForm initialPost={post} />
    </main>
  );
}
