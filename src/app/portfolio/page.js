import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import JsonLd from '../components/JsonLd'
import TrustBadge from '../components/redesign/TrustBadge'
import CtaBand from '../components/redesign/CtaBand'
import WorkWheel from '../components/home/WorkWheel'
import WorkCases from './WorkCases'
import { breadcrumbSchema, createMetadata } from '../lib/seo'
import { getVisiblePortfolio } from '../lib/portfolio'

export const metadata = createMetadata({
  title: "Portfolio — Our Work",
  description:
    "Real websites, apps and online stores TechByteX designed and built — tourism, education, healthcare, agriculture and more, with case studies.",
  path: "/portfolio",
})

// Projects are managed from Admin → Portfolio; admin changes refresh this page immediately.
export const revalidate = 300

const CLIENTS = [
  { name: "Balod Eco Tourism", src: "/clients/balod-eco-tourism.png" },
  { name: "Adhikar Studio", src: "/clients/adhikar-studio.png" },
  { name: "Adhikar Digitals", src: "/clients/adhikar-digitals.png" },
  { name: "Test Series Innovator", src: "/clients/test-series-innovator.png" },
  { name: "Store N Source", src: "/clients/store-n-source.png" },
  { name: "Tourmate India", src: "/clients/tourmate-india.png" },
  { name: "JaanoIndia", src: "/clients/jaanoindia.png" },
  { name: "PHS – People's Health Solution", src: "/clients/phs-peoples-health-solution.png" },
  { name: "Mining Shiksha", src: "/clients/mining-shiksha.png" },
  { name: "Morvi Crop Science", src: "/clients/morvi-crop-science.png" },
  { name: "Gram Panchayat Pura Tikra, Gaya (Bihar)", src: "/clients/gram-panchayat-pura-tikra.png" },
]

function Hero() {
  return (
    <section style={{ position: 'relative', padding: '70px 0 40px', overflow: 'hidden' }}>
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(var(--tx-line) 1.3px, transparent 1.3px)',
          backgroundSize: '28px 28px',
          maskImage: 'linear-gradient(to bottom, black, transparent 70%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black, transparent 70%)',
        }}
      />
      <div className="tx-wrap" style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 26 }}>
        <TrustBadge className="tx-in1" />
        <h1 className="tx-in2" style={{ fontSize: 'clamp(54px, 10vw, 150px)', lineHeight: 0.92, fontWeight: 800, letterSpacing: '-0.05em' }}>
          Work that’s <span style={{ color: 'var(--tx-accent)' }}>live.</span>
        </h1>
        <p className="tx-in3" style={{ fontSize: 19, lineHeight: 1.6, color: 'var(--tx-muted)', maxWidth: 620 }}>
          Real websites, apps and online stores we designed and built — used by real customers every day.
        </p>
        <a className="tx-btn tx-btn-red tx-in4" href="#cases">
          See the case studies <ArrowRight size={18} />
        </a>
      </div>
    </section>
  )
}

function Clients() {
  return (
    <section style={{ padding: '110px 0', background: 'var(--tx-card)', borderTop: '1px solid var(--tx-line)' }}>
      <div className="tx-wrap" style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
        <div className="tx-rv" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <span className="tx-eyebrow">Clients</span>
          <h2 className="tx-h2">Businesses that trust us.</h2>
        </div>
        <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(200px, 100%), 1fr))', gap: 14, listStyle: 'none', padding: 0, margin: 0 }}>
          {CLIENTS.map((c) => (
            <li
              key={c.src}
              className="tx-inc tx-swing"
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, padding: 20, borderRadius: 20, background: '#fff', border: '1px solid var(--tx-line)', textAlign: 'center' }}
            >
              <span style={{ position: 'relative', width: '100%', height: 70 }}>
                <Image src={c.src} alt={c.name} fill sizes="200px" style={{ objectFit: 'contain' }} />
              </span>
              <span style={{ fontSize: 14, fontWeight: 800 }}>{c.name}</span>
            </li>
          ))}
          <li
            className="tx-swing"
            style={{ display: 'grid', placeItems: 'center', padding: 20, borderRadius: 20, background: 'var(--tx-accent)', color: '#fff', textAlign: 'center' }}
          >
            <Link href="/contact" className="tx-display" style={{ fontWeight: 800, fontSize: 20 }}>
              Your brand next? →
            </Link>
          </li>
        </ul>
      </div>
    </section>
  )
}

async function page() {
  const projects = await getVisiblePortfolio()
  return (
    <div style={{ background: 'var(--tx-bg)', color: 'var(--tx-ink)', overflow: 'hidden' }}>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Portfolio", path: "/portfolio" }])} />
      <Hero />
      <WorkWheel projects={projects} eyebrow="Our work" title="Websites, apps and stores." intro="Hover to pause the wheel — click any card for the full case study." cta={false} />
      <WorkCases projects={projects} />
      <Clients />
      <CtaBand title="Ready to grow online?" accent="Let’s talk today." showDetails={false} />
    </div>
  )
}

export default page
