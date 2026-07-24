import { createBrowserClient } from "@supabase/ssr";
import { getSupabaseConfig } from "@/config/env";

export function createClient() {
  const { url, anonKey, isConfigured } = getSupabaseConfig();

  if (!isConfigured) {
    // Return dummy client factory during unconfigured foundation state
    return createBrowserClient(
      "https://unconfigured.supabase.local",
      "unconfigured-key"
    );
  }

  return createBrowserClient(url, anonKey);
}
