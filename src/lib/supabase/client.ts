import { createBrowserClient } from "@supabase/ssr";
import { getSupabaseConfig } from "@/config/env";

export function createClient() {
  const { url, anonKey, isConfigured } = getSupabaseConfig();

  if (!isConfigured) {
    throw new Error(
      "Supabase client cannot be initialized: NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are missing or set to template values."
    );
  }

  return createBrowserClient(url, anonKey);
}
