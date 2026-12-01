import { type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

// Fungsi utama yang mencegat permintaan masuk sebelum halaman dirender di server
export async function proxy(request: NextRequest) {
  return await updateSession(request);
}

export const config = {
  matcher: [
    /*
     * Jalankan penjaga sesi pada semua rute halaman kecuali aset statis:
     * - _next/static (bundel JS/CSS hasil kompilasi)
     * - _next/image (endpoint optimasi gambar bawaan Next.js)
     * - favicon.ico dan file gambar (svg, png, jpg, jpeg, gif, webp)
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
