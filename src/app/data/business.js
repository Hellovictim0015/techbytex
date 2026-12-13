// Facts shown on the public site (trust badge, About, footer, GeM section).
// Only true, checkable facts go here. Fields left empty are hidden on the
// site, so fill them in when you have them.
export const BUSINESS_FACTS = {
  name: "TechByteX",
  type: "Proprietorship firm",
  founded: "10 March 2025",
  founder: "Chandan Bhardwaj",
  founderRole: "Founder & Proprietor",
  founderPhoto: "/chandan.jpeg",
  linkedin: "https://www.linkedin.com/in/chandan-bhardwaj-5132a821a",
  instagram: "https://www.instagram.com/techbytexx",
  phone: "+91 88272 19873",
  phoneHref: "tel:+918827219873",
  whatsapp: "https://wa.me/918827219873",
  email: "techbytexsoftware@gmail.com",
  address: "Dalli Rajhara, District Balod, Chhattisgarh 491228",
  hours: "Mon–Sat · 9 AM – 6 PM (IST)",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Dalli+Rajhara+Chhattisgarh+491228",

  // Registrations (confirmed by the owner). Numbers stay hidden until set.
  gstRegistered: true,
  gstin: "", // e.g. "22ABCDE1234F1Z5"
  udyamRegistered: true,
  udyamCategory: "Micro Enterprise",
  gemSeller: true,
  gemSellerId: "",

  // Agency directory profiles (paste the full URL once a profile is live).
  // Filled ones are added to the site's schema (sameAs) — international
  // clients often find agencies on these sites.
  reviewProfiles: {
    clutch: "", // e.g. https://clutch.co/profile/techbytex
    goodfirms: "",
    designrush: "",
  },
};

// Starting prices for the Services page packages, e.g. "₹14,999". The
// packages section stays hidden until all three are filled in.
export const PACKAGE_PRICES = {
  starter: "",
  business: "",
  custom: "",
};

// Lines for the rotating "Verified business" badge.
export function trustLines() {
  const f = BUSINESS_FACTS;
  return [
    f.gstRegistered && (f.gstin ? `GSTIN: ${f.gstin}` : "GST-registered business"),
    f.udyamRegistered && "Udyam-registered MSME",
    f.gemSeller && "GeM-registered seller",
  ].filter(Boolean);
}
