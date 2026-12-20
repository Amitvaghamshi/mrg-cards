import { useRef, useState, useImperativeHandle } from 'react'
import weddingMusic from '../assets/mrg-card-music.mp3'

export default function MusicPlayer({ ref, showControls }) {
  const audio = useRef(null)
  const [playing, setPlaying] = useState(false)

  function play() {
    audio.current.volume = .5
    audio.current.play().catch(() => setPlaying(false))
  }
  useImperativeHandle(ref, () => ({ play }))

  return (
    <>
      <audio ref={audio} src={weddingMusic} loop preload="metadata"
        onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}/>
      {showControls && (
        <button className="music" type="button"
          aria-label={playing ? 'Pause music' : 'Play music'}
          onClick={() => playing ? audio.current.pause() : play()}>
          <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
            <path d="M9 17V5l12-3v13h-2V7L11 9v8Z"/>
            <ellipse cx="7" cy="17" rx="4" ry="3"/><ellipse cx="17" cy="15" rx="4" ry="3"/>
            {!playing && <path d="M2 2l20 20" stroke="currentColor" strokeWidth="2"/>}
          </svg>
        </button>
      )}
    </>
  )
}
