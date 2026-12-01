"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "../../lib/supabase/server";

export interface LoginState {
  error: string | null;
}

// Memproses permintaan masuk penulis di sisi server
export async function login(
  _prevState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "Email dan kata sandi wajib diisi." };
  }

  const supabase = await createClient();

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    // Menampilkan pesan galat asli dari Supabase untuk memudahkan pelacakan
    return { error: `Gagal masuk: ${error.message}` };
  }

  // Menyegarkan cache rute agar status sesi terbaru langsung terbaca
  revalidatePath("/", "layout");
  redirect("/admin");
}

// Menghapus sesi login penulis dan mengembalikan ke halaman login
export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();

  revalidatePath("/", "layout");
  redirect("/login");
}
