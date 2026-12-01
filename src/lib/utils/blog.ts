// Mengubah judul artikel menjadi potongan URL (slug) yang bersih dan ramah SEO
export function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .normalize("NFD") // Memisahkan huruf dasar dari tanda diakritik/aksen
    .replace(/[\u0300-\u036f]/g, "") // Menghapus tanda diakritik
    .replace(/[^a-z0-9\s-]/g, "") // Hanya menyisakan huruf kecil, angka, spasi, dan tanda hubung
    .trim()
    .replace(/\s+/g, "-") // Mengganti satu atau lebih spasi menjadi satu tanda hubung
    .replace(/-+/g, "-"); // Mencegah tanda hubung ganda (--)
}

// Menghitung estimasi waktu baca dalam menit berdasarkan kecepatan baca rata-rata 200 kata/menit
export function calculateReadingTime(content: string): number {
  const plainText = content
    .replace(/[#*`>_~\-\[\]()]/g, " ") // Membersihkan simbol sintaks Markdown
    .trim();

  if (!plainText) {
    return 1;
  }

  const wordCount = plainText.split(/\s+/).length;
  const minutes = Math.ceil(wordCount / 200);

  return Math.max(1, minutes);
}

// Memformat string tanggal ISO menjadi format tanggal Indonesia yang mudah dibaca
export function formatDateIndonesian(dateString: string | null): string {
  if (!dateString) {
    return "Belum terbit";
  }

  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(dateString));
}
