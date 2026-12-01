import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { PostEditorForm } from "../post-editor-form";

export const metadata: Metadata = {
  title: "Tulis Artikel Baru | Dasbor Penulis",
  robots: {
    index: false,
    follow: false,
  },
};

// Halaman pembuatan artikel baru (Server Component)
export default async function NewPostPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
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
        <h1 className="text-xl font-semibold tracking-tight">
          Tulis Artikel Baru
        </h1>
      </header>

      <PostEditorForm />
    </main>
  );
}
