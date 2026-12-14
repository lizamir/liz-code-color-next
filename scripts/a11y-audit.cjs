// Run with the site served (npm run dev, or the static out/ folder): npm run audit:contrast
// Contrast audit: every visible text against its real (composited) background, at rest and while hovered.
// usage: node a11y-audit.cjs <baseUrl> <mode day|night> <path,path,...> [--no-hover]
// eslint-disable-next-line @typescript-eslint/no-require-imports -- a plain Node script
const { chromium } = require("playwright");
const [base, mode, paths, flag] = process.argv.slice(2);

const MEASURE = () => {
  const parse = (c) => {
    const m = c.match(/rgba?\(([^)]+)\)/);
    if (!m) {
      const m2 = c.match(/color\(srgb ([\d.]+) ([\d.]+) ([\d.]+)(?: \/ ([\d.]+))?\)/);
      if (m2) return [m2[1] * 255, m2[2] * 255, m2[3] * 255, m2[4] === undefined ? 1 : +m2[4]];
      return null;
    }
    const p = m[1]
      .split(/[ ,/]+/)
      .filter(Boolean)
      .map(Number);
    return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1];
  };
  const over = (top, bot) => {
    const a = top[3];
    return [top[0] * a + bot[0] * (1 - a), top[1] * a + bot[1] * (1 - a), top[2] * a + bot[2] * (1 - a), 1];
  };
  const lum = (c) => {
    const f = (v) => {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]);
  };
  const ratio = (a, b) => {
    const x = lum(a),
      y = lum(b);
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  };
  const bgOf = (el) => {
    const chain = [];
    for (let n = el; n && n.nodeType === 1; n = n.parentElement) chain.push(n);
    let bg = parse(getComputedStyle(document.documentElement).backgroundColor) || [255, 255, 255, 1];
    if (bg[3] < 1) bg = over(bg, [255, 255, 255, 1]);
    let image = false;
    for (const n of chain.reverse()) {
      const cs = getComputedStyle(n);
      const c = parse(cs.backgroundColor);
      if (c && c[3] > 0) bg = over(c, bg);
      if (
        cs.backgroundImage &&
        cs.backgroundImage !== "none" &&
        !/linear-gradient\(rgba?\([^)]*\) 1px/.test(cs.backgroundImage)
      )
        image = true;
    }
    return { bg, image };
  };
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return false;
    for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
      const cs = getComputedStyle(n);
      if (cs.visibility === "hidden" || cs.display === "none" || +cs.opacity < 0.15) return false;
    }
    return true;
  };
  const name = (el) => {
    let s = el.tagName.toLowerCase();
    if (el.id) s += "#" + el.id;
    const cls = (el.getAttribute("class") || "")
      .split(/\s+/)
      .filter((c) => c && c.length < 22 && !c.includes("["))
      .slice(0, 3);
    if (cls.length) s += "." + cls.join(".");
    return s;
  };
  window.__check = (root) => {
    const out = [];
    const els = [root, ...root.querySelectorAll("*")];
    for (const el of els) {
      const own = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
      if (!own || !visible(el)) continue;
      const cs = getComputedStyle(el);
      if (cs.color === "rgba(0, 0, 0, 0)" || el.closest("svg,canvas,[data-a11y-skip],.ws-in,.devices,[role=img] img"))
        continue;
      const fg = parse(cs.color);
      const { bg, image } = bgOf(el);
      if (!fg || image) continue;
      const f = fg[3] < 1 ? over(fg, bg) : fg;
      const r = ratio(f, bg);
      const size = parseFloat(cs.fontSize),
        w = +cs.fontWeight;
      const large = size >= 24 || (size >= 18.66 && w >= 700);
      const need = large ? 3 : 4.5;
      if (r < need) {
        const sec = el.closest("section[id],header,footer,aside,nav,[data-ws]");
        out.push({
          el: name(el),
          sec: sec ? name(sec) : "",
          text: el.textContent.trim().replace(/\s+/g, " ").slice(0, 40),
          ratio: +r.toFixed(2),
          need,
          fg: cs.color,
          bg: `rgb(${bg.slice(0, 3).map(Math.round).join(",")})`,
        });
      }
    }
    return out;
  };
};

module.exports = { MEASURE };
if (require.main === module)
  (async () => {
    const b = await chromium.launch({ channel: "chrome" });
    const all = [];
    for (const path of paths.split(",")) {
      const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
      await p.addInitScript((m) => {
        localStorage.setItem("liz-lammy-greeted", "1");
        localStorage.setItem("liz-mode", m);
      }, mode);
      await p.goto(base + path, { waitUntil: "networkidle" });
      // show everything that waits for a scroll reveal, so it can be measured
      await p.addStyleTag({
        content:
          "nextjs-portal{display:none!important} .reveal,.reveal *{opacity:1!important} [data-rise] .rw>span{transform:none!important} .cursor,.cur{display:none!important}",
      });
      await p.waitForTimeout(2500);
      await p.evaluate(MEASURE);
      // walk the page so lazy parts mount
      const H = await p.evaluate(() => document.body.scrollHeight);
      for (let y = 0; y < H; y += 700) {
        await p.evaluate((yy) => scrollTo(0, yy), y);
        await p.waitForTimeout(120);
      }
      await p.evaluate(() => scrollTo(0, 0));
      await p.waitForTimeout(600);
      const rest = await p.evaluate(() => window.__check(document.body));
      rest.forEach((r) => all.push({ page: path, state: "rest", ...r }));
      if (flag !== "--no-hover") {
        const n = await p.evaluate(() => {
          const list = [...document.querySelectorAll("a[href], button, summary, label:has(input), [role=tab]")].filter(
            (el) => !el.closest("[aria-hidden=true]"),
          );
          list.forEach((el, i) => el.setAttribute("data-hv", i));
          return list.length;
        });
        for (let i = 0; i < n; i++) {
          const loc = p.locator(`[data-hv="${i}"]`);
          try {
            const ok = await loc.evaluate((el) => {
              el.scrollIntoView({ block: "center" });
              const r = el.getBoundingClientRect();
              return r.width > 2 && r.height > 2 && getComputedStyle(el).visibility !== "hidden";
            });
            if (!ok) continue;
            await loc.hover({ timeout: 1500, force: true });
            await p.waitForTimeout(380);
            const res = await loc.evaluate((el) => window.__check(el));
            res.forEach((r) => all.push({ page: path, state: "hover", ...r }));
          } catch {}
        }
        await p.mouse.move(1, 1);
      }
      await p.close();
    }
    // de-duplicate identical findings
    const seen = new Set();
    const uniq = all.filter((f) => {
      const k = [f.page, f.state, f.el, f.text].join("|");
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });
    console.log(`${mode}: ${uniq.length} findings`);
    uniq.forEach((f) =>
      console.log(
        `[${f.page} ${f.state}] ${f.ratio}/${f.need}  ${f.sec}  >  ${f.el}  "${f.text}"  fg ${f.fg} bg ${f.bg}`,
      ),
    );
    await b.close();
  })();
