import { useRef, useEffect, useState, forwardRef, useImperativeHandle } from 'react'
import { motion } from 'framer-motion'
import weddingMusic from '../assets/Din Shagna Da Phillauri 128 Kbps.mp3'

const MusicPlayer = forwardRef(function MusicPlayer({ showControls = true }, ref) {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [needsInteraction, setNeedsInteraction] = useState(false)

  useImperativeHandle(ref, () => ({
    play: () => {
      const audio = audioRef.current
      if (!audio) return Promise.reject()
      audio.volume = 0.5
      return audio.play()
        .then(() => {
          setPlaying(true)
          setNeedsInteraction(false)
        })
        .catch(() => {
          setNeedsInteraction(true)
        })
    },
  }))

  useEffect(() => {
    const audio = audioRef.current
    if (audio) audio.volume = 0.5
  }, [])

  const toggle = () => {
    const audio = audioRef.current
    if (!audio) return
    if (playing) {
      audio.pause()
      setPlaying(false)
    } else {
      audio.play()
        .then(() => {
          setPlaying(true)
          setNeedsInteraction(false)
        })
        .catch(() => setNeedsInteraction(true))
    }
  }

  return (
    <>
      <audio ref={audioRef} src={weddingMusic} loop preload="auto" />

      {showControls && needsInteraction && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={toggle}
          className="fixed bottom-24 right-4 md:bottom-8 md:right-24 z-50 px-5 py-3 rounded-full font-display text-xs uppercase tracking-widest text-[#5c0a1e] shadow-lg cursor-pointer border-none"
          style={{ background: 'linear-gradient(135deg, #f5e6b8, #c9a227)' }}
        >
          🎵 Tap for music
        </motion.button>
      )}

      {showControls && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: 'spring' }}
          onClick={toggle}
          className="fixed bottom-4 right-4 md:bottom-8 md:right-8 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-xl cursor-pointer border-2 border-[#c9a227]/50"
          style={{
            background: playing
              ? 'linear-gradient(135deg, #8b1538, #5c0a1e)'
              : 'linear-gradient(135deg, #5c0a1e, #3d0815)',
          }}
          aria-label={playing ? 'Pause music' : 'Play music'}
        >
          {playing ? (
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}>
              <span className="text-2xl">🎶</span>
            </motion.div>
          ) : (
            <span className="text-2xl opacity-60">🔇</span>
          )}
        </motion.button>
      )}
    </>
  )
})

export default MusicPlayer
