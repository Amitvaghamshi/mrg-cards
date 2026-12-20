import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import HeroSection from './HeroSection'
import ScratchCard from './ScratchCard'
import Countdown from './Countdown'
import OurStory from './OurStory'
import EventSchedule from './EventSchedule'
import Blessings from './Blessings'
import MapSection from './MapSection'
import { Lotus, Mandala } from './Ornaments'

function Reveal({ children, className = '', id }) {
  return (
    <motion.section
      id={id}
      className={className}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -6% 0px' }}
      transition={{ duration: .85, ease: [.2,.7,.3,1] }}
    >
      {children}
    </motion.section>
  )
}

export default function MainWebsite({ revealed }) {
  const main = useRef(null)
  useEffect(() => {
    if (revealed) main.current.focus({ preventScroll: true })
  }, [revealed])

  return (
    <main ref={main} tabIndex={-1} inert={!revealed}>
      <HeroSection />
      <div className="wine-band">
        <Mandala />
        <Reveal id="date" className="spread">
          <ScratchCard />
          <Countdown />
        </Reveal>
      </div>
      <Reveal className="spread story"><OurStory /></Reveal>
      <Reveal id="events"><EventSchedule /></Reveal>
      <div className="wine-band">
        <Mandala />
        <Reveal className="blessings"><Blessings /></Reveal>
      </div>
      <Reveal id="venue" className="spread venue"><MapSection /></Reveal>
      <footer>
        <Lotus />
        <p className="label">With love and gratitude</p>
        <p className="signature">Amit &amp; Bhumika</p>
        <a href="#top" className="label">Back to top ↑</a>
      </footer>
    </main>
  )
}
