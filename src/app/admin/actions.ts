"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { calculateReadingTime, generateSlug } from "@/lib/utils/blog";
import type { PostInput } from "@/types/blog";

export interface PostFormState {
  error: string | null;
}

// Memproses pembuatan artikel baru (baik sebagai draf maupun langsung terbit)
export async function createPost(
  _prevState: PostFormState,
  formData: FormData,
): Promise<PostFormState> {
  const supabase = await createClient();

  // Memastikan pengguna masih terautentikasi sebelum melakukan penulisan ke database
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Sesi login telah berakhir. Silakan masuk kembali." };
  }

  const title = String(formData.get("title") ?? "").trim();
  const rawSlug = String(formData.get("slug") ?? "").trim();
  const topic = String(formData.get("topic") ?? "")
    .trim()
    .toLowerCase();
  const excerpt = String(formData.get("excerpt") ?? "").trim();
  const coverImageUrl = String(formData.get("cover_image_url") ?? "").trim();
  const content = String(formData.get("content") ?? "").trim();
  const intent = String(formData.get("intent") ?? "draft");

  if (!title || !topic || !content) {
    return { error: "Judul, topik, dan isi artikel wajib diisi." };
  }

  // Gunakan slug kustom jika diisi, atau buat otomatis dari judul
  const slug = generateSlug(rawSlug || title);

  if (!slug) {
    return {
      error:
        "Judul harus mengandung minimal satu huruf atau angka untuk membentuk URL.",
    };
  }

  const isPublished = intent === "publish";

  const newPost: PostInput = {
    title,
    slug,
    topic,
    excerpt: excerpt || null,
    content,
    cover_image_url: coverImageUrl || null,
    reading_time_minutes: calculateReadingTime(content),
    is_published: isPublished,
    published_at: isPublished ? new Date().toISOString() : null,
  };

  const { error } = await supabase.from("posts").insert(newPost);

  if (error) {
    // Kode '23505' adalah kode standar PostgreSQL untuk pelanggaran aturan UNIQUE
    if (error.code === "23505") {
      return {
        error: `Alamat URL "/blog/${slug}" sudah dipakai artikel lain. Silakan ubah judul atau isi slug kustom.`,
      };
    }

    return { error: `Gagal menyimpan artikel: ${error.message}` };
  }

  // Membersihkan cache halaman publik dan admin agar artikel terbaru langsung muncul
  revalidatePath("/blog");
  revalidatePath("/admin");
  redirect("/admin");
}
