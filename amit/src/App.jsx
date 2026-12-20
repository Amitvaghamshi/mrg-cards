import { useRef, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import EnvelopeIntro from './components/EnvelopeIntro'
import MainWebsite from './components/MainWebsite'
import MusicPlayer from './components/MusicPlayer'

export default function App() {
  const [phase, setPhase] = useState('closed')
  const invitation = useRef(null)
  const musicRef = useRef(null)

  function open(event) {
    if (phase !== 'closed') return
    musicRef.current?.play()
    const seal = event.currentTarget.getBoundingClientRect()
    invitation.current.style.setProperty('--seal-y', (seal.top + seal.height / 2) + 'px')
    setPhase(window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'open' : 'opening')
  }

  return (
    <MotionConfig reducedMotion="user">
      <div ref={invitation} className={phase}>
        {phase !== 'closed' && <MainWebsite revealed={phase === 'open'} />}
        {phase !== 'open' && (
          <EnvelopeIntro opening={phase === 'opening'} onOpen={open} onDone={() => setPhase('open')} />
        )}
        <MusicPlayer ref={musicRef} showControls={phase === 'open'} />
      </div>
    </MotionConfig>
  )
}
