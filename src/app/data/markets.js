// International landing pages (USA, UK, Europe). Each page has its own,
// specific content — time-zone overlap, the rules that matter there, how a
// remote project runs — so they are real pages, not copies with a new name.
// Keep claims honest: no fake offices, clients or prices.

export const MARKETS = [
  {
    slug: "usa",
    path: "/software-development-usa",
    hreflang: "en-US",
    country: "United States",
    short: "USA",
    currency: "USD",
    title: "Website & App Development Company for US Businesses",
    description:
      "Remote website, app and custom software development for US startups and small businesses. Quotes in USD, calls in your morning, full code ownership.",
    h1: "Website & app development for US businesses",
    eyebrow: "Working with clients in the USA",
    intro: [
      "TechByteX is a small, founder-led development team in India that builds websites, mobile apps and custom software for businesses in the United States. You work directly with the people writing the code — no account managers, no hand-offs.",
      "Being 9½–13½ hours ahead of the US means work moves while you sleep: you send feedback in the evening and wake up to the next update. For live calls we use your morning, which is our evening in India.",
    ],
    overlap: [
      { zone: "US Eastern (New York)", text: "Calls 8:30 AM – 12:30 PM ET (7 – 11 PM in India)" },
      { zone: "US Central (Chicago)", text: "Calls 7:30 – 11:30 AM CT" },
      { zone: "US Pacific (California)", text: "Calls 7 – 9:30 AM PT, or async updates" },
    ],
    rules: [
      { title: "Accessibility (ADA / WCAG)", text: "We build to WCAG 2.2 AA basics — contrast, keyboard use, alt text, form labels — which US websites are increasingly expected to meet." },
      { title: "NDA and IP ownership", text: "We sign your NDA before we see anything confidential, and the code, designs and accounts belong to you once the project is paid." },
      { title: "US-ready payments and data", text: "Stripe checkout, US address and tax fields, and hosting in a US region (AWS, Vercel or Google Cloud) when your users are in the US." },
    ],
    faqs: [
      {
        q: "Can an India-based team really work with a US business?",
        a: "Yes. Everything runs remotely — Google Meet or Zoom calls, a shared task board, WhatsApp or Slack for quick questions, and a staging link where you see progress at any time. You never have to wait for a weekly report to know where things stand.",
      },
      {
        q: "Do you quote in US dollars?",
        a: "Yes. After a short call we send a fixed quote in USD with the scope, timeline and milestones, so you know the full cost before any work starts.",
      },
      {
        q: "Who owns the code and accounts?",
        a: "You do. Domains, hosting, app store accounts and the source code are set up in your name or handed over at the end, with documentation so any developer can continue the work.",
      },
      {
        q: "Can you work on our existing website or app?",
        a: "Yes. We regularly take over existing React, Next.js, WordPress and React Native projects — fixing speed, SEO and bugs, or adding new features.",
      },
    ],
  },
  {
    slug: "uk",
    path: "/software-development-uk",
    hreflang: "en-GB",
    country: "United Kingdom",
    short: "UK",
    currency: "GBP",
    title: "Website & App Development Company for UK Businesses",
    description:
      "Remote web, app and custom software development for UK businesses. Quotes in GBP, UK GDPR-aware builds, and calls during your working morning.",
    h1: "Website & app development for UK businesses",
    eyebrow: "Working with clients in the UK",
    intro: [
      "TechByteX builds websites, ecommerce stores, mobile apps and custom software for small and growing businesses in the United Kingdom, run fully remotely from India by a founder-led team.",
      "India is only 4½–5½ hours ahead of the UK, so your whole working morning overlaps with our afternoon. That makes same-day calls, quick fixes and live reviews easy — it feels much closer than the distance suggests.",
    ],
    overlap: [
      { zone: "UK (London)", text: "Calls 9 AM – 1:30 PM UK time (2:30 – 7 PM in India)" },
      { zone: "Same-day answers", text: "Questions sent in your morning are usually answered the same day" },
    ],
    rules: [
      { title: "UK GDPR and the Data Protection Act", text: "Contact forms ask only for what you need, data is stored securely, and we can sign a data processing agreement (DPA) when we handle your customers' data." },
      { title: "Cookie consent (PECR)", text: "Analytics and marketing cookies only load after the visitor agrees, with a clear banner and a way to change their choice." },
      { title: "UK ecommerce essentials", text: "GBP pricing, VAT-inclusive prices, UK address formats, and payments with Stripe or PayPal." },
    ],
    faqs: [
      {
        q: "How does a project with a UK client work day to day?",
        a: "We agree the scope and milestones on a call, share a staging link from week one, and send short written updates. Because your morning overlaps our afternoon, most questions are answered the same day.",
      },
      {
        q: "Do you quote in pounds?",
        a: "Yes. You get a fixed quote in GBP with what is included, the timeline and the payment milestones before anything starts.",
      },
      {
        q: "Will my website be UK GDPR compliant?",
        a: "We build the technical side the right way — consent-based cookies, secure forms, minimal data collection and a clear privacy page. Your own privacy policy and legal wording should still be checked by your adviser.",
      },
      {
        q: "Can you redesign our current site without losing Google rankings?",
        a: "Yes. We keep or redirect every important URL, carry over titles and content, and submit the new sitemap, so a redesign doesn't wipe out the traffic you already have.",
      },
    ],
  },
  {
    slug: "europe",
    path: "/software-development-europe",
    hreflang: "en",
    country: "European Union",
    short: "Europe",
    currency: "EUR",
    title: "Website & App Development for European Businesses",
    description:
      "Remote, GDPR-ready website, app and custom software development for businesses in Italy, Germany and across Europe. Quotes in EUR, multilingual sites.",
    h1: "Website & app development for businesses in Europe",
    eyebrow: "Working with clients in Italy, Germany & across the EU",
    intro: [
      "TechByteX builds GDPR-ready websites, multilingual online stores, mobile apps and custom software for businesses across the European Union — from Italy and Germany to Spain, France and the Netherlands.",
      "India is just 3½–4½ hours ahead of Central Europe, so your working morning lines up with our afternoon. We work in English and build sites in your customers' languages, such as Italian or German, with the right SEO setup for each one.",
    ],
    overlap: [
      { zone: "Central Europe (Rome, Berlin, Paris)", text: "Calls 9:30 AM – 2:30 PM CET (2 – 7 PM in India)" },
      { zone: "Same-day answers", text: "Most questions answered within your working day" },
    ],
    rules: [
      { title: "GDPR by design", text: "Minimal data collection, secure storage, clear consent, and a data processing agreement (DPA) when we process your customers' personal data." },
      { title: "Cookie consent that works", text: "No analytics or marketing cookies before the visitor agrees, as the ePrivacy rules require — with a banner that is easy to accept or refuse." },
      { title: "EU hosting and languages", text: "Hosting in an EU region when your data should stay in Europe, EUR prices, and multilingual sites with hreflang so Google shows each language to the right country." },
    ],
    faqs: [
      {
        q: "Can you build a website in Italian or German?",
        a: "Yes. We build multilingual sites with a separate, crawlable page for each language and the correct hreflang tags. You or a translator provide the final text, or we prepare drafts for you to review.",
      },
      {
        q: "Do you quote in euros?",
        a: "Yes. After a short call you get a fixed quote in EUR with the scope, timeline and payment milestones.",
      },
      {
        q: "Is it safe to work with a team outside the EU under GDPR?",
        a: "Yes, with the right setup: we sign a DPA (using the EU Standard Contractual Clauses where needed), keep data in EU hosting when required, and only access personal data that the work truly needs.",
      },
      {
        q: "Do you work with small businesses, not just large companies?",
        a: "Mostly, yes — shops, restaurants, clinics, studios and startups. Projects are scoped to what you actually need, with a fixed price agreed up front.",
      },
    ],
  },
];

export const marketBySlug = (slug) => MARKETS.find((m) => m.slug === slug);

// hreflang map shared by the homepage and the market pages: India (en-IN) is
// the homepage, which is also the default for everyone else.
export const HREFLANG_ALTERNATES = {
  "en-IN": "/",
  ...Object.fromEntries(MARKETS.map((m) => [m.hreflang, m.path])),
  "x-default": "/",
};
