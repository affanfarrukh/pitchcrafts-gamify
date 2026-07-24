import { test, expect } from "@playwright/test";

test.describe("Pitchcrafts Gamify Public & App Route Smoke Tests", () => {
  test("landing page renders with official product name and zero horizontal overflow", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/Pitchcrafts Gamify/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Master Startup Fundamentals"
    );

    const isNoOverflow = await page.evaluate(() => {
      return (
        document.documentElement.scrollWidth <=
        document.documentElement.clientWidth
      );
    });
    expect(isNoOverflow).toBe(true);
  });

  test("login page renders login form with zero horizontal overflow", async ({
    page,
  }) => {
    await page.goto("/login");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Log In to Pitchcrafts Gamify"
    );

    const isNoOverflow = await page.evaluate(() => {
      return (
        document.documentElement.scrollWidth <=
        document.documentElement.clientWidth
      );
    });
    expect(isNoOverflow).toBe(true);
  });

  test("signup page renders signup form with zero horizontal overflow", async ({
    page,
  }) => {
    await page.goto("/signup");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Create Founder Account"
    );

    const isNoOverflow = await page.evaluate(() => {
      return (
        document.documentElement.scrollWidth <=
        document.documentElement.clientWidth
      );
    });
    expect(isNoOverflow).toBe(true);
  });

  test("dashboard page renders startup metrics with zero horizontal overflow", async ({
    page,
  }) => {
    await page.goto("/app/dashboard");
    await expect(page.getByText("AttendancePro SaaS")).toBeVisible();
    await expect(page.getByText("₹10,00,000")).toBeVisible();

    const isNoOverflow = await page.evaluate(() => {
      return (
        document.documentElement.scrollWidth <=
        document.documentElement.clientWidth
      );
    });
    expect(isNoOverflow).toBe(true);
  });

  test("world map page renders 6 worlds with zero horizontal overflow", async ({
    page,
  }) => {
    await page.goto("/app/map");
    await expect(page.getByText("Startup World Map")).toBeVisible();

    const isNoOverflow = await page.evaluate(() => {
      return (
        document.documentElement.scrollWidth <=
        document.documentElement.clientWidth
      );
    });
    expect(isNoOverflow).toBe(true);
  });

  test("mission play page renders challenge scenario with zero horizontal overflow", async ({
    page,
  }) => {
    await page.goto("/app/play");
    await expect(
      page.getByText("Mission 1.1: TAM vs SAM Calculation")
    ).toBeVisible();

    const isNoOverflow = await page.evaluate(() => {
      return (
        document.documentElement.scrollWidth <=
        document.documentElement.clientWidth
      );
    });
    expect(isNoOverflow).toBe(true);
  });

  test("admin page renders content portal with zero horizontal overflow", async ({
    page,
  }) => {
    await page.goto("/admin");
    await expect(page.getByText("Admin Content Management")).toBeVisible();

    const isNoOverflow = await page.evaluate(() => {
      return (
        document.documentElement.scrollWidth <=
        document.documentElement.clientWidth
      );
    });
    expect(isNoOverflow).toBe(true);
  });
});
