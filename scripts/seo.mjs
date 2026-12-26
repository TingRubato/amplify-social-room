/**
 * [INPUT]: depends on nothing
 * [OUTPUT]: exports ORIGIN, ROUTES, headTags(route) and sitemap()
 * [POS]: the single source of prerendered routes and their search metadata. prerender.mjs is its only caller.
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
export const ORIGIN = "https://www.evonneweinhaus.com";

// Every fact here is visible on the site: the About section, the book cover and the social links.
const AUTHOR_AND_BOOK = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${ORIGIN}/#website`,
      url: `${ORIGIN}/`,
      name: "Evonne Weinhaus",
      publisher: { "@id": `${ORIGIN}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${ORIGIN}/#person`,
      name: "Evonne Weinhaus",
      url: `${ORIGIN}/`,
      jobTitle: ["Author", "Professional Speaker", "Family Consultant"],
      knowsAbout: ["Parent-teen communication", "Parenting teenagers", "Conflict resolution"],
      sameAs: [
        "https://www.youtube.com/channel/UCayytkuU0vGaHshfmKsmF2w",
        "https://www.facebook.com/evonneweinhaus/",
        "https://www.instagram.com/evonneweinhaus/",
      ],
    },
    {
      "@type": "Book",
      "@id": `${ORIGIN}/#book`,
      name: "Stop Struggling with Your Teen",
      author: [{ "@id": `${ORIGIN}/#person` }, { "@type": "Person", name: "Karen Friedman" }],
      inLanguage: "en",
    },
  ],
};

// path: router path. url: the address the host serves with status 200.
// text: must appear in the HTML. chunk: lazy page chunk whose CSS must load before first paint.
export const ROUTES = [
  {
    path: "/",
    url: `${ORIGIN}/`,
    file: "index.html",
    text: "connect MORE and argue LESS",
    title: "Evonne Weinhaus | Stop Struggling with Your Teen",
    description:
      "Author and speaker Evonne Weinhaus helps parents argue less and connect more with their teens. Explore the book, free videos and speaking topics.",
    jsonLd: AUTHOR_AND_BOOK,
  },
  {
    path: "/speakings",
    url: `${ORIGIN}/speakings/`,
    file: "speakings/index.html",
    text: "Speaking Topics",
    chunk: "SpeakingPage",
    title: "Parenting & Workplace Speaker | Evonne Weinhaus",
    description:
      "Workshops, keynotes and retreats on parent-teen conflict, workplace negotiation and communication. See topics and what participants take away.",
  },
];

const escape = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

export const headTags = ({ title, description, url, jsonLd }) =>
  [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    jsonLd && `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, "\\u003c")}</script>`,
  ]
    .filter(Boolean)
    .join("\n    ");

export const sitemap = () =>
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map(({ url }) => `  <url><loc>${url}</loc></url>`).join("\n")}
</urlset>
`;
