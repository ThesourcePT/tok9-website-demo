import { expect, test } from "@playwright/test";

test.describe("cookies and analytics regression", () => {
  test("locale redirect and locale cookie persistence", async ({ page, context }) => {
    await context.clearCookies();
    await page.goto("/");
    await expect(page).toHaveURL(/\/en\/?$/);

    await context.addCookies([
      {
        name: "tok9_locale",
        value: "pt",
        domain: "127.0.0.1",
        path: "/",
      },
    ]);

    await page.goto("/");
    await expect(page).toHaveURL(/\/pt\/?$/);

    await page.goto("/fr/about");
    await expect(page).toHaveURL(/\/fr\/about\/?$/);
    const cookies = await context.cookies();
    const localeCookie = cookies.find((cookie) => cookie.name === "tok9_locale");
    expect(localeCookie?.value).toBe("fr");
  });

  test("demo records consent but never loads disabled analytics", async ({ page, context }) => {
    await context.clearCookies();
    await page.goto("/en");

    const gaScript = page.locator("script#google-analytics");
    const gaConfigScript = page.locator("script#google-analytics-config");
    await expect(gaScript).toHaveCount(0);
    await expect(gaConfigScript).toHaveCount(0);

    await page.getByRole("button", { name: /reject/i }).click();
    await expect(gaScript).toHaveCount(0);
    await expect(gaConfigScript).toHaveCount(0);

    const rejectCookies = await context.cookies();
    const rejectedConsent = rejectCookies.find((cookie) => cookie.name === "tok9_cookie_consent");
    expect(rejectedConsent?.value).toBe("rejected");

    await context.clearCookies();
    await page.evaluate(() => {
      window.localStorage.removeItem("tok9_cookie_consent");
    });
    await page.goto("/en");
    await page.getByRole("button", { name: /accept/i }).click();

    await expect(gaScript).toHaveCount(0);
    await expect(gaConfigScript).toHaveCount(0);

    const acceptCookies = await context.cookies();
    const acceptedConsent = acceptCookies.find((cookie) => cookie.name === "tok9_cookie_consent");
    expect(acceptedConsent?.value).toBe("accepted");
  });
});
