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
    if (error.code === "23505") {
      return {
        error: `Alamat URL "/blog/${slug}" sudah dipakai artikel lain. Silakan ubah judul atau isi slug kustom.`,
      };
    }

    return { error: `Gagal menyimpan artikel: ${error.message}` };
  }

  revalidatePath("/");
  revalidatePath("/blog");
  revalidatePath("/admin");
  redirect("/admin");
}

// Memproses pembaruan artikel yang sudah ada dari halaman /admin/edit/[id]
export async function updatePost(
  _prevState: PostFormState,
  formData: FormData,
): Promise<PostFormState> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Sesi login telah berakhir. Silakan masuk kembali." };
  }

  const id = String(formData.get("id") ?? "").trim();
  const title = String(formData.get("title") ?? "").trim();
  const rawSlug = String(formData.get("slug") ?? "").trim();
  const topic = String(formData.get("topic") ?? "")
    .trim()
    .toLowerCase();
  const excerpt = String(formData.get("excerpt") ?? "").trim();
  const coverImageUrl = String(formData.get("cover_image_url") ?? "").trim();
  const content = String(formData.get("content") ?? "").trim();
  const intent = String(formData.get("intent") ?? "draft");

  if (!id) {
    return { error: "Identitas artikel tidak valid." };
  }

  if (!title || !topic || !content) {
    return { error: "Judul, topik, dan isi artikel wajib diisi." };
  }

  const slug = generateSlug(rawSlug || title);

  if (!slug) {
    return {
      error:
        "Judul harus mengandung minimal satu huruf atau angka untuk membentuk URL.",
    };
  }

  // Mengambil data lama untuk mempertahankan stempel waktu terbit asli jika sudah tayang
  const { data: existingPost } = await supabase
    .from("posts")
    .select("slug, is_published, published_at")
    .eq("id", id)
    .maybeSingle();

  const isPublished = intent === "publish";
  const preservedPublishedAt = isPublished
    ? (existingPost?.published_at ?? new Date().toISOString())
    : null;

  const updatedPost: PostInput = {
    title,
    slug,
    topic,
    excerpt: excerpt || null,
    content,
    cover_image_url: coverImageUrl || null,
    reading_time_minutes: calculateReadingTime(content),
    is_published: isPublished,
    published_at: preservedPublishedAt,
  };

  const { error } = await supabase
    .from("posts")
    .update(updatedPost)
    .eq("id", id);

  if (error) {
    if (error.code === "23505") {
      return {
        error: `Alamat URL "/blog/${slug}" sudah dipakai artikel lain. Silakan gunakan slug berbeda.`,
      };
    }

    return { error: `Gagal memperbarui artikel: ${error.message}` };
  }

  revalidatePath("/");
  revalidatePath("/blog");
  if (existingPost?.slug) {
    revalidatePath(`/blog/${existingPost.slug}`);
  }
  revalidatePath(`/blog/${slug}`);
  revalidatePath("/admin");
  redirect("/admin");
}

// Mengubah status artikel antara Terbit dan Draf langsung dari dasbor
export async function togglePublishPost(formData: FormData): Promise<void> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const id = String(formData.get("id") ?? "");
  const currentlyPublished = formData.get("is_published") === "true";

  if (!id) {
    return;
  }

  const nextPublishedState = !currentlyPublished;

  await supabase
    .from("posts")
    .update({
      is_published: nextPublishedState,
      published_at: nextPublishedState ? new Date().toISOString() : null,
    })
    .eq("id", id);

  revalidatePath("/");
  revalidatePath("/blog");
  revalidatePath("/admin");
}

// Menghapus artikel secara permanen dari database
export async function deletePost(formData: FormData): Promise<void> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const id = String(formData.get("id") ?? "");

  if (!id) {
    return;
  }

  await supabase.from("posts").delete().eq("id", id);

  revalidatePath("/");
  revalidatePath("/blog");
  revalidatePath("/admin");
}
