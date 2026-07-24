import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { getSupabaseConfig } from "@/config/env";

describe("Environment Configuration Module", () => {
  const ORIGINAL_ENV = process.env;

  beforeEach(() => {
    process.env = { ...ORIGINAL_ENV };
  });

  afterEach(() => {
    process.env = ORIGINAL_ENV;
  });

  it("returns unconfigured when environment variables are missing or empty", () => {
    delete process.env.NEXT_PUBLIC_SUPABASE_URL;
    delete process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    const config = getSupabaseConfig();
    expect(config.isConfigured).toBe(false);
  });

  it("returns unconfigured when whitespace-only values are supplied", () => {
    process.env.NEXT_PUBLIC_SUPABASE_URL = "   ";
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "   ";
    const config = getSupabaseConfig();
    expect(config.isConfigured).toBe(false);
  });

  it("returns unconfigured when template URL and template key are supplied", () => {
    process.env.NEXT_PUBLIC_SUPABASE_URL =
      "https://your-supabase-project.supabase.co";
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "your-anon-key-here";
    const config = getSupabaseConfig();
    expect(config.isConfigured).toBe(false);
  });

  it("returns unconfigured when valid URL is paired with template key", () => {
    process.env.NEXT_PUBLIC_SUPABASE_URL = "https://app-project.supabase.co";
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "your-anon-key-here";
    const config = getSupabaseConfig();
    expect(config.isConfigured).toBe(false);
  });

  it("returns configured when valid HTTPS URL and non-template key are supplied", () => {
    process.env.NEXT_PUBLIC_SUPABASE_URL = "https://myrealproject.supabase.co";
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY =
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.validkey";
    const config = getSupabaseConfig();
    expect(config.isConfigured).toBe(true);
    expect(config.url).toBe("https://myrealproject.supabase.co");
  });
});
