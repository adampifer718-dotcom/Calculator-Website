import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const KEY = "calcnest:cookie-consent";

test.describe("cookie banner", () => {
  // Start without a saved choice (the shared config saves one for every other test).
  test.use({ storageState: { cookies: [], origins: [] } });

  test("shows until a choice is made, remembers it, and reopens from the footer", async ({ page }) => {
    await page.goto("/");
    const banner = page.getByRole("region", { name: "Cookie notice" });
    await expect(banner).toBeVisible();
    await expect(banner.getByRole("link", { name: "Cookie policy" })).toHaveAttribute("href", "/privacy");
    expect((await new AxeBuilder({ page }).include('[role="region"][aria-label="Cookie notice"]').analyze()).violations).toEqual([]);

    await banner.getByRole("button", { name: "Essential only" }).click();
    await expect(banner).toBeHidden();
    expect(await page.evaluate((key) => localStorage.getItem(key), KEY)).toBe("essential");

    await page.reload();
    await expect(page.getByRole("region", { name: "Cookie notice" })).toBeHidden();

    await page.getByRole("contentinfo").getByRole("button", { name: "Cookie settings" }).click();
    await expect(banner).toBeVisible();
    await banner.getByRole("button", { name: "Accept all" }).click();
    expect(await page.evaluate((key) => localStorage.getItem(key), KEY)).toBe("all");
  });

  test("is translated and the policy page exists in every language", async ({ page }) => {
    await page.goto("/ur/privacy");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("پرائیویسی اور کوکی پالیسی");
    await expect(page.getByRole("region", { name: "کوکی نوٹس" })).toBeVisible();
    for (const lang of ["", "/es", "/fr", "/de", "/ar", "/it", "/pt", "/nl"]) {
      const response = await page.goto(`${lang}/privacy`);
      expect(response?.status(), lang).toBe(200);
      await expect(page.getByRole("cell", { name: "NEXT_LOCALE" })).toBeVisible();
    }
  });
});
