import { expect, test } from "@playwright/test";

test.use({ javaScriptEnabled: false, viewport: { width: 360, height: 800 } });

test("account deletion is available without login or app installation", async ({ page }) => {
  await page.goto("/privacy/#delete-account");
  const panel = page.locator("#delete-account");
  await expect(panel).toBeInViewport();
  await expect(panel).toContainText("DELETE MY ACCOUNT");
  await expect(panel).toContainText("privacy@bolcash.com");
  const link = panel.getByRole("link", { name: "Request deletion by email" });
  const url = new URL((await link.getAttribute("href"))!);
  expect(url.protocol).toBe("mailto:");
  expect(url.pathname).toBe("privacy@bolcash.com");
  expect(url.searchParams.get("subject")).toBe("Delete my BolCash account");
  expect(url.searchParams.get("body")).toContain("associated data");
  await expect(page.locator("footer a[href='/privacy/#delete-account']")).toHaveCount(1);
});
