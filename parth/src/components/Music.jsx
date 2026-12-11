import { forwardRef, useImperativeHandle, useRef, useState } from 'react'
import weddingMusic from '../assets/wedding.mp3'

const Music = forwardRef(function Music(_, ref) {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)

  const play = () => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = 0.45
    audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false))
  }

  const toggle = () => {
    const audio = audioRef.current
    if (!audio) return
    if (playing) {
      audio.pause()
      setPlaying(false)
      return
    }
    play()
  }

  useImperativeHandle(ref, () => ({ play }))

  return (
    <>
      <audio ref={audioRef} src={weddingMusic} loop preload="auto" />
      <button
        type="button"
        className={`music-btn ${playing ? 'is-on' : ''}`}
        onClick={toggle}
        aria-label={playing ? 'Pause music' : 'Play music'}
      >
        {playing ? '♫' : '♪'}
      </button>
    </>
  )
})

export default Music
