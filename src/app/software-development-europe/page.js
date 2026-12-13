import MarketLandingPage from "../components/MarketLandingPage";
import { marketBySlug, HREFLANG_ALTERNATES } from "../data/markets";
import { createMetadata } from "../lib/seo";

const market = marketBySlug("europe");

export const metadata = createMetadata({
  title: market.title,
  description: market.description,
  path: market.path,
  languages: HREFLANG_ALTERNATES,
  locale: market.hreflang === "en-GB" ? "en_GB" : "en_US",
});

export default function Page() {
  return <MarketLandingPage market={market} />;
}
