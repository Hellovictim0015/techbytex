import { getAllBlogPosts } from "./lib/blog-posts";
import { getVisiblePortfolio } from "./lib/portfolio";
import { cities } from "./data/cities";
import { services } from "./data/services";
import { SITE_URL } from "./lib/seo";
import { lastCommitDate, latest } from "./lib/content-dates";
import { MARKETS } from "./data/markets";

// Picks up newly published AI blog posts (refreshed every 5 minutes or on publish).
export const revalidate = 300;

const APP = "src/app";

// Only pages we want indexed. Removed location pages are left out, and merged
// blog posts never come back from getAllBlogPosts (see lib/retired-urls.mjs).
// lastmod is a real content date: the last git commit to the page's own
// files, or the database's updated_at for posts and projects.
export default async function sitemap() {
  const [blogPosts, projects] = await Promise.all([getAllBlogPosts(), getVisiblePortfolio()]);
  const newestPost = latest(blogPosts.map((p) => p.updatedAt || p.isoDate));
  const newestProject = latest(projects.map((p) => p.updatedAt));

  const staticRoutes = [
    { path: "/", files: [`${APP}/page.js`, `${APP}/pages`, `${APP}/components/home`], also: [newestProject], changeFrequency: "weekly", priority: 1 },
    { path: "/services", files: [`${APP}/services/page.js`, `${APP}/data/services.js`], changeFrequency: "monthly", priority: 0.9 },
    { path: "/web-development-chhattisgarh", files: [`${APP}/web-development-chhattisgarh`, `${APP}/data/cities.js`], changeFrequency: "monthly", priority: 0.9 },
    { path: "/technology-insights", files: [`${APP}/technology-insights`], changeFrequency: "monthly", priority: 0.6 },
    { path: "/about", files: [`${APP}/about`], changeFrequency: "monthly", priority: 0.8 },
    { path: "/portfolio", files: [`${APP}/portfolio/page.js`, `${APP}/portfolio/WorkCases.jsx`], also: [newestProject], changeFrequency: "weekly", priority: 0.85 },
    { path: "/contact", files: [`${APP}/contact`], changeFrequency: "monthly", priority: 0.8 },
    { path: "/book-demo", files: [`${APP}/book-demo`], changeFrequency: "monthly", priority: 0.85 },
    { path: "/blog", files: [`${APP}/blog/page.js`, `${APP}/blog/BlogPageClient.jsx`], also: [newestPost], changeFrequency: "weekly", priority: 0.9 },
    { path: "/app-development-bhilai", files: [`${APP}/app-development-bhilai`], changeFrequency: "monthly", priority: 0.8 },
    { path: "/privacy", files: [`${APP}/privacy`], changeFrequency: "yearly", priority: 0.3 },
    { path: "/terms", files: [`${APP}/terms`], changeFrequency: "yearly", priority: 0.3 },
    { path: "/cookie-policy", files: [`${APP}/cookie-policy`], changeFrequency: "yearly", priority: 0.3 },
  ];
  const servicePageFiles = [`${APP}/services/[service]`, `${APP}/data/services.js`, `${APP}/components/ServiceLandingPage.jsx`];
  const cityPageFiles = [`${APP}/data/cities.js`, `${APP}/components/CityLandingPage.jsx`];

  return [
    ...staticRoutes.map((route) => ({
      url: `${SITE_URL}${route.path}`,
      lastModified: latest(lastCommitDate([...route.files]), route.also || []),
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...MARKETS.map((m) => ({
      url: `${SITE_URL}${m.path}`,
      lastModified: lastCommitDate([`${APP}${m.path}`, `${APP}/data/markets.js`, `${APP}/components/MarketLandingPage.jsx`]),
      changeFrequency: "monthly",
      priority: 0.85,
    })),
    ...services.map((service) => ({
      url: `${SITE_URL}/services/${service.slug}`,
      lastModified: lastCommitDate([...servicePageFiles]),
      changeFrequency: "monthly",
      priority: 0.85,
    })),
    ...cities.map((city) => ({
      url: `${SITE_URL}/web-development-${city.slug}`,
      lastModified: lastCommitDate([`${APP}/web-development-${city.slug}`, ...cityPageFiles]),
      changeFrequency: "monthly",
      priority: 0.75,
    })),
    ...projects
      .filter((p) => p.slug)
      .map((p) => ({
        url: `${SITE_URL}/portfolio/${p.slug}`,
        lastModified: latest(p.updatedAt, lastCommitDate([`${APP}/portfolio/[slug]`])),
        changeFrequency: "monthly",
        priority: 0.7,
      })),
    ...blogPosts.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: latest(post.updatedAt, post.isoDate),
      changeFrequency: "monthly",
      priority: post.featured ? 0.85 : 0.7,
    })),
  ];
}
