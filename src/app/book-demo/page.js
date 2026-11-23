import JsonLd from "../components/JsonLd";
import { breadcrumbSchema, createMetadata } from "../lib/seo";
import BookDemoClient from "./BookDemoClient";

export const metadata = createMetadata({
  title: "Book a Free Software Development Consultation",
  description:
    "Book a free call with TechByteX about your website, app, online store or custom software. We review your needs and reply with a clear plan and quote.",
  path: "/book-demo",
  keywords: ["software development consultation", "hire Next.js developer", "hire React Native developer"],
});

export default function BookDemoPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Book Demo", path: "/book-demo" }])} />
      <BookDemoClient />
    </>
  );
}
