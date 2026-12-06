import type { MetadataRoute } from "next";
import { LOCALES, HREFLANG, type Locale } from "@/content/config";
import { localizedUrl } from "@/lib/seo";

/**
 * Localized sitemap — emits every (path × existing-locale) with a per-entry
 * hreflang alternates map, so each locale's URL is discoverable AND its
 * language alternates are declared in the sitemap as well as in <head>.
 *
 * Every page exists in all four locales.
 */

type Entry = {
  path: string; // without locale prefix; "" = locale root
  locales: readonly Locale[];
  priority?: number;
  freq?: MetadataRoute.Sitemap[number]["changeFrequency"];
};

const ALL = LOCALES;

const STRUCTURED: Entry[] = [
  { path: "", locales: ALL, priority: 1.0, freq: "weekly" },
  { path: "/hire", locales: ALL, priority: 0.95, freq: "monthly" },
  { path: "/about", locales: ALL, priority: 0.8, freq: "monthly" },
  { path: "/diensten", locales: ALL, priority: 0.85, freq: "monthly" },
  {
    path: "/diensten/ai-agents-bouwen-nederland",
    locales: ALL,
    priority: 0.8,
    freq: "monthly",
  },
  { path: "/projects", locales: ALL, priority: 0.75, freq: "monthly" },
];


export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const { path, locales, priority, freq } of STRUCTURED) {
    // hreflang map shared by every locale variant of this path.
    const languages: Record<string, string> = {};
    for (const locale of locales) {
      languages[HREFLANG[locale]] = localizedUrl(locale, path);
    }

    for (const locale of locales) {
      entries.push({
        url: localizedUrl(locale, path),
        lastModified,
        changeFrequency: freq,
        priority,
        alternates: { languages },
      });
    }
  }

  return entries;
}
