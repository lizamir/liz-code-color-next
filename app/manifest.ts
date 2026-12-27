import type { MetadataRoute } from "next";
import { SITE } from "@/content";

export const dynamic = "force-static";

/** App name and colors, for adding the site to a home screen. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.name,
    short_name: "One Thread",
    description: "ליז חג׳ג׳: מפתחת Full‑Stack, AI ואוטומציות",
    start_url: "/",
    display: "standalone",
    lang: "he",
    dir: "rtl",
    background_color: "#141416",
    theme_color: "#141416",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
