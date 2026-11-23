import { createMetadata } from "../lib/seo";

// The page itself is a client component, so its title and canonical live here
// (without this it inherited the homepage's).
export const metadata = createMetadata({
  title: "Privacy Policy",
  description:
    "How TechByteX collects, uses and protects your data when you use our website, contact forms and services.",
  path: "/privacy",
});

export default function Layout({ children }) {
  return children;
}
