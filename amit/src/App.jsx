import { useEffect, useRef, useState } from 'react'
import EnvelopeIntro from './components/EnvelopeIntro'
import MainWebsite from './components/MainWebsite'
import MusicPlayer from './components/MusicPlayer'

export default function App() {
  const [isOpen, setIsOpen] = useState(false)
  const musicRef = useRef(null)

  useEffect(() => {
    if (isOpen) return undefined
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.scrollTo(0, 0)
    return () => {
      document.body.style.overflow = previous
    }
  }, [isOpen])

  const handleOpenStart = () => {
    musicRef.current?.play()
  }

  return (
    <>
      <MainWebsite revealed={isOpen} />
      {!isOpen && (
        <EnvelopeIntro
          onOpenStart={handleOpenStart}
          onDone={() => setIsOpen(true)}
        />
      )}
      <MusicPlayer ref={musicRef} showControls={isOpen} />
    </>
  )
}
