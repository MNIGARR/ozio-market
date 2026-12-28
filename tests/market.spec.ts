import { test, expect } from "@playwright/test";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { catalog, productOf, venueOf, venues } from "../lib/catalog";
import { couponOf, couponProblem, totalsOf, lineKey } from "../lib/order";
import { recipes, weeklyRecipe } from "../lib/recipes";

test("recipe data references real catalog items, images and unique slugs", () => {
  expect(new Set(recipes.map(r => r.slug)).size).toBe(recipes.length);
  for (const r of recipes) {
    expect(existsSync(join(process.cwd(), "public", r.image))).toBeTruthy();
    expect(r.steps.length).toBeGreaterThan(2);
    expect(r.ingredients.length).toBeGreaterThan(3);
    if (r.venue) expect(venueOf(r.venue)).toBeDefined();
    for (const ingredient of r.ingredients) if (ingredient.product) expect(productOf(ingredient.product), ingredient.product).toBeDefined();
  }
  expect(weeklyRecipe(100000).slug).not.toBe(weeklyRecipe(100000 + 7 * 1440).slug);
});

test("catalog product images and options exist", () => {
  const missing = [...new Set(catalog.flatMap(p => [p.image, ...p.groups.flatMap(g => g.choices.flatMap(c => c.image ? [c.image] : []))]).filter(src => !existsSync(join(process.cwd(), "public", src))))];
  expect(missing).toEqual([]);
});

test("home animation stops, switches manually, and preserves navigation", async ({ page }) => {
  await page.goto("/");
  const hero = page.getByRole("region", { name: "OZİO xidmətləri" });
  await expect(hero.getByRole("heading", { name: "Hər şey OZİO-da" })).toBeVisible();
  await hero.getByRole("button", { name: "Animasiyanı dayandır" }).click();
  await expect(hero.getByRole("button", { name: "Animasiyanı davam etdir" })).toBeVisible();
  await hero.getByRole("button", { name: "Market", exact: true }).click();
  await expect(hero.getByRole("heading", { name: "Təzəlik qapında" })).toBeVisible();
  await hero.getByRole("button", { name: "Kuryer", exact: true }).click();
  await expect(hero.getByRole("link", { name: "Kuryer çağır" })).toHaveAttribute("href", "/kuryer");
  await hero.getByRole("button", { name: "Restoranlar", exact: true }).click();
  await hero.getByRole("link", { name: "Yemək sifariş et" }).click();
  await expect(page).toHaveURL(/\/restoranlar$/);
  await expect(page.getByRole("region", { name: "Günün seçimi" })).toBeVisible();
});

test("home carousel auto-advances and reduced motion stays still", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Dadın yeni dünyası" })).toBeVisible({ timeout: 10000 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  const hero = page.getByRole("region", { name: "OZİO xidmətləri" });
  await expect(hero.getByRole("button", { name: "Animasiyanı dayandır" })).toBeDisabled();
  await expect(hero.getByRole("heading", { name: "Hər şey OZİO-da" })).toBeVisible();
  await expect(hero).not.toHaveAttribute("data-playing", "true");
  await hero.getByRole("button", { name: "Market", exact: true }).click();
  await expect(hero.getByRole("heading", { name: "Təzəlik qapında" })).toBeVisible();
});

test("recipes filter, search, detail, checklist and product dialog work", async ({ page }) => {
  await page.goto("/reseptler");
  await expect(page.getByRole("heading", { name: "OZİO reseptləri" })).toBeVisible();
  await expect(page.getByRole("status").filter({ hasText: "11 resept" })).toBeVisible();
  await page.getByRole("button", { name: "Trend", exact: true }).click();
  await expect(page.getByRole("status").filter({ hasText: "3 resept" })).toBeVisible();
  await page.getByRole("searchbox", { name: "Resept axtar" }).fill("xiyar");
  await expect(page.getByRole("status").filter({ hasText: "2 resept" })).toBeVisible(); // tako da turşu xiyar istifadə edir
  await page.getByRole("searchbox", { name: "Resept axtar" }).fill("not-a-recipe");
  await expect(page.getByText("Bu seçimə uyğun resept tapılmadı.")).toBeVisible();
  await page.getByRole("button", { name: "Filtrləri sıfırla" }).click();
  await page.getByRole("link", { name: /Marqarita pizza/ }).click();
  await expect(page.getByRole("heading", { name: "Marqarita pizza" })).toBeVisible();
  const check = page.getByRole("checkbox", { name: /Mozzarella/ });
  await check.check();
  await expect(page.getByRole("status").filter({ hasText: "1 / 8" })).toBeVisible();
  await page.getByRole("button", { name: "Mozzarella: məhsula bax" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.getByRole("dialog").getByRole("button", { name: /Səbətə at/ }).click();
  await expect(page.getByRole("link", { name: /Səbət, 1 məhsul/ })).toBeVisible();
  await page.reload();
  await expect(page.getByRole("link", { name: /Səbət, 1 məhsul/ })).toBeVisible();
});

test("global search returns recipes, empty state works, invalid route returns 404", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("searchbox", { name: "Axtarış" }).fill("marqarita");
  await page.getByRole("searchbox", { name: "Axtarış" }).press("Enter");
  await expect(page.getByRole("heading", { name: "Reseptlər", exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: /Marqarita pizza/ })).toBeVisible();
  await page.goto("/axtar?q=xyznotfound");
  await expect(page.getByText(/Heç nə tapılmadı/)).toBeVisible();
  const response = await page.goto("/reseptler/does-not-exist");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("banner")).toHaveCount(1);
});

test("restaurant filters, cart quantity, address, checkout validation and demo order", async ({ page }) => {
  await page.goto("/restoranlar?nov=pizza");
  await expect(page.getByRole("group", { name: "Növ" }).getByRole("button", { name: "Pizza" })).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("group", { name: "Növ" }).getByRole("button", { name: "Burger", exact: true }).click();
  await expect(page.getByRole("link", { name: "McDonald's", exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "Pizza evi", exact: true })).toHaveCount(0);
  await page.goto("/mekan/mcdonalds");
  await page.getByRole("button", { name: "Big Mac", exact: true }).click();
  await page.getByRole("dialog").getByRole("button", { name: /Səbətə at/ }).click();
  await page.getByRole("link", { name: /Səbət, 1 məhsul/ }).click();
  await expect(page.getByRole("heading", { name: "Səbət", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Big Mac: birini əlavə et" }).click();
  await expect(page.getByRole("link", { name: /Səbət, 2 məhsul/ })).toBeVisible();
  await page.getByRole("link", { name: "Sifarişi rəsmiləşdir" }).click();
  await page.getByRole("button", { name: /Sifariş ver/ }).click();
  await expect(page.getByText("Çatdırılma ünvanını əlavə edin.")).toBeVisible();
  await page.getByRole("main").getByRole("button", { name: "Ünvan əlavə et" }).click();
  await page.getByLabel("Küçə və bina").fill("QA test küçəsi 12");
  await page.getByRole("button", { name: "Ünvanı yadda saxla" }).click();
  await page.getByLabel("Ad", { exact: true }).fill("QA test");
  await page.getByLabel("Telefon", { exact: true }).fill("050 123 45 67");
  await page.getByRole("button", { name: /Sifariş ver/ }).click();
  await expect(page).toHaveURL(/\/sifaris\/OZ-/);
  await expect(page.getByRole("link", { name: /Səbət, 0 məhsul/ })).toBeVisible();
});

test("mobile layout, recipes navigation and dark mode", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Hər şey OZİO-da" })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(1);
  await page.getByRole("navigation", { name: "Bölmələr", exact: true }).getByRole("link", { name: "Reseptlər" }).click();
  await expect(page.getByRole("heading", { name: "OZİO reseptləri" })).toBeVisible();
  await page.getByRole("button", { name: "Qara rejim" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.goto("/reseptler/marqarita-pizza");
  await expect(page.getByRole("heading", { name: "Marqarita pizza" })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(1);
});


test("all main shop, venue and recipe routes respond", async ({ request }) => {
  const routes = ["/", "/restoranlar", "/magazalar", "/kuryer", "/kupon", "/plus", "/qehremanlar", "/onlar", "/komek", "/profil", "/sifarisler", "/sebet",
    ...venues.map(v => `/mekan/${v.id}`), ...recipes.map(r => `/reseptler/${r.slug}`)];
  for (let i = 0; i < routes.length; i += 8) {
    await Promise.all(routes.slice(i, i + 8).map(async route => {
      const response = await request.get(route);
      expect(response.status(), route).toBe(200);
    }));
  }
});

test("coupon minimum, first-order rule and cart subtotal are consistent", () => {
  const venue = venueOf("mcdonalds")!;
  const item = productOf("mcdonalds.bigmac")!;
  const coupon = couponOf("SALAM20")!;
  const lines = [{ key: lineKey(item.id, []), product: item.id, choices: [], qty: 2 }];
  expect(couponProblem(coupon, venue, 14, 0)).not.toBeNull();
  expect(couponProblem(coupon, venue, 20, 1)).not.toBeNull();
  expect(couponProblem(coupon, venue, 17.8, 0)).toBeNull();
  const totals = totalsOf(venue, lines, coupon);
  expect(totals.items).toBe(17.8);
  expect(totals.discount).toBe(3.56);
  expect(totals.total).toBe(15.74);
});

test("320px mobile home controls and recipe links fit without page overflow", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const hero = page.getByRole("region", { name: "OZİO xidmətləri" });
  await expect(hero.getByRole("button", { name: "Kuryer", exact: true })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(1);
  await hero.getByRole("button", { name: "Kuryer", exact: true }).click();
  await expect(hero.getByRole("link", { name: "Kuryer çağır" })).toBeVisible();
  await page.goto("/reseptler");
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(1);
});
