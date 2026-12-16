import { getArticlesMeta } from "@/firebase";

const SITE_URL = "https://iammrverma.com";

const STATIC_PAGES = [
  { path: "/", priority: "1.00" },
  { path: "/about", priority: "0.80" },
  { path: "/projects", priority: "0.80" },
  { path: "/saas", priority: "0.80" },
  { path: "/articles", priority: "0.80" },
  { path: "/digipin", priority: "0.70" },
];

const escapeXml = (str) =>
  String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

const urlEntry = ({ loc, lastmod, priority }) =>
  [
    "  <url>",
    `    <loc>${escapeXml(loc)}</loc>`,
    lastmod ? `    <lastmod>${lastmod}</lastmod>` : null,
    `    <priority>${priority}</priority>`,
    "  </url>",
  ]
    .filter(Boolean)
    .join("\n");

const buildSitemap = (articles) => {
  const entries = [
    ...STATIC_PAGES.map(({ path, priority }) =>
      urlEntry({ loc: `${SITE_URL}${path}`, priority })
    ),
    ...articles
      .filter((a) => a.slug)
      .map((a) =>
        urlEntry({
          loc: `${SITE_URL}/articles/${a.slug}`,
          lastmod: a.timestamp || undefined,
          priority: "0.64",
        })
      ),
  ];

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join("\n")}
</urlset>
`;
};

// Generated on request so new published articles appear without a redeploy.
export async function getServerSideProps({ res }) {
  let articles = [];
  try {
    // Server side there is no signed-in user, so only published articles come back.
    articles = (await getArticlesMeta()) || [];
  } catch (e) {
    console.error("Error building sitemap", e);
  }

  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader(
    "Cache-Control",
    "public, s-maxage=3600, stale-while-revalidate=86400"
  );
  res.write(buildSitemap(articles));
  res.end();

  return { props: {} };
}

export default function Sitemap() {
  return null;
}
