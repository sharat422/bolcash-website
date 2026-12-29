import { expect, test } from "@playwright/test";

const content = [
  "/features/",
  "/business/",
  "/business/distributor/",
  "/guides/",
  "/guides/gst-slabs-explained/",
  "/tools/",
  "/tools/gst-calculator/",
  "/download/",
  "/about/",
];

const play = "https://play.google.com/store/apps/details?id=com.syntaro.aismartcashbook";

for (const path of [...content, "/guides/recording-partial-payments/"]) {
  test(`${path} offers Android open testing, QR and WhatsApp sharing`, async ({ page }) => {
    await page.goto(path);
    const cta = page.locator("#download");
    await expect(cta).toHaveCount(1);
    await expect(
      cta.getByRole("link", { name: "Join open testing on Google Play" }),
    ).toHaveAttribute("href", /^\/go\/play\?src=.+/);
    await expect(cta.getByRole("link", { name: "Share on WhatsApp" })).toBeVisible();
    await expect(cta.getByRole("img", { name: /QR code/ })).toBeVisible();
    await expect(page.locator('a[href^="/go/appstore"]')).toHaveCount(0);
  });
}

test("all homepage languages link to the same Play listing and each other", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  const paths = ["/", "/hi/", "/te/", "/kn/", "/ta/"];
  for (const path of paths) {
    await page.goto(path);
    await expect(page.locator("main").getByRole("link", { name: /Google Play/ })).toHaveAttribute(
      "href",
      play,
    );
    await page.evaluate(() => document.fonts.ready.then(() => undefined));
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
      path,
    ).toBeLessThanOrEqual(360);
    for (const alt of paths) {
      const lang = alt === "/" ? "en" : alt.slice(1, 3);
      await expect(page.locator(`head link[hreflang="${lang}-IN"]`)).toHaveAttribute(
        "href",
        "https://www.bolcash.com" + alt,
      );
    }
    if (path === "/") {
      const app = await page
        .locator('script[type="application/ld+json"]')
        .evaluateAll((nodes) =>
          nodes
            .map((node) => JSON.parse(node.textContent!))
            .find((value) => value["@type"] === "SoftwareApplication"),
        );
      expect(app.downloadUrl).toBe(play);
    }
  }
});

test("the Play redirect and manual fallback target Bolcash", async ({ request }) => {
  const response = await request.get("/go/play/?src=download-qr");
  const html = await response.text();
  expect(html).toContain(`http-equiv="refresh" content="0;url=${play}"`);
  expect(html).toContain(`href="${play}"`);
  expect(html).toContain('name="robots" content="noindex');
});

test("the App Store stays disabled", async ({ page }) => {
  await page.goto("/go/appstore/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "BolCash is not on the App Store yet",
  );
  await expect(page.locator('meta[http-equiv="refresh"]')).toHaveCount(0);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
});
