// Representasi utuh satu baris data dari tabel 'posts' di Supabase
export interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  topic: string;
  cover_image_url: string | null;
  reading_time_minutes: number;
  is_published: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

// Tipe ringkas khusus untuk daftar artikel di halaman /blog
// Kolom 'content' sengaja tidak disertakan agar beban transfer data ringan
export type PostSummary = Omit<Post, "content">;

// Tipe payload saat membuat atau memperbarui artikel dari halaman editor
// Kolom sistem seperti 'id', 'created_at', dan 'updated_at' diurus otomatis oleh database
export type PostInput = Omit<Post, "id" | "created_at" | "updated_at">;
