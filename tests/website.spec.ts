import { expect, test } from "@playwright/test";

const DEFAULT_LOCALE = "en";
const SUPPORTED_LOCALES = ["en", "pt", "fr", "es", "de", "ru", "zh"] as const;

const localizedPath = (path: string, locale = DEFAULT_LOCALE) => {
  if (path === "/") return `/${locale}`;
  return `/${locale}${path.startsWith("/") ? path : `/${path}`}`;
};

test("home renders institutional hero and capabilities", async ({ page }) => {
  await page.goto(localizedPath("/"));
  await expect(page.getByRole("heading", { name: /Digital Infrastructure for Regulated Asset Markets/i })).toBeVisible();
  await expect(page.getByRole("heading", { name: /Core Capabilities/i })).toBeVisible();
  await expect(page.getByRole("heading", { name: /Institutional Operating Model/i })).toBeVisible();
});

test("navigation hides disabled external services without wallet dependencies", async ({ page }) => {
  await page.goto(localizedPath("/"));
  const header = page.locator("header");
  await expect(header.getByRole("link", { name: "Overview" })).toHaveCount(1);
  await expect(header.getByRole("link", { name: "Architecture" })).toHaveCount(1);
  await expect(header.getByRole("link", { name: "Participation" })).toHaveCount(1);
  await expect(header.getByRole("link", { name: "Market Layer" })).toHaveCount(0);
  await expect(header.getByRole("link", { name: "Sell" })).toHaveCount(0);
  await expect(header.getByRole("link", { name: "Portfolio" })).toHaveCount(0);
});

test("footer exposes institutional links and contacts", async ({ page }) => {
  await page.goto(localizedPath("/"));
  const footer = page.locator("footer");
  await expect(footer.getByRole("link", { name: /Architecture/i })).toBeVisible();
  await expect(footer.getByRole("link", { name: /Integration/i })).toBeVisible();
  await expect(footer.getByRole("link", { name: /Participation/i })).toBeVisible();
  await expect(footer.getByRole("link", { name: /^Market Layer$/i })).toHaveCount(0);
  await expect(footer.getByRole("link", { name: /support@toknine\.com/i })).toBeVisible();
});

test("locale-prefixed public routes are reachable", async ({ page }) => {
  for (const locale of SUPPORTED_LOCALES) {
    await page.goto(localizedPath("/regulatory", locale));
    await expect(page).toHaveURL(new RegExp(`/${locale}/regulatory/?$`));
    await expect(page.locator("main h1").first()).toBeVisible();
  }
});
