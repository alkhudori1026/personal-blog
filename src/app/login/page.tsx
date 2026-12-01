import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "./login-form";

export const metadata: Metadata = {
  title: "Masuk | Ruang Penulis",
  robots: {
    index: false,
    follow: false,
  },
};

// Halaman masuk khusus penulis (Server Component)
export default function LoginPage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-sm flex-col justify-center px-6 py-12">
      <header className="mb-8 space-y-2">
        <Link
          href="/"
          className="text-sm text-neutral-500 underline-offset-4 hover:underline"
        >
          &larr; Kembali ke beranda
        </Link>
        <h1 className="text-2xl font-semibold tracking-tight">Ruang Penulis</h1>
        <p className="text-sm text-neutral-600 dark:text-neutral-400">
          Masuk untuk menulis, menyunting, atau menerbitkan catatan baru.
        </p>
      </header>

      <LoginForm />
    </main>
  );
}
