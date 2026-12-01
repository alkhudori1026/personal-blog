import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

// Membuat instans klien Supabase khusus untuk Server Components, Server Actions, dan Route Handlers
export async function createClient() {
  // Mengambil penyimpanan cookie HTTP dari permintaan masuk di server Next.js
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        // Membaca seluruh cookie sesi yang dikirim browser ke server
        getAll() {
          return cookieStore.getAll();
        },
        // Menyimpan atau memperbarui cookie sesi dari server ke browser
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          } catch {
            // Blok catch ini sengaja dibiarkan kosong karena Server Component
            // bersifat read-only terhadap cookie dan tidak bisa menulis cookie secara langsung.
            // Penyegaran token sesi akan ditangani oleh Middleware pada langkah berikutnya.
          }
        },
      },
    },
  );
}
