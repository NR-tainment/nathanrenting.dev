import type { AppKey, NumberKey, Status } from "@/content/status-data";

/**
 * Werk & status. De apps, statussen en getallen staan in content/status-data.ts;
 * hier staan alleen de woorden per taal.
 */
export type ProjectsDict = {
  meta: { title: string; description: string };
  h1: string;
  intro: string;
  howBuilt: string;
  asOfLabel: string; // "Stand"
  statusLabels: Record<Status, string>;
  groups: Record<
    "audiolab" | "labs" | "audiolaunch" | "echo" | "games",
    { heading: string; body: string }
  >;
  apps: Record<AppKey, string>; // korte toelichting per app
  numbers: {
    heading: string;
    intro: string;
    partialNote: string; // uitleg bij * (maand nog niet compleet)
    sourceLabel: string; // "Bron"
    countedLabel: string; // "Geteld op"
    methodLabel: string; // "Hoe geteld"
    rows: Record<NumberKey, { label: string; method: string }>;
    omitted: string; // wat er bewust niet staat
  };
};
