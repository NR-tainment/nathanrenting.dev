/**
 * Home page content contract. NL (./nl.ts) is the source of truth and defines
 * this shape; EN is seeded now (from the retired app/en summary), DE/FR follow
 * in the fan-out. All JSX/components stay in the page — only these strings vary.
 */
export type Faq = { q: string; a: string };

export type ProjectCardContent = {
  href: string; // path WITHOUT locale prefix, e.g. "/projects#audiolab"
  title: string;
  oneLiner: string;
  tags: string[];
  status: string;
  externalUrl?: string;
};

export type HomeDict = {
  meta: {
    /** Used for the WebPage JSON-LD `name`. Title/description come from layout
     *  defaults unless a locale overrides them here. */
    title?: string;
    description?: string;
  };
  hero: {
    availability: string;
    // headline is split around inline <SketchUnderline>/<ChalkDoodle> markup
    headlineLead: string; // "AI-automatisering met "
    headlineUnderline: string; // "audio-achtergrond"
    headlineAfterDoodle: string; // ". " (punctuation between doodle and accents)
    headlineAccent1: string; // "Agent-systemen"
    headlineMid: string; // ", "
    headlineAccent2: string; // "meten"
    headlineTail: string; // ", en de techniek eronder."
    intro: string;
    ctaPrimary: string;
    ctaSecondary: string;
    marginNote: string;
  };
  work: {
    heading: string;
    marginNote: string;
    statusLink: string; // link naar /projects (status + cijfers)
  };
  projects: {
    audiolab: ProjectCardContent;
    labs: ProjectCardContent;
    audiolaunch: ProjectCardContent;
    echo: ProjectCardContent;
    games: ProjectCardContent;
  };
  bring: {
    heading: string;
    highlight: string; // "Vreemde combo"
    body: string; // text after the highlight
  };
  faqHeading: string;
  faq: Faq[];
  cta: {
    body: string;
    link: string;
  };
};
