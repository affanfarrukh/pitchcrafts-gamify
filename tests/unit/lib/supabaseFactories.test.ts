import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { createClient as createBrowserClient } from "@/lib/supabase/client";
import { createClient as createServerClient } from "@/lib/supabase/server";

describe("Supabase Client Factories Unconfigured Guard", () => {
  const ORIGINAL_ENV = process.env;

  beforeEach(() => {
    process.env = { ...ORIGINAL_ENV };
    delete process.env.NEXT_PUBLIC_SUPABASE_URL;
    delete process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  });

  afterEach(() => {
    process.env = ORIGINAL_ENV;
  });

  it("throws explicit Error when browser client factory is invoked without configuration", () => {
    expect(() => createBrowserClient()).toThrowError(
      /Supabase client cannot be initialized/
    );
  });

  it("throws explicit Error when server client factory is invoked without configuration", () => {
    expect(() => createServerClient()).toThrowError(
      /Supabase server client cannot be initialized/
    );
  });
});
