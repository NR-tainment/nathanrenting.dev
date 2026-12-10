/**
 * Status van alle apps en de cijfers erachter. Taalneutraal: de getallen,
 * datums en bronnen staan alleen hier, zodat vier vertalingen nooit uit elkaar
 * lopen. De woorden (labels, uitleg) staan per taal in content/projects/<taal>.ts.
 *
 * Regels (opdracht Nathan, 6 dec 2026): geen schattingen, elk cijfer met bron
 * en datum, eigen accounts/testsleutels uitgesloten, geen persoonsgegevens.
 * Bijwerken = hier de getallen en `asOf` aanpassen, niets anders.
 */

export type Status = "live" | "beta" | "intern" | "geparkeerd";

export type AppKey =
  | "audiolabLabs"
  | "audiolabApi"
  | "audiolabMcp"
  | "audiolabNpm"
  | "audiolabPypi"
  | "audiolabLive"
  | "levellab"
  | "roomlab"
  | "noiselab"
  | "tunelab"
  | "miclab"
  | "signallab"
  | "skilllab"
  | "hearlab"
  | "audiolaunch"
  | "echo"
  | "sssst"
  | "scalo"
  | "hitmaker";

export type AppEntry = { key: AppKey; name: string; status: Status; url?: string };

const play = (id: string) => `https://play.google.com/store/apps/details?id=${id}`;

export const GROUPS: { key: "audiolab" | "labs" | "audiolaunch" | "echo" | "games"; apps: AppEntry[] }[] = [
  {
    key: "audiolab",
    apps: [
      { key: "audiolabLabs", name: "Browserlabs", status: "live", url: "https://audiolab.tools" },
      { key: "audiolabApi", name: "API", status: "live", url: "https://audiolab.tools/api" },
      { key: "audiolabMcp", name: "MCP-server", status: "live", url: "https://audiolab.tools/connect" },
      { key: "audiolabNpm", name: "npm: @audiolabtools/mcp-server", status: "live", url: "https://www.npmjs.com/package/@audiolabtools/mcp-server" },
      { key: "audiolabPypi", name: "PyPI: audiolabtools", status: "live", url: "https://pypi.org/project/audiolabtools/" },
      { key: "audiolabLive", name: "npm: @audiolabtools/live", status: "beta", url: "https://www.npmjs.com/package/@audiolabtools/live" },
    ],
  },
  {
    key: "labs",
    apps: [
      { key: "levellab", name: "LevelLab", status: "live", url: play("tools.audiolab.levellab") },
      { key: "roomlab", name: "RoomLab", status: "live", url: play("tools.audiolab.roomlab") },
      { key: "noiselab", name: "NoiseLab", status: "live", url: play("tools.audiolab.noiselab") },
      { key: "tunelab", name: "TuneLab", status: "live", url: play("tools.audiolab.tunelab") },
      { key: "miclab", name: "MicLab", status: "geparkeerd", url: play("tools.audiolab.miclab") },
      { key: "signallab", name: "SignalLab", status: "geparkeerd", url: play("tools.audiolab.signallab") },
      { key: "skilllab", name: "SkillLab", status: "geparkeerd", url: play("tools.audiolab.skilllab") },
      { key: "hearlab", name: "HearLab", status: "intern" },
    ],
  },
  {
    key: "audiolaunch",
    apps: [{ key: "audiolaunch", name: "Audio-Launch", status: "beta", url: "https://audio-launch.com" }],
  },
  {
    key: "echo",
    apps: [{ key: "echo", name: "ECHO", status: "intern" }],
  },
  {
    key: "games",
    apps: [
      { key: "scalo", name: "Scalo", status: "beta", url: play("com.nrtainment.games.scalo") },
      { key: "sssst", name: "Sssst", status: "beta", url: play("com.nrtainment.games.sssst") },
      { key: "hitmaker", name: "Hitmaker", status: "intern" },
    ],
  },
];

export type NumberKey =
  | "audiolabAccounts"
  | "audiolabApiExternal"
  | "audiolabLabSessions"
  | "labsInstalls"
  | "audiolaunchInstalls"
  | "npmMcp"
  | "pypi";

/** Eén reeks per cijfer. `period` is ISO (YYYY-MM, of YYYY-MM-DD/YYYY-MM-DD). */
export type NumberRow = {
  key: NumberKey;
  source: string; // naam van de bron, niet vertaald
  asOf: string; // ISO-datum waarop geteld
  series: { period: string; value: number; partial?: boolean }[];
};

export const NUMBERS: NumberRow[] = [
  {
    key: "audiolabAccounts",
    source: "Supabase (AudioLab)",
    asOf: "2026-12-10",
    series: [
      { period: "2026-07", value: 7 },
      { period: "2026-08", value: 16 },
      { period: "2026-09", value: 16 },
      { period: "2026-10", value: 21 },
      { period: "2026-11", value: 28 },
      { period: "2026-12", value: 7, partial: true },
    ],
  },
  {
    key: "audiolabApiExternal",
    source: "Supabase (AudioLab)",
    asOf: "2026-12-06",
    series: [{ period: "2026-11-06/2026-12-06", value: 60 }],
  },
  {
    key: "audiolabLabSessions",
    source: "PostHog (EU)",
    asOf: "2026-12-06",
    series: [
      { period: "2026-07", value: 15 },
      { period: "2026-08", value: 61 },
      { period: "2026-09", value: 61 },
      { period: "2026-10", value: 90 },
      { period: "2026-11", value: 70 },
    ],
  },
  {
    key: "labsInstalls",
    source: "Google Play Console",
    asOf: "2026-12-02",
    series: [
      { period: "2026-08", value: 9 },
      { period: "2026-09", value: 273 },
      { period: "2026-10", value: 821 },
      { period: "2026-11", value: 1088 },
    ],
  },
  {
    key: "audiolaunchInstalls",
    source: "Google Play Console",
    asOf: "2026-12-02",
    series: [
      { period: "2026-07", value: 40 },
      { period: "2026-08", value: 203 },
      { period: "2026-09", value: 382 },
      { period: "2026-10", value: 236 },
      { period: "2026-11", value: 322 },
    ],
  },
  {
    key: "npmMcp",
    source: "npm",
    asOf: "2026-12-09",
    series: [
      { period: "2026-07", value: 796 },
      { period: "2026-08", value: 608 },
      { period: "2026-09", value: 659 },
      { period: "2026-10", value: 1227 },
      { period: "2026-11", value: 1570 },
      { period: "2026-12", value: 357, partial: true },
    ],
  },
  {
    key: "pypi",
    source: "PyPI (pypistats.org)",
    asOf: "2026-12-09",
    series: [
      { period: "2026-10", value: 139, partial: true },
      { period: "2026-11", value: 273 },
      { period: "2026-12", value: 33, partial: true },
    ],
  },
];
