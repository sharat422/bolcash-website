import { expect, test } from "@playwright/test";

test("robots.txt allows everything and points to the sitemap", async ({ request }) => {
  const res = await request.get("/robots.txt");
  expect(res.ok()).toBe(true);
  const text = await res.text();
  expect(text).toContain("Allow: /");
  expect(text).toContain("Sitemap: https://www.bolcash.com/sitemap.xml");
  expect(text).not.toMatch(/^Disallow:\s*\/\s*$/m);
});

test("every URL in sitemap.xml is a real page, and noindex pages are left out", async ({
  request,
}) => {
  const res = await request.get("/sitemap.xml");
  expect(res.ok()).toBe(true);
  const xml = await res.text();
  const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]!).pathname);
  expect(paths.length).toBeGreaterThan(40);
  expect(paths).toContain("/");
  expect(paths).toContain("/guides/recording-partial-payments/");
  expect(paths.some((p) => p.startsWith("/styleguide") || p.startsWith("/go/"))).toBe(false);
  for (const p of paths) {
    const page = await request.get(p);
    expect(page.status(), p).toBe(200);
    const html = await page.text();
    expect(html, p).toContain(`rel="canonical" href="https://www.bolcash.com${p}"`);
    expect(html, p).not.toMatch(/TODO:\s*verify/i);
    expect(html, p).not.toMatch(/<meta name="robots" content="[^"]*noindex/);
  }
});

test("favicon is linked and served", async ({ page, request }) => {
  await page.goto("/");
  await expect(page.locator('link[rel="icon"]')).toHaveAttribute("href", "/favicon.svg");
  const res = await request.get("/favicon.svg");
  expect(res.ok()).toBe(true);
  expect(res.headers()["content-type"]).toContain("svg");
  expect(await res.text()).toContain("<svg");
});

test("home page title, language and Open Graph match the hero", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "en-IN");
  await expect(page).toHaveTitle("Bolcash — FMCG Distributor App for Collections & Retailer Dues");
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
    "content",
    "Bolcash — FMCG Distributor App for Collections & Retailer Dues",
  );
  const description = await page.locator('meta[name="description"]').getAttribute("content");
  expect(description).toMatch(/^Track retailer bills, cash and UPI collections/);
  await expect(page.locator('meta[property="og:description"]')).toHaveAttribute(
    "content",
    /^Track retailer bills, cash and UPI collections/,
  );
});

test("other pages get their own Open Graph title and URL", async ({ page }) => {
  await page.goto("/guides/gst-slabs-explained/");
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
    "content",
    "GST rates (slabs) explained",
  );
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
    "content",
    "https://www.bolcash.com/guides/gst-slabs-explained/",
  );
});
