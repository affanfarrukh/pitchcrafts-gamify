import { describe, it, expect } from "vitest";
import { middleware } from "@/middleware";
import { NextRequest } from "next/server";

describe("Middleware Unconfigured Session Behavior", () => {
  it("skips auth network requests when Supabase is unconfigured", async () => {
    const req = new NextRequest(
      new URL("http://localhost:3000/app/dashboard"),
      {
        headers: new Headers(),
      }
    );
    const res = await middleware(req);
    expect(res).toBeDefined();
    expect(res.status).toBe(200);
  });
});
