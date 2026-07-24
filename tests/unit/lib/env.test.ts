import { describe, it, expect } from "vitest";
import { getSupabaseConfig } from "@/config/env";

describe("Environment Configuration Module", () => {
  it("detects unconfigured or missing environment variables safely", () => {
    const config = getSupabaseConfig();
    expect(config).toHaveProperty("isConfigured");
    expect(typeof config.isConfigured).toBe("boolean");
  });
});
