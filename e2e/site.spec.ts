import { expect, test, type Page } from "@playwright/test";

test("the business site leads to the technical page", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("הסוכן עונה");
  await page
    .locator("#process")
    .getByRole("link", { name: /למגייסים/ })
    .click();
  await expect(page).toHaveURL(/\/dev\/$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Full‑Stack");
});

test("the brief writes a ready message", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("איזה עסק יש לכם?").fill("סטודיו");
  await page.getByRole("button", { name: "יומן ותזכורות" }).click();
  await expect(page.locator("#contact .plate b")).toHaveText("סטודיו");
  await expect(page.locator("#message")).toContainText("היי ליז, יש לי סטודיו, ואני רוצה יומן ותזכורות.");
  await expect(page.getByRole("link", { name: "לפתוח בוואטסאפ" })).toHaveAttribute("href", /wa\.me.*text=/);
});

test("recruiters see the lead project, every project and the code", async ({ page }) => {
  await page.goto("/dev/");
  await expect(page.getByRole("heading", { name: /מוקד/ })).toBeVisible();
  await expect(page.locator("#dev-projects li")).toHaveCount(8);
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
  // the room slides in; a click in the middle of the ride would make Playwright scroll the page elsewhere
  const slot = page.locator("#services").getByRole("button", { name: "16:30" });
  await expect(slot).toBeInViewport({ ratio: 1 });
  await page.waitForTimeout(1500);
  await slot.click();
  await expect(page.getByText("התור נקבע: יום שלישי, 16:30")).toBeVisible();
});

test("Ganli shows each role its own screen", async ({ page }) => {
  await page.goto("/");
  await page.locator("#ganli").getByRole("button", { name: "הורה" }).click();
  await expect(page.getByRole("img", { name: /המסך של הורה/ })).toBeVisible();
});

/** What a part of the film's text looks like right now: 0 is hidden, 1 is there. */
const seen = (page: Page, part: string) =>
  page.locator(`.film-${part}`).evaluate((el) => Number(getComputedStyle(el).opacity));

test("scrolling flies the film from the old shop to the lit screens", async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("liz-intro", "1"));
  await page.goto("/");
  await expect(page.locator(".film canvas")).not.toHaveClass(/opacity-0/);
  expect(await seen(page, "hero")).toBe(1);
  const fly = (part: number) =>
    page
      .locator(".film")
      .evaluate((el, p) => scrollTo(0, p * (el as HTMLElement).offsetHeight - p * innerHeight), part);
  await fly(0.3);
  await expect.poll(() => seen(page, "then")).toBe(1);
  expect(await seen(page, "hero")).toBe(0);
  await fly(1);
  await expect.poll(() => seen(page, "now")).toBe(1);
  await expect
    .poll(() => page.locator(".film-panel").evaluateAll((all) => all.map((el) => getComputedStyle(el).opacity).join()))
    .toBe("1,1,1,1,1");
});

test("a press on the thread flies the whole film", async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("liz-intro", "1"));
  await page.goto("/");
  await page.waitForTimeout(500);
  await page.getByRole("button", { name: "לראות איך זה עובד" }).press("Enter");
  await expect.poll(() => seen(page, "now"), { timeout: 15000 }).toBe(1);
});

test("without motion the film is two pictures with every word", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".film canvas")).toHaveCount(0);
  for (const name of [/תלוי בכם/, /רק חכם/, /הכול קורה מעצמו/])
    await expect(page.getByRole("heading", { name })).toBeVisible();
});

test("an old tool can be pulled, and it swings back", async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("liz-intro", "1"));
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await ride(page, "#services", 0, 0.85);
  await page.waitForTimeout(2500);
  const tool = page.locator(".pull-thing").first();
  const box = (await tool.boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width / 2 - 160, box.y + box.height / 2, { steps: 8 });
  await page.waitForTimeout(400);
  expect(box.x - (await tool.boundingBox())!.x).toBeGreaterThan(40);
  await page.mouse.up();
  await expect.poll(async () => Math.abs((await tool.boundingBox())!.x - box.x), { timeout: 12000 }).toBeLessThan(6);
});

test("scrolling turns an old tool into today's, and the switch turns it back", async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("liz-intro", "1"));
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await ride(page, "#services", 1, 0.85);
  const room = page.locator(".pull-room").nth(1);
  const [was, now] = [room.getByRole("button", { name: /פנקס/ }), room.getByRole("button", { name: /יומן שמתמלא/ })];
  await expect(now).toHaveAttribute("aria-pressed", "true", { timeout: 15000 });
  const picture = () => room.locator("canvas").evaluate((c: HTMLCanvasElement) => c.toDataURL().length);
  await page.waitForTimeout(1500);
  const today = await picture();
  await was.press("Enter");
  await expect(was).toHaveAttribute("aria-pressed", "true");
  await page.waitForTimeout(1500);
  expect(await picture()).not.toBe(today);
  // and a slide of the switch, like a finger would
  const b = (await room.locator(".turn-switch").boundingBox())!;
  await page.mouse.move(b.x + b.width * 0.75, b.y + 20);
  await page.mouse.down();
  await page.mouse.move(b.x + b.width * 0.3, b.y + 20, { steps: 6 });
  await page.mouse.up();
  await expect(now).toHaveAttribute("aria-pressed", "true");
});

test("on phones with the browser's bars open every scene still moves with the scroll", async ({ browser }) => {
  for (const [width, height] of [
    [375, 547],
    [360, 560],
    [393, 659],
    [430, 739],
  ]) {
    const page = await browser.newPage({ viewport: { width, height }, isMobile: true, hasTouch: true });
    await page.addInitScript(() => sessionStorage.setItem("liz-intro", "1"));
    await page.goto("/");
    await page.waitForTimeout(600);
    await expect(page.locator(".scene[data-flat]"), `${width}x${height}`).toHaveCount(0);
    const to = (id: string, part: number) =>
      page.evaluate(
        ([id, part]) => {
          const el = document.querySelector<HTMLElement>(id as string)!;
          const stage = el.querySelector<HTMLElement>(".scene-stage")!;
          const y = el.getBoundingClientRect().top + scrollY + Number(part) * (el.offsetHeight - stage.offsetHeight);
          scrollTo({ top: y, behavior: "instant" });
        },
        [id, part],
      );
    await to("#services", 0.75);
    await expect(page.locator("#services").getByRole("button", { name: "CRM", exact: true })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    const door = () =>
      page.locator(".mag-view").evaluate((e) => parseFloat(getComputedStyle(e).getPropertyValue("--door")));
    await to("#agent", 0.3);
    await expect.poll(door).toBe(0);
    await to("#agent", 0.6);
    await expect.poll(door).toBe(1);
    // the same request on the project's own page
    await page.goto("/work/magnia/");
    await page.waitForTimeout(600);
    await expect(page.locator(".scene[data-flat]"), `${width}x${height}, project page`).toHaveCount(0);
    const cut = () => page.locator(".flag-range").evaluate((el: HTMLInputElement) => Number(el.value));
    await to("#request", 0.3);
    await expect.poll(cut).toBe(0);
    await to("#request", 0.52);
    await expect.poll(cut).toBe(100);
    await page.close();
  }
});

test("the site stays on the glass of the laptop in a window of any shape", async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("liz-intro", "1"));
  for (const [width, height] of [
    [1440, 1100],
    [1000, 900],
    [717, 937],
    [390, 844],
  ]) {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await page.evaluate(() => {
      const el = document.querySelector("#process") as HTMLElement;
      scrollTo({ top: el.getBoundingClientRect().top + scrollY + el.offsetHeight - innerHeight, behavior: "instant" });
    });
    await expect
      .poll(
        () =>
          page.evaluate(() => {
            const pic = document.querySelector(".loom-pic")!.getBoundingClientRect();
            const on = document.querySelector(".loom-live > div")!.getBoundingClientRect();
            return Math.max(Math.abs(pic.width - on.width), Math.abs(pic.left - on.left), Math.abs(pic.top - on.top));
          }),
        { timeout: 10000 },
      )
      .toBeLessThan(2);
  }
});

test("the front of the flagship slides aside and shows the system behind it", async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("liz-intro", "1"));
  for (const [width, height] of [
    [1440, 900],
    [1280, 680],
    [390, 844],
    [375, 547],
    [360, 560],
  ]) {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    const flag = page.locator("#agent");
    await expect(flag).toContainText("חנות לדוגמה");
    // pinned at every size, or scrolling would not move it
    await expect(flag).not.toHaveAttribute("data-flat");
    const door = () =>
      flag.locator(".mag-view").evaluate((e) => parseFloat(getComputedStyle(e).getPropertyValue("--door")));
    await flag.getByRole("button", { name: "מעצבים" }).click();
    await expect.poll(door).toBe(0);
    await flag.getByRole("button", { name: "מטפלים" }).click();
    await expect.poll(door).toBe(1);
    await expect(flag.locator(".mag-back picture[data-on] img")).toHaveAttribute("data-shot", "file");
    await flag.getByRole("button", { name: "עורכים" }).click();
    await expect.poll(door).toBe(0);
    // the words have a floor of their own, under the screen
    const gap = await flag.evaluate(
      (e) =>
        e.querySelector(".mag-words")!.getBoundingClientRect().top -
        e.querySelector(".mag-win")!.getBoundingClientRect().bottom,
    );
    expect(gap).toBeGreaterThanOrEqual(0);
  }
  await expect(page.locator("#agent").getByRole("link", { name: "איך זה בנוי" })).toHaveAttribute(
    "href",
    "/work/magnia/",
  );
});

test("one request of the flagship, and the thread opens the new kitchen", async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("liz-intro", "1"));
  await page.goto("/work/magnia/");
  const flag = page.locator("#request");
  await expect(flag).toContainText("נוצרו ב־AI");
  await ride(page, "#request", 2, 0.7);
  const thread = flag.getByRole("slider");
  await expect(thread).toBeEnabled();
  await thread.focus();
  await thread.press("End");
  await expect
    .poll(() => flag.locator(".flag-photo").evaluate((e) => parseFloat(e.style.getPropertyValue("--cut"))))
    .toBe(100);
  await flag.getByRole("button", { name: "סוגר את התיק" }).click();
  await expect(flag.getByText("תיק מוכן לפגישה")).toBeVisible();
});

test("requests keep arriving at the last picture, and can be stopped", async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("liz-intro", "1"));
  await page.goto("/");
  await page.evaluate(() => {
    const film = document.querySelector<HTMLElement>("#top")!;
    scrollTo({ top: film.offsetHeight - innerHeight - 5, behavior: "instant" });
  });
  const film = page.locator("#top");
  await expect(film.locator('button[aria-pressed="true"]')).toHaveText("יש תור מחר?", { timeout: 8000 });
  await film.getByRole("button", { name: "עצירת התנועה" }).click();
  const running = () =>
    film.evaluate((el) => el.getAnimations({ subtree: true }).filter((a) => a.playState === "running").length);
  await expect.poll(running).toBe(0);
  // a visitor's own press is still answered
  await film.getByRole("button", { name: "אפשר להזיז?" }).click();
  await expect(film.locator('[aria-live="polite"]')).toContainText("כן, לחמישי");
  await expect.poll(running).toBeGreaterThan(0);
});

/** Scrolls a pinned scene to the middle of one of its steps. */
const ride = (page: Page, scene: string, step: number, pace = 0.55) =>
  page.evaluate(
    ([q, i, unit]) => {
      const el = document.querySelector(q as string)!;
      const y = el.getBoundingClientRect().top + scrollY + ((i as number) + 0.5) * (unit as number) * innerHeight;
      scrollTo({ top: y, behavior: "instant" });
    },
    [scene, step, pace] as const,
  );

test("scrolling pulls the thread, turns the keys and weaves the cloth", async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("liz-intro", "1"));
  await page.goto("/");
  await ride(page, "#services", 5, 0.85);
  await expect(page.locator("#services").getByRole("heading", { name: /מערכת שלמה$/, level: 3 })).toBeVisible();
  await ride(page, "#ganli", 2, 0.75);
  await expect(page.getByRole("img", { name: /המסך של הורה/ })).toBeVisible();
  await ride(page, "#process .scene", 3, 1.1);
  await expect(page.locator("#process .scene")).toHaveAttribute("data-step", "3");
});

test("without motion nothing is pinned, and the buttons move every scene", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".scene[data-flat]")).toHaveCount(5);
  await page.locator("#process").getByRole("button", { name: "מסירה וליווי" }).click();
  await expect(page.locator("#process .scene")).toHaveAttribute("data-step", "3");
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
  await ride(page, "#ganli", 1, 0.75);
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

test("the opening fits every screen", async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("liz-intro", "1"));
  for (const [width, height] of [
    [1440, 900],
    [1280, 560],
    [844, 390],
    [320, 568],
  ]) {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await page.waitForTimeout(400);
    const h1 = (await page.getByRole("heading", { level: 1 }).boundingBox())!;
    expect(h1.y).toBeGreaterThan(70);
    const button = (await page.getByRole("button", { name: "לראות איך זה עובד" }).boundingBox())!;
    expect(button.y + button.height).toBeLessThanOrEqual(height);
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

test("on phones no words lie on the film's screens or on the kitchen, and the bar leaves the titles", async ({
  page,
}) => {
  for (const [width, height] of [
    [375, 547],
    [393, 675],
    [430, 739],
  ]) {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await page.evaluate(() => {
      const film = document.querySelector<HTMLElement>("#top")!;
      scrollTo({ top: film.offsetHeight - innerHeight - 5, behavior: "instant" });
    });
    await expect(page.locator(".film-stage")).toHaveAttribute("data-now", "");
    const gap = () =>
      page.evaluate(() => {
        const low = [...document.querySelectorAll(".film-panel")].map((p) => p.getBoundingClientRect().bottom);
        return document.querySelector(".film-now")!.getBoundingClientRect().top - Math.max(...low);
      });
    await expect.poll(gap).toBeGreaterThan(-4);

    await page.goto("/work/magnia/");
    for (const part of [0.1, 0.3, 0.7, 0.95]) {
      await page.evaluate((part) => {
        const el = document.querySelector<HTMLElement>("#request")!;
        const run = el.offsetHeight - el.querySelector<HTMLElement>(".scene-stage")!.offsetHeight;
        scrollTo({ top: el.getBoundingClientRect().top + scrollY + run * part, behavior: "instant" });
      }, part);
      const under = () =>
        page.evaluate(() => {
          const frame = document.querySelector(".flag-frame")!.getBoundingClientRect();
          const card = document.querySelector('.flag-card[aria-hidden="false"]')!.getBoundingClientRect();
          const note = document.querySelector(".flag-show figcaption")!.getBoundingClientRect();
          const seen = parseFloat(getComputedStyle(document.querySelector(".flag-frame")!).getPropertyValue("--seen"));
          return card.top >= frame.top + (frame.height * seen) / 100 && card.bottom <= note.top + 1;
        });
      await expect.poll(under).toBe(true);
    }
  }
  await page.mouse.wheel(0, -40);
  await expect(page.locator("header").first()).not.toHaveClass(/translateY\(-140%\)/);
  await expect(page.locator("header").first()).toHaveClass(/translateY\(-140%\)/, { timeout: 5000 });
});
