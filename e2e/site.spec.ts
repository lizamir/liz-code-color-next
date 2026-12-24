import { expect, test } from "@playwright/test";

test("the business site leads to the technical page", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("הסוכן קובע");
  await page.getByRole("link", { name: "למגייסים" }).first().click();
  await expect(page).toHaveURL(/\/dev\/$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Full‑Stack");
});

test("the brief writes a ready message", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("יש לי").fill("סטודיו");
  await page.getByRole("button", { name: "יומן ותזכורות" }).click();
  await expect(page.locator("#message")).toContainText("היי ליז, יש לי סטודיו, ואני רוצה יומן ותזכורות.");
  await expect(page.getByRole("link", { name: "לפתוח בוואטסאפ" })).toHaveAttribute("href", /wa\.me.*text=/);
});

test("recruiters see the lead project, every project and the code", async ({ page }) => {
  await page.goto("/dev/");
  await expect(page.getByRole("heading", { name: /מוקד/ })).toBeVisible();
  await expect(page.locator("#dev-projects li")).toHaveCount(7);
  await expect(page.locator("#dev-projects").getByRole("link", { name: /לקוד של ADIDA/ })).toHaveAttribute(
    "href",
    /github\.com\/lizamir\/adida/,
  );
});

test("a project page keeps the stack folded at the end", async ({ page }) => {
  await page.goto("/work/ganli/");
  const tech = page.locator("details", { hasText: "הצד הטכני" });
  await expect(tech).not.toHaveAttribute("open");
  await tech.locator("summary").click();
  await expect(tech.getByRole("list", { name: "טכנולוגיות" })).toBeVisible();
});

test("a project runs live in its page, on a computer or a phone", async ({ page }) => {
  await page.goto("/work/glow-studio/");
  const frame = page.locator(".cl-frame");
  await expect(page.locator('iframe[title="GLOW STUDIO, האתר החי"]')).toHaveCount(1);
  await page.getByRole("button", { name: "טלפון" }).click();
  await expect(frame).toHaveClass(/is-phone/);
  await expect(page.getByRole("button", { name: "טלפון" })).toHaveAttribute("aria-pressed", "true");
});

test("the CV opens from the technical page", async ({ page }) => {
  await page.goto("/dev/");
  await page
    .getByRole("link", { name: /קורות חיים/ })
    .first()
    .click();
  await expect(page).toHaveURL(/\/resume\/$/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("the phone menu opens and closes with Escape", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  // the label switches between open and close, so find it by the menu it controls
  const burger = page.locator('button[aria-controls="mobile-menu"]');
  await burger.click();
  await expect(burger).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(burger).toHaveAttribute("aria-expanded", "false");
});

test("a service opens its working example, by keyboard too", async ({ page }) => {
  await page.goto("/");
  const booking = page.getByRole("button", { name: "וואטסאפ ויומן" });
  await booking.focus();
  await page.keyboard.press("Enter");
  await expect(booking).toHaveAttribute("aria-expanded", "true");
  await page.getByRole("button", { name: "16:30" }).click();
  await expect(page.getByText("התור נקבע: יום שלישי, 16:30")).toBeVisible();
});

test("Ganli shows each role its own screen", async ({ page }) => {
  await page.goto("/");
  await page.locator("#ganli").getByRole("button", { name: "הורה" }).click();
  await expect(page.getByRole("img", { name: /המסך של הורה/ })).toBeVisible();
});

test("the night is readable without motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  for (const time of ["23:47", "01:12", "03:26", "05:04"]) {
    await expect(page.locator("#night, [aria-labelledby=night-title]").getByText(time, { exact: true })).toBeVisible();
  }
});
