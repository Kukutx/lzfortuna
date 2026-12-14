import type { NextConfig } from "next";
import { nextRedirects } from "./src/config/redirects.mjs";
import { securityHeaders as sharedSecurityHeaders } from "./src/config/security-headers.mjs";
import movedAddresses from "./src/site/redirects.generated.json";
import languageManifest from "./src/site/languages.generated.json";
import {
  languageRedirects,
  languageRewrites,
} from "./src/config/language-routes.mjs";
import extensionNetwork from "./src/site/security.generated.json";
import siteHeaders from "./src/site/headers.generated.json";

const isDevelopment = process.env.NODE_ENV !== "production";

const parsedBuildWorkers = Number.parseInt(
  process.env.NEXT_BUILD_WORKERS ?? "4",
  10,
);
const buildWorkers = Number.isFinite(parsedBuildWorkers)
  ? Math.max(1, Math.min(parsedBuildWorkers, 16))
  : 4;

const securityHeaders = sharedSecurityHeaders({
  development: isDevelopment,
  network: extensionNetwork as Record<string, string[]>,
  hsts: siteHeaders.hsts,
});

/** Static hosts (npm run deploy -- firebase) get the site as files; their
 * own configuration serves the headers. */
const staticExport = process.env.FOLIO_HOSTING === "firebase";

/** The profile's old addresses (deployment.redirects, written by content:build);
 * a static export gets them from its host's configuration instead. */
const redirects = [
  ...nextRedirects(movedAddresses),
  ...languageRedirects(languageManifest),
];

const nextConfig: NextConfig = {
  // Route handlers that answer live (`route.server.ts`, such as the weather)
  // exist only where a server runs; a static export leaves them out.
  pageExtensions: staticExport
    ? ["tsx", "ts", "jsx", "js"]
    : ["tsx", "ts", "jsx", "js", "server.ts"],
  allowedDevOrigins: ["127.0.0.1"],
  reactStrictMode: true,
  poweredByHeader: false,
  experimental: {
    // Pages live under src/app/[language], so an address that matches none
    // is answered by src/app/global-not-found.tsx.
    globalNotFound: true,
    // Next 16 otherwise uses nearly every logical CPU for page-data generation.
    // A conservative default avoids native worker crashes on Windows/CI while
    // NEXT_BUILD_WORKERS keeps the setting portable for larger build hosts.
    cpus: buildWorkers,
  },
  ...(staticExport
    ? { output: "export", images: { unoptimized: true } }
    : {
        async redirects() {
          return redirects;
        },
        // Pages live under src/app/[language]; the default language's are
        // served without the prefix (src/config/language-routes.mjs).
        async rewrites() {
          return languageRewrites(languageManifest);
        },
        async headers() {
          return [
            {
              source: "/:path*",
              headers: securityHeaders,
            },
          ];
        },
      }),
};

export default nextConfig;
