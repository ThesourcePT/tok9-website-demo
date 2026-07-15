import { expect, test } from "@playwright/test";

const locales = ["en", "pt", "fr", "es", "de", "ru", "zh"] as const;

test("each locale has matching document language and canonical URL", async ({ page }) => {
  for (const locale of locales) {
    await page.goto(`/${locale}/about`);
    await expect(page.locator("html")).toHaveAttribute("lang", locale);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      `https://demo.example.com/${locale}/about/`,
    );
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content",
      `https://demo.example.com/${locale}/opengraph-image`,
    );
  }
});

test("localized legacy routes permanently redirect to canonical routes", async ({ request }) => {
  const response = await request.get("/pt/infrastructure", { maxRedirects: 0 });
  expect(response.status()).toBe(308);
  expect(response.headers().location).toBe("/pt/architecture/");
});

test("incomplete locale objects receive the English fallback", async ({ page }) => {
  await page.goto("/es/architecture");
  await expect(page.getByRole("heading", { name: "Core Architecture Overview" })).toBeVisible();

  await page.getByRole("button", { name: "Participación Institucional de Nodos" }).last().click();
  await expect(page.getByRole("heading", { name: "Institutional Node Participation" })).toBeVisible();
});

test("inactive tab content is present in the server-rendered document", async ({ request }) => {
  const response = await request.get("/en/architecture");
  expect(response.ok()).toBeTruthy();

  const html = await response.text();
  expect(html).toContain("Core Architecture Overview");
  expect(html).toContain("Infrastructure Resilience");
  expect(html).toContain("Institutional Node Participation");
});

test("only available public services are linked", async ({ page }) => {
  await page.goto("/en/transparency");
  await expect(page.locator('header a[href="https://example.com/marketplace"]')).toHaveCount(0);
  await expect(page.locator('a[href*="stat.toknine.com"]')).toHaveCount(0);
});
