import { describe, expect, it } from "vitest";
import { FAQ, SITE } from "@/content";
import { answer } from "@/components/features/lammy/chat/brain";
import { HOME_TOUR } from "@/components/features/lammy/tour/steps";

describe("Lammy's answers", () => {
  it("quotes the site's own price answer and offers WhatsApp", () => {
    const r = answer("כמה זה עולה???");
    const price = FAQ.find((f) => f.q === "כמה זה עולה?")!.a;
    expect(r.text).toContain(price);
    expect(r.actions?.some((a) => a.kind === "link" && a.href.startsWith(SITE.whatsapp))).toBe(true);
  });

  it("starts the tour when asked", () => {
    expect(answer("סיור באתר").actions?.[0].kind).toBe("tour");
  });

  it("matches short words only as whole words, with a Hebrew prefix", () => {
    expect(answer("יש לכם בוט?").text).toContain("עוזר");
    expect(answer("מה עם הבוט").text).toContain("עוזר");
    // "הי" hides inside "היא" and must not turn this into a greeting
    expect(answer("היא אוהבת חתולים").mood).toBe("sad");
  });

  it("admits when she does not know, and passes the question to Liz", () => {
    const r = answer("מה מזג האוויר מחר?");
    expect(r.mood).toBe("sad");
    const link = r.actions?.[0];
    expect(link?.kind === "link" && decodeURIComponent(link.href)).toContain("מה מזג האוויר מחר?");
  });

  it("knows where she comes from and links to the content engine", () => {
    const r = answer("מאיפה את?");
    expect(r.actions?.some((a) => a.kind === "link" && a.href === "/work/content-engine/")).toBe(true);
  });

  it("asks back on an empty question", () => {
    expect(answer("   ").mood).toBe("thinking");
  });
});

describe("Lammy's tour", () => {
  it("only stops at sections that exist on the home page", () => {
    const ids = ["#top", "#services", "#work", "#automation", "#process", "#faq", "#contact"];
    HOME_TOUR.forEach((s) => expect(ids).toContain(s.hash));
  });
});
