import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SketchBox, MarginNote, SectionReveal, ChalkDoodle } from "@/components/sketch";
import { type Locale } from "@/content/config";
import { hasLocale, getDictionary } from "@/content/dictionaries";
import { GROUPS, NUMBERS, type Status } from "@/content/status-data";
import { buildAlternates } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const locale = lang as Locale;
  const t = await getDictionary(locale, "projects");
  return {
    title: t.meta.title,
    description: t.meta.description,
    alternates: buildAlternates("/projects", locale),
  };
}

const STATUS_STYLE: Record<Status, string> = {
  live: "text-emerald-400 border-emerald-800",
  beta: "text-cyan-400 border-cyan-800",
  intern: "text-amber-400 border-amber-800",
  geparkeerd: "text-zinc-400 border-zinc-700",
};

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const locale = lang as Locale;
  const t = await getDictionary(locale, "projects");

  const month = new Intl.DateTimeFormat(locale, { month: "short", year: "numeric", timeZone: "UTC" });
  const day = new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  const num = new Intl.NumberFormat(locale);
  const periodLabel = (p: string) =>
    p.includes("/")
      ? p.split("/").map((d) => day.format(new Date(d))).join(" → ")
      : month.format(new Date(`${p}-01`));

  return (
    <div className="max-w-3xl mx-auto px-6 py-16 md:py-20">
      <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-zinc-50 mb-4">
        {t.h1}
      </h1>
      <p className="text-zinc-400 mb-4">{t.intro}</p>
      <p className="text-zinc-300 mb-2">{t.howBuilt}</p>
      <p className="font-mono text-xs text-zinc-500 mb-12">{t.asOfLabel}</p>

      {GROUPS.map((group, gi) => (
        <SectionReveal key={group.key} className="mb-10" >
          <section id={group.key}>
            <h2 className="text-xl font-semibold tracking-tight text-zinc-100 mb-1">
              {t.groups[group.key].heading}
            </h2>
            <p className="text-sm text-zinc-400 mb-4">{t.groups[group.key].body}</p>
            <SketchBox className="rounded-md" seed={11 + gi * 6}>
              <ul className="divide-y divide-zinc-800">
                {group.apps.map((app) => (
                  <li key={app.key} className="px-4 py-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="font-medium text-zinc-100">
                      {app.url ? (
                        <a
                          href={app.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-cyan-400 underline decoration-zinc-700 hover:decoration-cyan-400 transition-colors"
                        >
                          {app.name}
                        </a>
                      ) : (
                        app.name
                      )}
                    </span>
                    <span
                      className={`text-[10px] font-mono uppercase tracking-widest border rounded px-1.5 py-0.5 ${STATUS_STYLE[app.status]}`}
                    >
                      {t.statusLabels[app.status]}
                    </span>
                    <span className="basis-full text-sm text-zinc-400">{t.apps[app.key]}</span>
                  </li>
                ))}
              </ul>
            </SketchBox>
          </section>
        </SectionReveal>
      ))}

      <div className="flex justify-center my-12 opacity-40">
        <ChalkDoodle type="divider" color="#52525b" />
      </div>

      <SectionReveal className="relative">
        <section id="cijfers">
          <h2 className="text-xl font-semibold tracking-tight text-zinc-100 mb-2">
            {t.numbers.heading}
          </h2>
          <MarginNote position="right" rotate={-2}>
            {t.numbers.partialNote}
          </MarginNote>
          <p className="text-sm text-zinc-400 mb-8">{t.numbers.intro}</p>

          <div className="space-y-8">
            {NUMBERS.map((row) => {
              const words = t.numbers.rows[row.key];
              const max = Math.max(...row.series.map((s) => s.value));
              return (
                <div key={row.key} className="border border-zinc-800 rounded-md p-4">
                  <h3 className="text-sm font-medium text-zinc-100 mb-3">{words.label}</h3>
                  <ul className="space-y-1 mb-3">
                    {row.series.map((s) => (
                      <li key={s.period} className="grid grid-cols-[7.5rem_1fr_3.5rem] sm:grid-cols-[11rem_1fr_4rem] items-center gap-3 font-mono text-xs">
                        <span className="text-zinc-400">{periodLabel(s.period)}{s.partial ? " *" : ""}</span>
                        <span className="h-2 rounded-sm bg-zinc-900 overflow-hidden" aria-hidden="true">
                          <span
                            className="block h-full bg-cyan-500/70"
                            style={{ width: `${Math.max(2, (s.value / max) * 100)}%` }}
                          />
                        </span>
                        <span className="text-right text-zinc-100 tabular-nums">{num.format(s.value)}</span>
                      </li>
                    ))}
                  </ul>
                  <dl className="text-xs text-zinc-500 space-y-1">
                    <div><dt className="inline font-mono">{t.numbers.sourceLabel}: </dt><dd className="inline">{row.source}</dd></div>
                    <div><dt className="inline font-mono">{t.numbers.countedLabel}: </dt><dd className="inline">{day.format(new Date(row.asOf))}</dd></div>
                    <div><dt className="inline font-mono">{t.numbers.methodLabel}: </dt><dd className="inline">{words.method}</dd></div>
                  </dl>
                </div>
              );
            })}
          </div>

          <p className="mt-8 text-xs text-zinc-500">{t.numbers.omitted}</p>
        </section>
      </SectionReveal>
    </div>
  );
}
