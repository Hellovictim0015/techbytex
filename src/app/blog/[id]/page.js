import { notFound } from "next/navigation";
import JsonLd from "../../components/JsonLd";
import { blogPosts } from "../../data/blogData";
import { getAllBlogPosts } from "../../lib/blog-posts";
import { absoluteUrl, breadcrumbSchema, createMetadata, faqPageSchema, SITE_URL } from "../../lib/seo";
import BlogDetailsClient from "./BlogDetailsClient";

// Static posts are prebuilt; published AI posts render on first request and
// are cached, refreshing every 5 minutes (or immediately on publish).
export const revalidate = 300;

export function generateStaticParams() {
  return blogPosts.map((post) => ({ id: post.slug }));
}

const stripBrand = (t) => String(t || "").replace(/\s*\|\s*TechByteX\s*$/i, "").trim();

// The post's meta title, unless another post already uses the same one — then
// its own headline, so no two pages compete with an identical <title>.
function uniqueTitle(post, posts) {
  const meta = stripBrand(post.metaTitle);
  if (!meta) return stripBrand(post.title);
  const clash = posts.some(
    (p) => p.slug !== post.slug && [stripBrand(p.metaTitle), stripBrand(p.title)].some((t) => t.toLowerCase() === meta.toLowerCase())
  );
  return clash ? stripBrand(post.title) : meta;
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const posts = await getAllBlogPosts();
  const post = posts.find((p) => p.slug === decodeURIComponent(id));
  if (!post) {
    return createMetadata({
      title: "Article Not Found",
      description: "The requested TechByteX article could not be found.",
      path: "/blog",
    });
  }

  return {
    ...createMetadata({
      // createMetadata appends "| TechByteX" itself.
      title: uniqueTitle(post, posts),
      description: post.metaDescription || post.excerpt,
      path: `/blog/${post.slug}`,
      image: post.image,
      type: "article",
      publishedTime: post.isoDate,
      modifiedTime: post.isoDate,
    }),
    // Same person as the byline and the BlogPosting schema below.
    authors: [{ name: post.author.name, url: `${SITE_URL}/about` }],
  };
}

export default async function BlogDetailsPage({ params }) {
  const { id } = await params;
  const allPosts = await getAllBlogPosts();
  const post = allPosts.find((p) => p.slug === decodeURIComponent(id));
  if (!post) notFound();

  const relatedPosts = allPosts
    .filter((p) => p.category === post.category && p.id !== post.id)
    .slice(0, 2);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: post.image.startsWith("http") ? post.image : absoluteUrl(post.image),
    url: `${SITE_URL}/blog/${post.slug}`,
    datePublished: post.isoDate,
    dateModified: post.isoDate,
    author: {
      "@type": "Person",
      name: post.author.name,
      url: `${SITE_URL}/about`,
      ...(post.author.role ? { jobTitle: post.author.role } : {}),
    },
    publisher: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "TechByteX",
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/hello.png`,
      },
    },
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
  };

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
          articleSchema,
          ...(post.faq?.length ? [faqPageSchema(post.faq)] : []),
        ]}
      />
      <BlogDetailsClient post={post} relatedPosts={relatedPosts} />
    </>
  );
}
