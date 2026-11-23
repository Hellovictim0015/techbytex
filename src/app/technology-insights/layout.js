import { createMetadata } from "../lib/seo";

// The page itself is a client component, so its title and canonical live here
// (without this it inherited the homepage's).
export const metadata = createMetadata({
  title: "Technology Insights",
  description:
    "Practical notes from TechByteX on web, app, AI and software trends — what they mean for growing businesses in India.",
  path: "/technology-insights",
});

export default function Layout({ children }) {
  return children;
}
