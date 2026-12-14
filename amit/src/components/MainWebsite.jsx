import { memo } from 'react'
import { motion } from 'framer-motion'
import FallingFlowers from './FallingFlowers'
import HeroSection from './HeroSection'
import SectionDivider from './SectionDivider'
import ScratchCard from './ScratchCard'
import Countdown from './Countdown'
import OurStory from './OurStory'
import EventSchedule from './EventSchedule'
import Blessings from './Blessings'
import MapSection from './MapSection'

function MainWebsite({ revealed = false }) {
  return (
    <div
      className={`invite-stage relative min-h-screen ${revealed ? 'is-revealed' : 'is-held'}`}
      style={{ background: 'linear-gradient(180deg, #faf6ef 0%, #f5ede0 50%, #faf6ef 100%)' }}
      inert={revealed ? undefined : true}
      aria-hidden={revealed ? undefined : true}
    >
      <FallingFlowers active={revealed} />

      <HeroSection />

      <SectionDivider label="The Celebration" />

      <ScratchCard />
      <Countdown />

      <SectionDivider label="Our Journey" />

      <OurStory />

      <SectionDivider label="Events" />

      <EventSchedule />
      <Blessings />
      <MapSection />

      {/* Footer */}
      <footer className="py-16 px-4 text-center relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(180deg, transparent, rgba(92,10,30,0.04))',
          }}
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative z-10"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-16 bg-[#c9a227]/50" />
            <span className="text-2xl">💍</span>
            <div className="h-px w-16 bg-[#c9a227]/50" />
          </div>
          <p className="font-script text-5xl md:text-6xl gold-shimmer mb-3">Amit & Bhumika</p>
          <p className="font-serif text-[#8b6914] italic text-lg mb-1">With love and gratitude</p>
          <p className="font-display text-sm uppercase tracking-[0.4em] text-[#8b6914]">
            12 · 02 · 2027 · Surat
          </p>
          <p className="font-script text-2xl text-[#8b1538]/60 mt-8">Until we meet again 🪷</p>
        </motion.div>
      </footer>
    </div>
  )
}

export default memo(MainWebsite)
