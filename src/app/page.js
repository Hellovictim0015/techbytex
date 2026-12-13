import Homee from "../app/pages/Home";
import JsonLd from "./components/JsonLd";
import { breadcrumbSchema, createMetadata, faqPageSchema } from "./lib/seo";
import { HREFLANG_ALTERNATES } from "./data/markets";
import { HOME_FAQS } from "./components/home/FounderFaq";

export const metadata = createMetadata({
  title: "App Development, Website Development & Custom Software Company",
  description:
    "Websites, ecommerce stores, mobile apps and custom software that help businesses rank and get customers. Based in Chhattisgarh, working across India.",
  path: "/",
  // India (en-IN) is the homepage; USA, UK and Europe have their own pages.
  languages: HREFLANG_ALTERNATES,
});

// Re-reads homepage projects from the database at most every 5 minutes;
// admin changes also refresh it immediately.
export const revalidate = 300;

export default function Home() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema([{ name: "Home", path: "/" }]), faqPageSchema(HOME_FAQS)]} />
      <Homee/>
    </>
  );
}
