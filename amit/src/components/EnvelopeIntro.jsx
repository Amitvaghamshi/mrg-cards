import { Ganesh, Lotus } from './Ornaments'
import FallingFlowers from './FallingFlowers'
import './envelope.css'

function Seal({ onOpen }) {
  return (
    <button type="button" className="seal" onClick={onOpen}>
      <svg className="filigree" viewBox="-60 -60 120 120" aria-hidden="true">
        <defs>
          <g id="seal-leaf">
            <path d="M-7 49Q-7 55 0 59Q7 55 7 49" fill="#9d5721" stroke="#f6ce79"/>
            <path d="M-5 49Q-4 55 0 57Q4 55 5 49" fill="#ffdf98"/>
            <path d="M0 50L2 53L0 56L-2 53Z" fill="#a1263d"/>
            <circle cx="7" cy="52" r="1.6" fill="#ffeec0" stroke="#b88137"/>
          </g>
        </defs>
        {Array.from({length: 24}, (_, i) => (
          <use key={i} href="#seal-leaf" transform={`rotate(${i * 15})`}/>
        ))}
      </svg>
      <span className="ruby">
        <Lotus />
        <span>Click Here</span>
        <svg width="36" height="8" viewBox="0 0 36 8" aria-hidden="true">
          <path fill="currentColor" d="M0 4L13 3.5V4.5ZM36 4L23 3.5V4.5ZM18 0L21 4L18 8L15 4Z"/>
        </svg>
      </span>
    </button>
  )
}

function Bloom({ onDone }) {
  return (
    <div className="bloom" aria-hidden="true" onAnimationEnd={event => {
      if (event.animationName === 'unfurl') onDone()
    }}>
      <svg viewBox="-202 -202 404 404">
        <defs>
          <linearGradient id="silk" x1="0" y1="0" x2=".3" y2="1">
            <stop stopColor="#ffac83"/>
            <stop offset=".4" stopColor="#cf4454"/>
            <stop offset="1" stopColor="#6b0c2a"/>
          </linearGradient>
          <g id="petal" fill="url(#silk)" stroke="#ffdd91" strokeWidth="1">
            <path d="M0 0C-8-68-77-137 0-199C77-137 8-68 0 0Z"/>
            <path d="M0-27Q-53-147 0-186Q53-147 0-27Z" fill="none"/>
            <path d="M0-64Q-24-129 0-161Q24-129 0-64Z" fill="#881537" />
            <path d="M0-151Q-10-124 0-106Q10-124 0-151Z" fill="#ffc978"/>
            <circle cy="-172" r="3" fill="#ffe4ae"/>
          </g>
          <g id="whorl">
            {Array.from({length: 16}, (_, i) => (
              <use key={i} href="#petal" transform={`rotate(${i * 22.5})`}/>
            ))}
          </g>
        </defs>
        <use href="#whorl"/>
        <use href="#whorl" transform="rotate(11.25) scale(.77)"/>
        <use href="#whorl" transform="scale(.53)"/>
        <use href="#whorl" transform="rotate(11.25) scale(.35)"/>
      </svg>
    </div>
  )
}

export default function EnvelopeIntro({ opening, onOpen, onDone }) {
  return (
    <>
      <div className="entrance">
        <FallingFlowers />
        <div className="cover">
          <Ganesh />
          <p className="label ornament">The wedding of</p>
          <h1>Amit <em>&amp;</em> Bhumika</h1>
          <div className="ornament"><Lotus /></div>
          <p className="date">12 February 2027</p>
          <p className="place">Surat, Gujarat</p>
          <Seal onOpen={onOpen}/>
        </div>
        {opening && <Bloom onDone={onDone}/>}
      </div>
      {opening && (
        <div className="stardust" aria-hidden="true">
          {Array.from({length: 36}, (_, i) => (
            <i key={i} style={{
              '--angle': (i * 137.5) + 'deg',
              '--travel': (38 + (i * 13 % 56)) + 'vmax',
              animationDelay: (.52 + i % 7 * .035) + 's',
            }}/>
          ))}
        </div>
      )}
    </>
  )
}
