import Link from "next/link";

// Bingkai tata letak khusus halaman publik bergaya Bear Blog
// Menggunakan Route Group (public) agar tidak memengaruhi tampilan /admin dan /login
export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="mx-auto flex min-h-dvh max-w-2xl flex-col px-6 py-10">
      {/* Header navigasi minimalis berorientasi konten */}
      <header className="mb-12 border-b border-neutral-200 pb-6 dark:border-neutral-800">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <Link
            href="/"
            className="text-lg font-bold tracking-tight hover:opacity-80"
          >
            Anais's Personal Blog
          </Link>

          <nav
            aria-label="Navigasi utama"
            className="flex items-center gap-5 text-sm"
          >
            <Link
              href="/"
              className="text-neutral-600 underline-offset-4 hover:text-neutral-900 hover:underline dark:text-neutral-400 dark:hover:text-neutral-100"
            >
              Beranda
            </Link>
            <Link
              href="/blog"
              className="text-neutral-600 underline-offset-4 hover:text-neutral-900 hover:underline dark:text-neutral-400 dark:hover:text-neutral-100"
            >
              Tulisan
            </Link>
            <Link
              href="/about"
              className="text-neutral-600 underline-offset-4 hover:text-neutral-900 hover:underline dark:text-neutral-400 dark:hover:text-neutral-100"
            >
              Tentang
            </Link>
          </nav>
        </div>
      </header>

      {/* Area konten utama */}
      <main className="flex-1">{children}</main>

      {/* Footer ringkas dengan tautan kontak dan RSS feed */}
      <footer className="mt-16 border-t border-neutral-200 pt-6 text-xs text-neutral-500 dark:border-neutral-800">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p>&copy; {new Date().getFullYear()} Anais</p>

          <div className="flex items-center gap-4">
            <Link
              href="/about"
              className="underline-offset-4 hover:text-neutral-900 hover:underline dark:hover:text-neutral-100"
            >
              Kontak
            </Link>
            <a
              href="/rss.xml"
              className="underline-offset-4 hover:text-neutral-900 hover:underline dark:hover:text-neutral-100"
            >
              RSS Feed
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
