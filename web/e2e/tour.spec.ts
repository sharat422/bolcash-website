import { expect, test } from "@playwright/test";

for (const javaScriptEnabled of [true, false]) {
  test.describe(`Tour with JS ${javaScriptEnabled ? "on" : "off"}`, () => {
    test.use({ javaScriptEnabled, viewport: { width: 360, height: 800 } });
    test("follows a partial payment into the daily close", async ({ page }) => {
      await page.goto("/");
      await page.getByRole("link", { name: "How it works" }).click();
      const panel = page.locator("#workflow .tour-panel:visible");
      await expect(panel).toHaveCount(1);
      await expect(panel).toContainText("Opening dues");
      await page.getByText("Credit billing", { exact: false }).first().click();
      await expect(panel).toContainText("₹8,500");
      await page.keyboard.press("ArrowRight");
      await expect(panel).toContainText("₹6,000");
      await expect(panel).toContainText("₹2,500");
      await expect(panel).toContainText("Friday");
      await page.keyboard.press("ArrowRight");
      await expect(panel).toContainText("₹48,500");
      await expect(panel.getByRole("link")).toHaveAttribute("href", "/features/");
      await page.getByText("What is a beat plan?").click();
      await expect(page.getByText(/A beat is the fixed route/)).toBeVisible();
    });
  });
}

test("mobile menu and demo link without JavaScript", async ({ browser }) => {
  const page = await browser.newPage({
    javaScriptEnabled: false,
    viewport: { width: 320, height: 700 },
    colorScheme: "dark",
  });
  await page.goto("/features/");
  const header = page.locator("header");
  await header.locator("summary[aria-label=Menu]").click();
  await expect(header.getByRole("link", { name: "Guides" })).toBeVisible();
  await expect(header.getByRole("link", { name: "हिन्दी" })).toBeVisible();
  await header.getByRole("link", { name: "Request a demo" }).click();
  await expect(page.locator("#wl-name")).toBeInViewport();
  await expect(page.locator("#wl-name")).toBeDisabled();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  await page.close();
});
