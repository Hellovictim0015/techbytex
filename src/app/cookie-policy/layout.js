import { createMetadata } from "../lib/seo";

// The page itself is a client component, so its title and canonical live here
// (without this it inherited the homepage's).
export const metadata = createMetadata({
  title: "Cookie Policy",
  description:
    "Which cookies the TechByteX website uses, why we use them, and how you can manage or turn them off.",
  path: "/cookie-policy",
});

export default function Layout({ children }) {
  return children;
}
