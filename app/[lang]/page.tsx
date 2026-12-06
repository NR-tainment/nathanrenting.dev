import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ProjectCard } from "@/components/ProjectCard";
import {
  SketchUnderline,
  SketchBox,
  MarkerHighlight,
  MarginNote,
  DrawnArrow,
  SectionReveal,
  ChalkDoodle,
} from "@/components/sketch";
import { type Locale, HREFLANG } from "@/content/config";
import { hasLocale, getDictionary } from "@/content/dictionaries";
import { buildAlternates, jsonLd, localizedUrl, SITE_URL } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const locale = lang as Locale;
  // Home root: canonical/hreflang for the locale root ("" path).
  return { alternates: buildAlternates("", locale) };
}

export default async function Home({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const locale = lang as Locale;
  const t = await getDictionary(locale, "home");
  const p = (path: string) => `/${locale}${path}`;

  const homeGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${localizedUrl(locale, "")}#webpage`,
        url: localizedUrl(locale, ""),
        name: t.meta.title ?? "Nathan Renting",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#nathan` },
        inLanguage: HREFLANG[locale],
        primaryImageOfPage: `${SITE_URL}/nathan-portret.png`,
      },
      {
        "@type": "Service",
        "@id": `${SITE_URL}/#service`,
        name: "Freelance AI automation with agents · voice and audio quality testing",
        serviceType: [
          "AI automation with AI agents",
          "Voice and audio quality testing",
        ],
        provider: { "@id": `${SITE_URL}/#nathan` },
        areaServed: "EU (remote)",
        description:
          "AI-automatiseringen met agents, gebouwd met een AI-codeerassistent (Claude Code), en het meten van spraak- en audiokwaliteit. ZZP-inhuur, 2-3 dagen per week, EU remote. Ook open voor een voltijdrol.",
        offers: {
          "@type": "Offer",
          availability: "https://schema.org/InStock",
          priceSpecification: {
            "@type": "PriceSpecification",
            minPrice: 110,
            maxPrice: 130,
            priceCurrency: "EUR",
            unitText: "HOUR",
          },
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${localizedUrl(locale, "")}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: t.work.heading,
            item: localizedUrl(locale, ""),
          },
        ],
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${localizedUrl(locale, "")}#faq`,
    inLanguage: HREFLANG[locale],
    mainEntity: t.faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  const cards = t.projects;

  return (
    <div className="max-w-3xl mx-auto px-6 py-16 md:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(homeGraph) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema) }}
      />
      {/* Hero */}
      <section className="mb-20 relative">
        <div className="font-mono text-xs uppercase tracking-widest text-cyan-400 mb-4">
          <SketchUnderline seed={3}>{t.hero.availability}</SketchUnderline>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-zinc-50 leading-tight mb-6 [hyphens:auto] sm:[hyphens:none]">
          {t.hero.headlineLead}
          <SketchUnderline seed={5}>{t.hero.headlineUnderline}</SketchUnderline>
          <ChalkDoodle
            type="waveform"
            inline
            className="ml-2 align-middle opacity-80"
          />
          {t.hero.headlineAfterDoodle}
          <span className="text-cyan-400">{t.hero.headlineAccent1}</span>
          {t.hero.headlineMid}
          <span className="text-cyan-400">{t.hero.headlineAccent2}</span>
          {t.hero.headlineTail}
        </h1>
        <p className="text-base sm:text-lg text-zinc-300 leading-relaxed mb-8 max-w-2xl">
          {t.hero.intro}
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href={p("/projects")}
            className="font-mono text-sm bg-cyan-400 text-zinc-950 px-4 py-2 rounded hover:bg-cyan-300 transition-colors"
          >
            {t.hero.ctaPrimary}
          </Link>
          <Link
            href={p("/hire")}
            className="font-mono text-sm border border-zinc-700 text-zinc-200 px-4 py-2 rounded hover:border-cyan-400 hover:text-cyan-400 transition-colors"
          >
            {t.hero.ctaSecondary}
          </Link>
        </div>

        <MarginNote position="right" rotate={-3}>
          {t.hero.marginNote}
        </MarginNote>
      </section>

      <DrawnArrow className="mb-16" />

      {/* What runs: links to the status page */}
      <SectionReveal className="mb-20 relative">
        <h2 className="font-mono text-xs uppercase tracking-widest text-zinc-500 mb-6 flex items-center gap-3">
          <ChalkDoodle type="asterisk" className="opacity-60" />
          <SketchUnderline>{t.work.heading}</SketchUnderline>
        </h2>

        <MarginNote position="right" rotate={-2}>
          {t.work.marginNote}
        </MarginNote>

        <SketchBox className="rounded-md" seed={29}>
          <ProjectCard
            href={p(cards.audiolab.href)}
            title={cards.audiolab.title}
            oneLiner={cards.audiolab.oneLiner}
            tags={cards.audiolab.tags}
            status={cards.audiolab.status}
            externalUrl={cards.audiolab.externalUrl}
          />
        </SketchBox>

        <div className="mt-4 grid md:grid-cols-2 gap-3">
          {[cards.labs, cards.audiolaunch, cards.echo, cards.games].map((c) => (
            <ProjectCard
              key={c.title}
              href={p(c.href)}
              title={c.title}
              oneLiner={c.oneLiner}
              tags={c.tags}
              status={c.status}
              externalUrl={c.externalUrl}
            />
          ))}
        </div>

        <Link
          href={p("/projects")}
          className="inline-block mt-6 font-mono text-sm text-cyan-400 hover:text-cyan-300 transition-colors"
        >
          {t.work.statusLink}
        </Link>
      </SectionReveal>

      {/* Divider between sections */}
      <div className="flex justify-center my-12 opacity-40">
        <ChalkDoodle type="divider" color="#52525b" />
      </div>

      {/* What I bring */}
      <SectionReveal className="mb-16">
        <h2 className="font-mono text-xs uppercase tracking-widest text-zinc-500 mb-6 flex items-center gap-3">
          <ChalkDoodle type="star" className="opacity-60" />
          <SketchUnderline seed={13}>{t.bring.heading}</SketchUnderline>
        </h2>
        <p className="text-zinc-300 leading-relaxed">
          <MarkerHighlight>{t.bring.highlight}</MarkerHighlight>
          {t.bring.body}
        </p>
      </SectionReveal>

      {/* Divider between sections */}
      <div className="flex justify-center my-12 opacity-40">
        <ChalkDoodle type="divider" color="#52525b" />
      </div>

      {/* FAQ */}
      <SectionReveal className="mb-16">
        <h2 className="font-mono text-xs uppercase tracking-widest text-zinc-500 mb-6 flex items-center gap-3">
          <ChalkDoodle type="asterisk" className="opacity-60" />
          <SketchUnderline seed={17}>{t.faqHeading}</SketchUnderline>
        </h2>
        <dl className="space-y-6">
          {t.faq.map((item) => (
            <div key={item.q}>
              <dt className="text-zinc-100 font-medium mb-1">{item.q}</dt>
              <dd className="text-zinc-400 leading-relaxed">{item.a}</dd>
            </div>
          ))}
        </dl>
      </SectionReveal>

      {/* Quiet CTA */}
      <SectionReveal>
        <section className="border-t border-zinc-800 pt-10">
          <p className="text-zinc-400 mb-4">{t.cta.body}</p>
          <Link
            href={p("/hire")}
            className="font-mono text-sm text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            {t.cta.link}
          </Link>
        </section>
      </SectionReveal>
    </div>
  );
}
