import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { logout } from "@/app/login/actions";

export const metadata: Metadata = {
  title: "Dasbor Penulis",
  robots: {
    index: false,
    follow: false,
  },
};

// Halaman utama admin (Server Component)
export default async function AdminPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <main className="mx-auto max-w-2xl px-6 py-12">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-6 dark:border-neutral-800">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">
            Dasbor Penulis
          </h1>
          <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
            Masuk sebagai <span className="font-medium">{user.email}</span>
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/admin/new"
            className="border border-neutral-900 bg-neutral-900 px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800 dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-200"
          >
            + Tulis Artikel
          </Link>

          <form action={logout}>
            <button
              type="submit"
              className="cursor-pointer border border-neutral-300 px-3 py-1.5 text-sm transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800"
            >
              Keluar
            </button>
          </form>
        </div>
      </header>

      <section className="py-10 text-sm text-neutral-600 dark:text-neutral-400">
        <p>
          Gunakan tombol <strong>+ Tulis Artikel</strong> di kanan atas untuk
          mulai memindahkan draf dari Notion ke database Supabase.
        </p>
      </section>
    </main>
  );
}
