import { Geist_Mono, Manrope } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import "./redesign.css";
import Navbar from "./com/Navbar";
import Footer from "./com/Footer";
import FloatingContact from "./com/FloatingContact";
import JsonLd from "./components/JsonLd";
import {
  createMetadata,
  localBusinessSchema,
  organizationSchema,
  serviceSchema,
  websiteSchema,
} from "./lib/seo";

// White & Red redesign: Bricolage Grotesque for headings, Manrope for text.
// Self-hosted (src/app/fonts, SIL Open Font License): the Google-hosted
// variable file breaks next/font under Turbopack in dev.
const bricolage = localFont({
  src: "./fonts/BricolageGrotesque-latin.woff2",
  variable: "--font-bricolage",
  weight: "500 800",
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  ...createMetadata({
    title: "App, Website, Ecommerce & Custom Software Development Company",
    description:
      "TechByteX builds SEO-ready websites, React Native apps, Next.js applications, Shopify stores, ecommerce platforms, AI products, and custom software for growing businesses.",
    path: "/",
  }),
  metadataBase: new URL("https://www.techbytex.in"),
  creator: "TechByteX",
  publisher: "TechByteX Software Solutions",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
  },
};

// Tells browsers (incl. "auto dark" modes) the site is light-only.
export const viewport = {
  colorScheme: "light",
};

export default function RootLayout({ children }) {
  return (
    // Added lang="en-IN" for better regional targeting
    <html lang="en-IN">
      <body
        className={`${bricolage.variable} ${manrope.variable} ${geistMono.variable} antialiased relative min-h-screen`}
      >
        <Navbar />
        <JsonLd data={[organizationSchema(), localBusinessSchema(), websiteSchema(), serviceSchema()]} />
        {children}

        <FloatingContact />

        <Footer />
      </body>
    </html>
  );
}
