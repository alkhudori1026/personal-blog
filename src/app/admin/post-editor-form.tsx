"use client";

import { useActionState } from "react";
import Link from "next/link";
import { createPost, updatePost, type PostFormState } from "./actions";
import { MarkdownGuideButton } from "./markdown-guide-button";
import type { Post } from "@/types/blog";

const initialState: PostFormState = {
  error: null,
};

// Daftar saran topik awal sesuai roadmap 5 topik berbeda
const SUGGESTED_TOPICS = [
  "coding",
  "productivity",
  "mindset",
  "hobbies",
  "experience",
];

interface PostEditorFormProps {
  initialPost?: Post;
}

// Formulir editor bersama untuk membuat artikel baru maupun menyunting artikel lama
export function PostEditorForm({ initialPost }: PostEditorFormProps) {
  const isEditing = Boolean(initialPost);
  const actionHandler = isEditing ? updatePost : createPost;
  const [state, formAction, isPending] = useActionState(
    actionHandler,
    initialState,
  );

  return (
    <form action={formAction} className="space-y-6">
      {/* Menyertakan ID artikel secara tersembunyi saat berada dalam mode sunting */}
      {initialPost && <input type="hidden" name="id" value={initialPost.id} />}

      {state.error && (
        <p
          role="alert"
          className="border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-800 dark:bg-red-950/40 dark:text-red-300"
        >
          {state.error}
        </p>
      )}

      {/* Judul Artikel */}
      <div className="space-y-1.5">
        <label htmlFor="title" className="block text-sm font-medium">
          Judul Artikel
        </label>
        <input
          id="title"
          name="title"
          type="text"
          required
          defaultValue={initialPost?.title ?? ""}
          placeholder="Contoh: Merancang Skema Database Tanpa Over-Engineering"
          className="w-full border border-neutral-300 bg-transparent px-3 py-2 text-base font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:border-neutral-700 dark:focus-visible:outline-neutral-100"
        />
      </div>

      {/* Topik Utama dengan saran otomatis bawaan browser */}
      <div className="space-y-1.5">
        <label htmlFor="topic" className="block text-sm font-medium">
          Topik
        </label>
        <input
          id="topic"
          name="topic"
          type="text"
          list="topic-suggestions"
          required
          defaultValue={initialPost?.topic ?? ""}
          placeholder="Pilih atau ketik topik baru (misal: coding)"
          className="w-full border border-neutral-300 bg-transparent px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:border-neutral-700 dark:focus-visible:outline-neutral-100"
        />
        <datalist id="topic-suggestions">
          {SUGGESTED_TOPICS.map((topic) => (
            <option key={topic} value={topic} />
          ))}
        </datalist>
      </div>

      {/* Kanvas Konten Markdown + Tombol Panduan Layouting */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor="content" className="block text-sm font-medium">
            Isi Tulisan (Markdown)
          </label>
          <MarkdownGuideButton />
        </div>

        <textarea
          id="content"
          name="content"
          required
          rows={18}
          defaultValue={initialPost?.content ?? ""}
          placeholder="Mulai tuangkan pikiranmu di sini..."
          className="w-full resize-y border border-neutral-300 bg-transparent p-3 font-mono text-sm leading-relaxed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:border-neutral-700 dark:focus-visible:outline-neutral-100"
        />
      </div>

      {/* Pengaturan Lanjutan (terbuka otomatis saat edit jika salah satu field sudah terisi) */}
      <details
        open={Boolean(
          initialPost?.excerpt ||
          initialPost?.cover_image_url ||
          initialPost?.slug,
        )}
        className="border border-neutral-200 p-4 dark:border-neutral-800"
      >
        <summary className="cursor-pointer text-sm font-medium select-none">
          Pengaturan Tambahan &amp; SEO (Opsional)
        </summary>

        <div className="mt-4 space-y-4 border-t border-neutral-200 pt-4 dark:border-neutral-800">
          <div className="space-y-1.5">
            <label htmlFor="slug" className="block text-sm font-medium">
              Slug URL Kustom
            </label>
            <input
              id="slug"
              name="slug"
              type="text"
              defaultValue={initialPost?.slug ?? ""}
              placeholder="Kosongkan untuk membuat otomatis dari judul"
              className="w-full border border-neutral-300 bg-transparent px-3 py-2 font-mono text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:border-neutral-700 dark:focus-visible:outline-neutral-100"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="excerpt" className="block text-sm font-medium">
              Ringkasan Singkat (Meta Description)
            </label>
            <textarea
              id="excerpt"
              name="excerpt"
              rows={2}
              defaultValue={initialPost?.excerpt ?? ""}
              placeholder="1–2 kalimat pengantar untuk cuplikan daftar artikel dan mesin pencari Google"
              className="w-full border border-neutral-300 bg-transparent px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:border-neutral-700 dark:focus-visible:outline-neutral-100"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="cover_image_url"
              className="block text-sm font-medium"
            >
              URL Gambar Pendukung
            </label>
            <input
              id="cover_image_url"
              name="cover_image_url"
              type="url"
              defaultValue={initialPost?.cover_image_url ?? ""}
              placeholder="https://..."
              className="w-full border border-neutral-300 bg-transparent px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:border-neutral-700 dark:focus-visible:outline-neutral-100"
            />
          </div>
        </div>
      </details>

      {/* Tombol Aksi Ganda menggunakan atribut name="intent" bawaan HTML */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-neutral-200 pt-6 dark:border-neutral-800">
        <Link
          href="/admin"
          className="text-sm text-neutral-500 underline-offset-4 hover:underline"
        >
          Batal
        </Link>

        <div className="flex items-center gap-3">
          <button
            type="submit"
            name="intent"
            value="draft"
            disabled={isPending}
            className="cursor-pointer border border-neutral-300 px-4 py-2 text-sm font-medium transition-colors hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-neutral-700 dark:hover:bg-neutral-800"
          >
            {isPending ? "Menyimpan..." : "Simpan sebagai Draf"}
          </button>

          <button
            type="submit"
            name="intent"
            value="publish"
            disabled={isPending}
            className="cursor-pointer border border-neutral-900 bg-neutral-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-50 dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-200"
          >
            {isPending
              ? "Memproses..."
              : isEditing
                ? "Simpan Perubahan & Terbitkan"
                : "Terbitkan Sekarang"}
          </button>
        </div>
      </div>
    </form>
  );
}
