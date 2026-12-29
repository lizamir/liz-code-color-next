// All projects, in the order they appear on the site. Each one lives in its own file.

import type { Category, Project } from "./types";
import { magnia } from "./magnia";
import { adida } from "./adida";
import { moked } from "./moked";
import { maagalStudio } from "./maagal-studio";
import { ganli } from "./ganli";
import { telegramBot } from "./telegram-bot";
import { contentEngine } from "./content-engine";
import { communityOs } from "./community-os";
import { glowStudio } from "./glow-studio";
import { signatureEngine } from "./signature-engine";
import { contentDesign } from "./content-design";

export type { Category, Project };

export const CATEGORIES: { id: "all" | Category; label: string }[] = [
  { id: "all", label: "הכל" },
  { id: "web", label: "אתרים ומערכות" },
  { id: "brand", label: "מיתוג ועיצוב" },
  { id: "ai", label: "AI ואוטומציה" },
];

export const PROJECTS: Project[] = [
  magnia,
  adida,
  maagalStudio,
  ganli,
  moked,
  glowStudio,
  contentEngine,
  contentDesign,
  telegramBot,
  communityOs,
  signatureEngine,
];

/** The curated public list: only the strongest, most distinctive work. */
export const SHOWCASE: Project[] = PROJECTS.filter((p) => !p.archived);
