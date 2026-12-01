import Link from "next/link";

// Tampilan khusus ketika alamat slug artikel tidak ditemukan atau belum diterbitkan
export default function ArticleNotFound() {
  return (
    <div className="space-y-4 py-12">
      <h1 className="text-xl font-bold tracking-tight">
        Tulisan tidak ditemukan
      </h1>
      <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
        Artikel yang kamu cari mungkin sudah dipindahkan, berubah alamat URL,
        atau masih tersimpan sebagai draf pribadi.
      </p>
      <div className="pt-2">
        <Link
          href="/blog"
          className="text-sm font-medium underline underline-offset-4 hover:opacity-80"
        >
          &larr; Kembali ke daftar tulisan
        </Link>
      </div>
    </div>
  );
}
