import { createBrowserClient } from "@supabase/ssr";

// Membuat instans klien Supabase khusus untuk berjalan di lingkungan browser ('use client')
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
  );
}
