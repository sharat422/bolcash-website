import { expect, test } from "@playwright/test";

test("footer links reach the trust pages", async ({ page }) => {
  await page.goto("/");
  for (const [name, h1] of [
    ["About BolCash", "About BolCash"],
    ["Contact and grievance", "Contact and grievance"],
    ["Privacy policy", "Privacy policy"],
    ["Terms of use", "Terms of use"],
  ] as const) {
    await page.goto("/");
    await page.locator("footer").getByRole("link", { name, exact: true }).click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(h1);
  }
});

test("contact page shows the app's contact details and no draft note", async ({ page }) => {
  await page.goto("/contact/");
  await expect(page.getByText("support@bolcash.com").first()).toBeVisible();
  await expect(page.getByText("privacy@bolcash.com").first()).toBeVisible();
  await expect(page.getByText("Contact details copied from the app")).toHaveCount(0);
});

test("privacy and terms show no draft note", async ({ page }) => {
  for (const path of ["/privacy/", "/terms/"]) {
    await page.goto(path);
    await expect(page.getByText(/not yet reviewed by a lawyer/)).toHaveCount(0);
  }
});
