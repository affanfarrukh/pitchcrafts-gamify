import { test, expect } from "@playwright/test";

test.describe("Pitchcrafts Gamify Public & App Route Smoke Tests", () => {
  test("landing page renders with official product name and CTAs", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/Pitchcrafts Gamify/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Master Startup Fundamentals"
    );
  });

  test("login page renders login form", async ({ page }) => {
    await page.goto("/login");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Log In to Pitchcrafts Gamify"
    );
  });

  test("dashboard page renders startup metrics", async ({ page }) => {
    await page.goto("/app/dashboard");
    await expect(page.getByText("AttendancePro SaaS")).toBeVisible();
    await expect(page.getByText("₹10,00,000")).toBeVisible();
  });
});
