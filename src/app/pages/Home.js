import React from 'react'
import HomeHero from '../components/home/HomeHero'
import { ClientMarquee, Statement, Industries, Included } from '../components/home/HomeSections'
import ServicesSection from '../components/home/ServicesSection'
import ProcessDial from '../components/home/ProcessDial'
import KineticBand from '../components/home/KineticBand'
import WorkWheel from '../components/home/WorkWheel'
import { Founder, HomeFaq } from '../components/home/FounderFaq'
import GemSection from '../components/redesign/GemSection'
import CtaBand from '../components/redesign/CtaBand'
import { getVisiblePortfolio } from '../lib/portfolio'

// Homepage in the White & Red redesign (techbytex-redesign/HomeRed.dc.html),
// filled with real data: portfolio projects from Admin → Portfolio, real client
// names and logos, and only the registrations listed in data/business.js.
async function Homee() {
  const projects = await getVisiblePortfolio()
  return (
    <div style={{ background: 'var(--tx-bg)', color: 'var(--tx-ink)', overflow: 'hidden' }}>
      <HomeHero />
      <ClientMarquee />
      <Statement />
      <KineticBand />
      <ServicesSection />
      <WorkWheel projects={projects} />
      <Industries />
      <ProcessDial />
      <Included />
      <GemSection />
      <Founder />
      <HomeFaq />
      <CtaBand />
    </div>
  )
}

export default Homee
