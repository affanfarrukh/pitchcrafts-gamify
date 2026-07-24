export interface SupabaseConfig {
  url: string;
  anonKey: string;
  isConfigured: boolean;
}

const TEMPLATE_PATTERNS = [
  "your-supabase-project",
  "your-anon-key",
  "your-service-role-key",
  "placeholder",
  "unconfigured",
  "example",
];

export function getSupabaseConfig(): SupabaseConfig {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() || "";
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() || "";

  if (!url || !anonKey) {
    return { url: "", anonKey: "", isConfigured: false };
  }

  const isTemplateUrl = TEMPLATE_PATTERNS.some((pattern) =>
    url.toLowerCase().includes(pattern)
  );

  const isTemplateKey = TEMPLATE_PATTERNS.some((pattern) =>
    anonKey.toLowerCase().includes(pattern)
  );

  const isValidUrl =
    (url.startsWith("https://") || url.startsWith("http://")) && !isTemplateUrl;

  const isConfigured = isValidUrl && !isTemplateKey && anonKey.length >= 10;

  return {
    url: isConfigured ? url : "",
    anonKey: isConfigured ? anonKey : "",
    isConfigured,
  };
}
