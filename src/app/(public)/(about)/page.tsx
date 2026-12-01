import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Tentang | Anais",
  description:
    "Profil singkat Anais, fokus belajar rekayasa perangkat lunak, serta tujuan di balik catatan digital ini.",
};

// Halaman profil penulis dan konteks proyek (Server Component)
export default function AboutPage() {
  return (
    <article className="space-y-10">
      <header className="space-y-2 border-b border-neutral-200 pb-6 dark:border-neutral-800">
        <h1 className="text-2xl font-bold tracking-tight">Tentang</h1>
        <p className="text-sm text-neutral-600 dark:text-neutral-400">
          Catatan di balik layar tentang siapa yang menulis dan mengapa ruang
          ini dibuat.
        </p>
      </header>

      {/* Pengantar diri dan minat utama */}
      <section className="space-y-4 leading-relaxed text-neutral-700 dark:text-neutral-300">
        <p>
          Halo, saya <strong>Anais</strong>, berdomisili di Bandung. Saat ini
          saya sedang mendalami pengembangan web <em>full-stack</em> secara
          mandiri, sembari meluangkan waktu untuk membaca buku non-fiksi,
          membuat sketsa di buku catatan, dan mempelajari bahasa Jepang.
        </p>
        <p>
          Website ini sengaja dibangun dengan pendekatan minimalis yang
          mengutamakan keterbacaan teks. Bagi saya, menulis adalah cara paling
          jujur untuk menguji apakah suatu konsep benar-benar sudah dipahami
          atau baru sekadar dihafal.
        </p>
      </section>

      {/* Penjelasan terbuka mengenai peta jalan Fase 1 -> Fase 2 */}
      <section className="space-y-3 border-t border-neutral-200 pt-8 dark:border-neutral-800">
        <h2 className="text-base font-semibold tracking-tight">
          Aturan Main Ruang Ini
        </h2>
        <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
          Situs ini dikembangkan secara bertahap. Pada fase pertama, fokus
          utamanya adalah membangun kebiasaan menulis secara konsisten hingga
          terkumpul minimal{" "}
          <strong className="font-medium text-neutral-900 dark:text-neutral-100">
            20 tulisan
          </strong>{" "}
          di{" "}
          <strong className="font-medium text-neutral-900 dark:text-neutral-100">
            5 topik berbeda
          </strong>
          . Setelah target tersebut terpenuhi, barulah halaman etalase proyek
          dan portofolio akan dibuka.
        </p>
      </section>

      {/* Informasi kontak dan langganan pembaruan */}
      <section className="space-y-3 border-t border-neutral-200 pt-8 dark:border-neutral-800">
        <h2 className="text-base font-semibold tracking-tight">
          Terhubung &amp; Berlangganan
        </h2>
        <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
          Jika kamu ingin berdiskusi seputar tulisan di{" "}
          <Link
            href="/blog"
            className="text-neutral-900 underline underline-offset-4 dark:text-neutral-100"
          >
            arsip blog
          </Link>{" "}
          atau mengikuti pembaruan artikel tanpa media sosial, kamu bisa
          berlangganan langsung melalui{" "}
          <a
            href="/rss.xml"
            className="text-neutral-900 underline underline-offset-4 dark:text-neutral-100"
          >
            RSS Feed
          </a>
          .
        </p>

        <address className="not-italic pt-2 text-sm text-neutral-600 dark:text-neutral-400">
          <ul className="space-y-1.5 font-mono text-xs">
            <li>
              Email:{" "}
              <a
                href="mailto:halo@anais.my.id"
                className="text-neutral-900 underline-offset-4 hover:underline dark:text-neutral-100"
              >
                halo@anais.my.id
              </a>
            </li>
            <li>
              GitHub:{" "}
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-900 underline-offset-4 hover:underline dark:text-neutral-100"
              >
                github.com
              </a>
            </li>
          </ul>
        </address>
      </section>
    </article>
  );
}
