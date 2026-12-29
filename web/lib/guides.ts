import { readCollection } from "./content";
import type { FactId } from "./facts";

export type Guide = {
  order: number;
  slug: string;
  title: string;
  summary: string;
  updated: string; // YYYY-MM-DD
  taxLegal: boolean; // adds the "confirm with a CA" note
  reviewed?: boolean; // Internal editorial status, independent of public display.
  facts: FactId[];
  sections: { heading: string; paragraphs: string[] }[];
  tools: string[];
  related: string[];
  sources: { name: string; url: string }[];
};

// Guide copy lives in /content/guides/<slug>.json.
export const getGuides = () => readCollection<Guide>("guides");

export const guideHref = (slug: string) => `/guides/${slug}/`;
