import { expect, test, type Page } from "@playwright/test";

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
  await expect(page.locator("#contact .shop-name")).toHaveText("סטודיו");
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
  await expect(booking).toHaveAttribute("aria-pressed", "true");
  await page.locator("#services").getByRole("button", { name: "16:30" }).click();
  await expect(page.getByText("התור נקבע: יום שלישי, 16:30")).toBeVisible();
});

test("Ganli shows each role its own screen", async ({ page }) => {
  await page.goto("/");
  await page.locator("#ganli").getByRole("button", { name: "הורה" }).click();
  await expect(page.getByRole("img", { name: /המסך של הורה/ })).toBeVisible();
});

const story = [/לפתוח את החלון/, "16:30", "לסגור את החלון", /לפתוח את החלון/, "לתת לו לענות", "לסגור את החלון"];
const ending = [/לפתוח את החלון/, "אחזור אליה בבוקר", "לסגור את החלון", /להפוך את השלט/];

test("three windows become bookings, and the building opens as a full calendar", async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("liz-intro", "1"));
  await page.goto("/");
  for (const name of [...story, ...ending]) await page.getByRole("button", { name }).first().click();
  await expect(page.getByRole("heading", { name: /היומן מלא/ })).toBeVisible();
  await expect(page.locator('[data-cell="3-2"]')).toContainText("נועה");
  await expect(page.locator('[data-cell="2-4"]')).toContainText("לחזור לדנה");
});

test("the night works without motion, by keyboard", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.getByRole("button", { name: /לפתוח את החלון/ }).focus();
  for (let step = 1; step <= 10; step++) {
    await page.keyboard.press("Enter");
    await expect(page.locator(".story-stage")).toHaveAttribute("data-step", String(step));
    await expect(page.locator(".story [data-next]")).toBeFocused();
  }
  await expect(page.getByRole("heading", { name: /היומן מלא/ })).toBeVisible();
});

test("scrolling alone tells the whole night", async ({ page }) => {
  await page.goto("/");
  await page.mouse.move(400, 300);
  for (let i = 0; i < 60 && (await page.locator(".story-stage").getAttribute("data-step")) !== "10"; i++) {
    await page.mouse.wheel(0, 200);
    await page.waitForTimeout(60);
  }
  await expect(page.getByRole("heading", { name: /היומן מלא/ })).toBeVisible();
});

/** Scrolls a pinned scene to the middle of one of its steps. */
const ride = (page: Page, scene: string, step: number) =>
  page.evaluate(
    ([q, i]) => {
      const el = document.querySelector(q as string)!;
      const y = el.getBoundingClientRect().top + scrollY + ((i as number) + 0.5) * 0.55 * innerHeight;
      scrollTo({ top: y, behavior: "instant" });
    },
    [scene, step] as const,
  );

test("scrolling rides the lift, turns the keys and builds the shop", async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("liz-intro", "1"));
  await page.goto("/");
  await ride(page, "#services", 5);
  await expect(page.locator("#services").getByRole("heading", { name: "מערכת שלמה", exact: true })).toBeVisible();
  await ride(page, "#ganli", 2);
  await expect(page.getByRole("img", { name: /המסך של הורה/ })).toBeVisible();
  await ride(page, "#process .scene", 3);
  await expect(page.locator("#process .shop")).toHaveAttribute("data-stage", "3");
});

test("without motion nothing is pinned, and the buttons move every scene", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".scene[data-flat]")).toHaveCount(3);
  await page.locator("#process").getByRole("button", { name: "מסירה וליווי" }).click();
  await expect(page.locator("#process .shop")).toHaveAttribute("data-stage", "3");
  await page.goto("/dev/");
  await page.getByRole("button", { name: /BotCamp/ }).click();
  await expect(page.getByRole("heading", { name: /BotCamp/ })).toBeVisible();
});

test("a link from another page lands on its section, pinned or not", async ({ page }) => {
  for (const reducedMotion of ["no-preference", "reduce"] as const) {
    await page.emulateMedia({ reducedMotion });
    await page.goto("/work/ganli/");
    for (const id of ["services", "faq"]) {
      await page.goto(`/#${id}`);
      await page.waitForTimeout(900);
      const top = await page.locator(`#${id}`).evaluate((el) => el.getBoundingClientRect().top);
      expect(Math.abs(top)).toBeLessThan(130);
      await page.goto("/work/ganli/");
    }
  }
});

test("turning the phone or stopping motion keeps the section on the screen", async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("liz-intro", "1"));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await ride(page, "#ganli", 1);
  await page.waitForTimeout(300);
  const seen = () =>
    page.locator("#ganli").evaluate((el) => {
      const r = el.getBoundingClientRect();
      return r.top < innerHeight / 2 && r.bottom > innerHeight / 2;
    });
  await page.setViewportSize({ width: 844, height: 390 });
  await page.waitForTimeout(900);
  expect(await seen()).toBe(true);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(900);
  expect(await seen()).toBe(true);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.waitForTimeout(900);
  expect(await seen()).toBe(true);
});

test("the page scrolls on every phone height, also when a scene only just does not fit", async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("liz-intro", "1"));
  for (const [width, height] of [
    [320, 568],
    [375, 553],
    [390, 570],
    [414, 572],
  ]) {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await page.waitForTimeout(400);
    await page.mouse.move(150, 300);
    for (let i = 0; i < 8; i++) {
      await page.mouse.wheel(0, 400);
      await page.waitForTimeout(60);
    }
    await page.waitForTimeout(500);
    expect(await page.evaluate(() => scrollY)).toBeGreaterThan(1500);
  }
});

test("a section link, then another page, without motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#services");
  await page.waitForTimeout(600);
  await page.getByRole("link", { name: "למגייסים" }).first().click();
  await expect(page).toHaveURL(/\/dev\//);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("a low window opens its room on the screen", async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("liz-intro", "1"));
  for (const [width, height] of [
    [1280, 632],
    [1280, 560],
    [844, 390],
    [320, 568],
  ]) {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await page.waitForTimeout(400);
    await expect(page.getByRole("heading", { level: 1 })).toBeInViewport();
    await page.getByRole("button", { name: /לפתוח את החלון/ }).click();
    await page.waitForTimeout(1300);
    await expect(page.locator(".story-room [data-next]")).toBeInViewport();
  }
});

test("reload and back return to the same section when scenes are flat", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 });
  await page.goto("/#services");
  await page.waitForTimeout(700);
  await page.mouse.move(150, 300);
  await page.mouse.wheel(0, 10);
  await page.waitForTimeout(1500); // the smooth scrolling comes to rest
  await page.locator("#faq").evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
  await page.waitForTimeout(400);
  const top = () => page.locator("#faq").evaluate((el) => Math.abs(el.getBoundingClientRect().top));
  expect(await top()).toBeLessThan(200);
  await page.reload();
  await page.waitForTimeout(1200);
  expect(await top()).toBeLessThan(200);
  await page.goto("/work/ganli/");
  await page.goBack();
  await page.waitForTimeout(1200);
  expect(await top()).toBeLessThan(200);
});

test("a plain link after a reload elsewhere opens the page at its top", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 });
  await page.addInitScript(() => sessionStorage.setItem("liz-intro", "1"));
  await page.goto("/");
  await page.waitForTimeout(500);
  await page.locator("#faq").evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
  await page.waitForTimeout(400);
  await page.goto("/work/ganli/");
  await page.reload();
  await page.locator('header a[href="/"]').first().click();
  await page.waitForTimeout(1500);
  expect(await page.evaluate(() => scrollY)).toBeLessThan(50);
});

test("the footer word keeps its size with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.evaluate(() => scrollTo({ top: document.body.scrollHeight, behavior: "instant" }));
  await page.waitForTimeout(800);
  const heights = await page.evaluate(async () => {
    const seen = new Set<number>();
    for (let i = 0; i < 40; i++) {
      seen.add(document.documentElement.scrollHeight);
      await new Promise(requestAnimationFrame);
    }
    return seen.size;
  });
  expect(heights).toBe(1);
});
