import { useEffect, useRef, useState } from 'react'
import './envelope.css'

const BURST = [
  ['-36vw', '-30vh'],
  ['30vw', '-34vh'],
  ['-16vw', '-42vh'],
  ['18vw', '-16vh'],
  ['-44vw', '6vh'],
  ['40vw', '4vh'],
  ['-10vw', '28vh'],
  ['14vw', '-6vh'],
  ['-28vw', '20vh'],
  ['32vw', '24vh'],
]

function WaxSeal() {
  return (
    <div className="seal-glow">
      <div className="tap-ring" />
      <div className="tap-ring tap-ring-late" />
      <svg viewBox="0 0 160 160" className="w-36 h-36 md:w-44 md:h-44">
        <defs>
          <radialGradient id="sealBase" cx="38%" cy="32%" r="65%">
            <stop offset="0%" stopColor="#faf3e0" />
            <stop offset="35%" stopColor="#e8dcc0" />
            <stop offset="70%" stopColor="#c4b090" />
            <stop offset="100%" stopColor="#9a8868" />
          </radialGradient>
          <radialGradient id="sealInner" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f0e8d4" />
            <stop offset="100%" stopColor="#d4c4a8" />
          </radialGradient>
        </defs>
        <ellipse cx="82" cy="88" rx="68" ry="66" fill="rgba(0,0,0,0.25)" />
        <circle cx="80" cy="80" r="72" fill="url(#sealBase)" />
        <circle cx="80" cy="80" r="72" fill="none" stroke="#8a7858" strokeWidth="1.5" opacity="0.4" />
        <circle cx="80" cy="80" r="66" fill="none" stroke="#a89878" strokeWidth="3" opacity="0.6" />
        <circle cx="80" cy="80" r="62" fill="none" stroke="#7a6848" strokeWidth="1" />
        <circle cx="80" cy="80" r="56" fill="url(#sealInner)" />
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => (
          <g key={angle} transform={`rotate(${angle} 80 80)`}>
            <path d="M80,26 Q84,30 80,34 Q76,30 80,26" fill="#9a8868" opacity="0.5" />
            <ellipse cx="80" cy="28" rx="3" ry="5" fill="none" stroke="#8a7858" strokeWidth="0.6" />
          </g>
        ))}
        <circle cx="80" cy="80" r="48" fill="none" stroke="#8a7858" strokeWidth="0.8" strokeDasharray="3 4" opacity="0.5" />
        {[45, 135, 225, 315].map((angle) => (
          <g key={angle} transform={`rotate(${angle} 80 80)`}>
            <path d="M80,38 Q88,42 80,48 Q72,42 80,38" fill="none" stroke="#7a6848" strokeWidth="0.7" opacity="0.6" />
          </g>
        ))}
        <circle cx="80" cy="82" r="34" fill="#ddd0b4" opacity="0.35" />
        <text
          x="80"
          y="92"
          textAnchor="middle"
          fontFamily="'Great Vibes', cursive"
          fontSize="38"
          fill="#5c4838"
        >
          A&amp;B
        </text>
        <ellipse cx="62" cy="58" rx="28" ry="18" fill="rgba(255,255,255,0.15)" transform="rotate(-20 62 58)" />
      </svg>
    </div>
  )
}

export default function EnvelopeIntro({ onOpenStart, onDone }) {
  const [leaving, setLeaving] = useState(false)
  const finished = useRef(false)

  const finish = () => {
    if (finished.current) return
    finished.current = true
    onDone?.()
  }

  useEffect(() => {
    if (!leaving) return undefined
    const timer = setTimeout(finish, 2100)
    return () => clearTimeout(timer)
  }, [leaving])

  const handleOpen = () => {
    if (leaving) return
    setLeaving(true)
    try {
      onOpenStart?.()
    } catch {
      /* Music must never block the opening. */
    }
  }

  const handleAnimationEnd = (event) => {
    if (event.animationName !== 'letter-rise') return
    finish()
  }

  return (
    <div
      className={`envelope-screen ${leaving ? 'is-leaving' : ''}`}
      onAnimationEnd={handleAnimationEnd}
    >
      <div className="door-scene" aria-hidden="true">
        <div className="door door-left" />
        <div className="door door-right" />
      </div>

      <div className="open-letter" aria-hidden="true">
        <p className="font-display letter-kicker">You&apos;re invited</p>
        <p className="font-script letter-names">Amit &amp; Bhumika</p>
        <div className="letter-rule" />
        <p className="font-display letter-date">12 · 02 · 2027</p>
        <p className="font-serif letter-place">Surat · Gujarat</p>
      </div>
      <div className="open-shimmer" aria-hidden="true" />

      <button
        type="button"
        className="gate-veil"
        onClick={handleOpen}
        disabled={leaving}
        aria-label="Tap to reveal wedding invitation"
      >
        <div className="env-glow" />
        {Array.from({ length: 12 }, (_, i) => (
          <span
            key={i}
            className={`env-petal ${i % 2 ? 'rose' : ''}`}
            style={{
              left: `${8 + ((i * 15) % 84)}%`,
              animationDelay: `${-i * 0.6}s`,
              animationDuration: `${11 + (i % 4)}s`,
              width: `${8 + (i % 3) * 2}px`,
            }}
          />
        ))}
        {BURST.map(([dx, dy], i) => (
          <span
            key={`burst-${dx}`}
            className={`burst-petal ${i % 2 ? 'rose' : ''}`}
            style={{ '--dx': dx, '--dy': dy, animationDelay: `${i * 0.025}s` }}
          />
        ))}

        <div className="gate-copy">
          <p className="lift font-script text-white text-5xl md:text-6xl invite-text-glow leading-none">
            Amit & Bhumika
          </p>
          <p className="lift font-display text-[11px] md:text-xs tracking-[0.32em] uppercase text-[#f5e6b8] mt-2">
            12 · 02 · 2027
          </p>
          <p className="tap-line font-script text-white text-2xl md:text-3xl mt-6 mb-5 tap-pulse invite-text-glow">
            Tap to Reveal
          </p>
          <div className="seal-stage">
            <span className="burst-ring" />
            <span className="burst-ring ring-2" />
            <span className="burst-ring ring-3" />
            <div className="seal-float">
              <WaxSeal />
            </div>
          </div>
          <p className="lift font-script text-white text-2xl md:text-3xl mt-8 md:mt-10 invite-text-glow">
            To new beginnings!
          </p>
        </div>

        <div className="gate-hint" aria-hidden="true">
          <div className="scroll-mouse">
            <span />
          </div>
        </div>
      </button>
    </div>
  )
}
