import { SITE_URL } from "./lib/seo";

// /_next/ is not blocked: Google needs the CSS and JS there to render pages.
// No "Host:" line either — only Yandex ever read it, and the canonical tags
// already point at www.
export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin/", "/team/"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
