import { useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import EnvelopeIntro from './components/EnvelopeIntro'
import MainWebsite from './components/MainWebsite'
import MusicPlayer from './components/MusicPlayer'

export default function App() {
  const [isOpen, setIsOpen] = useState(false)
  const musicRef = useRef(null)

  const handleOpenStart = () => {
    musicRef.current?.play()
  }

  return (
    <>
      <AnimatePresence mode="wait">
        {!isOpen ? (
          <EnvelopeIntro
            key="envelope"
            onOpenStart={handleOpenStart}
            onOpen={() => setIsOpen(true)}
          />
        ) : (
          <MainWebsite key="main" />
        )}
      </AnimatePresence>
      <MusicPlayer ref={musicRef} showControls={isOpen} />
    </>
  )
}
