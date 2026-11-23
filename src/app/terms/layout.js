import { createMetadata } from "../lib/seo";

// The page itself is a client component, so its title and canonical live here
// (without this it inherited the homepage's).
export const metadata = createMetadata({
  title: "Terms of Service",
  description:
    "The terms for using the TechByteX website and our website, app and custom software development services.",
  path: "/terms",
});

export default function Layout({ children }) {
  return children;
}
