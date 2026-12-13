// Plain JavaScript (not next.config.ts) so the config loads on hosts where Next.js
// falls back to its WASM compiler, such as Hostinger's Node.js hosting (old glibc).
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

// Keep in sync with PRODUCTION_ORIGIN and originProblem() in src/lib/site.ts.
const PRODUCTION_ORIGIN = "https://hourlytosalarycalculator.net";

function resolveSiteUrl(env) {
  const explicit = env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return new URL(explicit).origin;
  if (env.VERCEL_ENV || env.NODE_ENV === "production") return PRODUCTION_ORIGIN;
  return "http://localhost:3000";
}

function originProblem(origin) {
  const host = new URL(origin).hostname;
  if (host === "localhost" || host === "127.0.0.1" || host === "0.0.0.0") return `${origin} is a local address`;
  if (host === "calcnest.example" || host.endsWith(".example")) return `${origin} is a placeholder domain`;
  if (host.endsWith(".vercel.app")) return `${origin} is a Vercel deployment URL, not the production domain`;
  if (origin !== PRODUCTION_ORIGIN) return `${origin} is not the intended production origin ${PRODUCTION_ORIGIN}`;
  return undefined;
}

// Canonical URLs, hreflang, Open Graph, the sitemap and robots.txt all use SITE_URL.
// A Vercel production deployment must use the intended domain; elsewhere a mismatch only warns.
if (process.argv.includes("build")) {
  const SITE_URL = resolveSiteUrl({ ...process.env, NODE_ENV: "production" });
  const problem = originProblem(SITE_URL);
  if (problem && process.env.VERCEL_ENV === "production") {
    throw new Error(`Refusing to build production with site URL ${SITE_URL}: ${problem}. Set NEXT_PUBLIC_SITE_URL=${PRODUCTION_ORIGIN} for Production.`);
  }
  if (problem) console.warn(`\n⚠ Site URL is ${SITE_URL}: ${problem}. Canonical URLs and the sitemap will use it.\n`);
}

/** @type {import("next").NextConfig} */
const nextConfig = {
  cacheComponents: true,
  // Off so unknown slugs return a real 404 status: with Partial Prefetching the
  // app shell streams (status 200) before notFound() runs. All valid calculator
  // and category URLs are prerendered by generateStaticParams.
  partialPrefetching: false,
  poweredByHeader: false,
  experimental: {
    // 404 page for URLs that match no route at all (the root layout lives under [locale]).
    globalNotFound: true,
  },
  async redirects() {
    return [
      // The non-www host is canonical: www.hourlytosalarycalculator.net/<path> → hourlytosalarycalculator.net/<path>.
      {
        source: "/:path*",
        has: [{ type: "host", value: `www.${new URL(PRODUCTION_ORIGIN).host}` }],
        destination: `${PRODUCTION_ORIGIN}/:path*`,
        permanent: true,
      },
      { source: "/categories", destination: "/calculators", permanent: true },
      { source: "/collections", destination: "/calculators", permanent: true },
      // Category slugs renamed when the taxonomy was expanded.
      { source: "/categories/salary-and-pay", destination: "/categories/finance", permanent: true },
      { source: "/categories/finance-and-investing", destination: "/categories/finance", permanent: true },
    ];
  },
};

export default withNextIntl(nextConfig);
