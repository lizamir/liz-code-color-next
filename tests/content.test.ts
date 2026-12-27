import { BOOT } from "@/lib/siteHead";
import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import * as content from "@/content";

const { MARQUEE, NAV, PROJECTS, SERVICES, SITE } = content;

// Rules the site's copy has to keep. These are product decisions, so a failure here means the text needs a second look.
describe("content rules", () => {
  it("gives every project a unique address", () => {
    const slugs = PROJECTS.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("keeps technology names out of the business site's copy", () => {
    const text = JSON.stringify([NAV, MARQUEE, SERVICES]);
    for (const word of ["React", "Next.js", "Supabase", "TypeScript", "Workato", "MuleSoft"]) {
      expect(text).not.toContain(word);
    }
  });

  it("does not name a city in public", () => {
    // the name is kept only as a hash: this repository is public too
    const city = "987adc4e64528206a18b79201ca478153b8329a914542e7be75a1747989e7122";
    const words = new Set(JSON.stringify([SITE, content]).match(/[\u05d0-\u05ea]+/g));
    // with and without the one or two letters Hebrew glues to the start of a word
    const found = [...words].filter((w) =>
      [w, w.slice(1), w.slice(2)].some((v) => createHash("sha256").update(v).digest("hex") === city),
    );
    expect(found).toHaveLength(0);
  });
});

describe("the boot script", () => {
  it("is valid JavaScript (a syntax error would switch off the saved accessibility choices)", () => {
    expect(() => new Function(BOOT)).not.toThrow();
  });
});
