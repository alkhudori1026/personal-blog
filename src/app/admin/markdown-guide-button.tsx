"use client";

import { useRef } from "react";

interface MarkdownSyntaxItem {
  element: string;
  syntax: string;
  notes: string;
}

const MARKDOWN_SYNTAX_LIST: MarkdownSyntaxItem[] = [
  {
    element: "Subjudul Bagian",
    syntax: "## Judul Bagian\n### Subbagian Kecil",
    notes:
      "Wajib ada spasi setelah tanda # (##Judul tidak akan terbaca). Mulai dari ## karena judul artikel sudah memakai H1.",
  },
  {
    element: "Penekanan Teks",
    syntax: "**tebal** dan *miring* serta `kode inline`",
    notes:
      "Gunakan tebal untuk istilah kunci, kode inline untuk nama variabel atau file.",
  },
  {
    element: "Daftar Poin & Urutan",
    syntax: "- Poin pertama\n- Poin kedua\n\n1. Langkah satu\n2. Langkah dua",
    notes: "Beri satu baris kosong sebelum dan sesudah daftar agar rapi.",
  },
  {
    element: "Kutipan / Sorotan",
    syntax: "> Prinsip utama yang ingin ditekankan.",
    notes: "Muncul dengan garis vertikal di sisi kiri ala Bear Blog.",
  },
  {
    element: "Tautan & Gambar",
    syntax:
      "[Teks tautan](https://contoh.com)\n![Keterangan gambar](https://.../gambar.jpg)",
    notes: "Pastikan gambar memakai URL publik langsung (.jpg, .png, .webp).",
  },
  {
    element: "Blok Kode",
    syntax: '```typescript\nconst halo = "dunia";\n```',
    notes: "Gunakan tiga tanda backtick (`) di awal dan akhir blok kode.",
  },
  {
    element: "Garis Pemisah",
    syntax: "Paragraf sebelumnya.\n\n---\n\nParagraf berikutnya.",
    notes:
      "Wajib diberi satu baris kosong di atas --- agar tidak mengubah teks di atasnya menjadi judul besar (Setext Heading).",
  },
];

// Tombol pemicu modal panduan layouting Markdown menggunakan elemen <dialog> native
export function MarkdownGuideButton() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className="cursor-pointer border border-neutral-300 px-2.5 py-1 text-xs font-medium text-neutral-700 transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800"
      >
        ? Panduan Layouting Markdown
      </button>

      <dialog
        ref={dialogRef}
        onClick={(e) => {
          // Menutup modal jika pengguna mengklik area gelap di luar kotak dialog
          if (e.target === dialogRef.current) {
            dialogRef.current?.close();
          }
        }}
        className="m-auto max-h-[85dvh] w-full max-w-2xl overflow-y-auto border border-neutral-300 bg-white p-0 text-neutral-900 backdrop:bg-neutral-950/50 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100"
      >
        <div className="space-y-6 p-6">
          {/* Header modal */}
          <div className="flex items-start justify-between gap-4 border-b border-neutral-200 pb-4 dark:border-neutral-800">
            <div>
              <h2 className="text-base font-semibold tracking-tight">
                Panduan Tata Letak (Layouting) Markdown
              </h2>
              <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-400">
                Mengikuti standar CommonMark agar tipografi artikel nyaman
                dibaca di layar desktop maupun ponsel.
              </p>
            </div>

            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="cursor-pointer border border-neutral-300 px-2.5 py-1 text-xs font-medium transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800"
            >
              Tutup (Esc)
            </button>
          </div>

          {/* Kaidah dasar keterbacaan */}
          <div className="border border-neutral-200 bg-neutral-50 p-3.5 text-xs leading-relaxed text-neutral-700 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300">
            <p className="font-semibold text-neutral-900 dark:text-neutral-100">
              3 Prinsip Ritme Paragraf:
            </p>
            <ul className="mt-1.5 list-disc space-y-1 pl-4">
              <li>
                <strong>Pisahkan blok dengan satu baris kosong</strong> (tekan
                Enter 2x) sebelum membuat paragraf baru, daftar, atau garis
                pemisah <code>---</code>.
              </li>
              <li>
                <strong>Selalu beri spasi setelah tanda pagar</strong> pada
                judul (contoh: <code>## Judul</code>, bukan <code>##Judul</code>
                ).
              </li>
              <li>
                <strong>Batasi 3–4 baris per paragraf</strong> dan pecah gagasan
                utama dengan subjudul <code>##</code> setiap 2–3 paragraf.
              </li>
            </ul>
          </div>

          {/* Tabel referensi sintaks */}
          <div className="overflow-x-auto border border-neutral-200 dark:border-neutral-800">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-950">
                  <th className="px-3 py-2 font-semibold">Elemen</th>
                  <th className="px-3 py-2 font-semibold">Cara Menulis</th>
                  <th className="px-3 py-2 font-semibold">
                    Catatan Tata Letak
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                {MARKDOWN_SYNTAX_LIST.map((item) => (
                  <tr key={item.element} className="align-top">
                    <td className="px-3 py-2.5 font-medium whitespace-nowrap">
                      {item.element}
                    </td>
                    <td className="px-3 py-2.5">
                      <pre className="whitespace-pre-wrap font-mono text-[11px] leading-relaxed text-neutral-800 dark:text-neutral-200">
                        {item.syntax}
                      </pre>
                    </td>
                    <td className="px-3 py-2.5 text-neutral-600 dark:text-neutral-400">
                      {item.notes}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </dialog>
    </>
  );
}
