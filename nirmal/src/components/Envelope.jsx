function scallopPath() {
  const points = Array.from({ length: 32 }, (_, i) => {
    const angle = (i / 32) * Math.PI * 2 - Math.PI / 2
    const radius = i % 2 === 0 ? 94 : 86
    return [100 + Math.cos(angle) * radius, 100 + Math.sin(angle) * radius]
  })
  return points.map((point, i) => `${i === 0 ? 'M' : 'L'}${point[0].toFixed(2)},${point[1].toFixed(2)}`).join(' ') + ' Z'
}

function WaxSeal() {
  const edge = scallopPath()
  return (
    <svg className="seal-svg" viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <radialGradient id="wax" cx="36%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#b85a58" />
          <stop offset="42%" stopColor="#8a3034" />
          <stop offset="100%" stopColor="#4c1519" />
        </radialGradient>
      </defs>
      <path d={edge} fill="#3a1014" transform="translate(0 3)" opacity="0.35" />
      <path d={edge} fill="url(#wax)" />
      <path d={edge} fill="none" stroke="#3d1216" strokeWidth="2" />
      <circle cx="100" cy="100" r="64" fill="none" stroke="#f0d7c4" strokeWidth="1.35" />
      <circle cx="100" cy="100" r="58" fill="none" stroke="#f0d7c4" strokeWidth="0.45" opacity="0.75" />
      <path d="M64 70 C78 62, 90 68, 100 74 C110 68, 122 62, 136 70" fill="none" stroke="#f0d7c4" strokeWidth="1.15" />
      <path d="M100 64 L102.6 71 L100 69 L97.4 71 Z" fill="#f0d7c4" />
      <path d="M64 130 C78 138, 90 132, 100 126 C110 132, 122 138, 136 130" fill="none" stroke="#f0d7c4" strokeWidth="1.15" />
      <path d="M100 136 L102.6 129 L100 131 L97.4 129 Z" fill="#f0d7c4" />
      <ellipse cx="76" cy="74" rx="24" ry="12" fill="#fff" opacity="0.14" transform="rotate(-28 76 74)" />
    </svg>
  )
}

export default function Envelope({ opening, onOpen }) {
  return (
    <div className={`envelope-screen ${opening ? 'is-opening' : ''}`}>
      <div className="envelope">
        <div className="envelope-watermark" aria-hidden="true" />
        <div className="envelope-pocket" aria-hidden="true" />
        <div className="envelope-flap">
          <svg className="flap-sprig" viewBox="0 0 160 70" aria-hidden="true">
            <path d="M80 64 C74 40, 46 24, 24 12" fill="none" stroke="#d5c6b0" strokeWidth="1.1" />
            <path d="M80 64 C86 40, 114 24, 136 12" fill="none" stroke="#d5c6b0" strokeWidth="1.1" />
            <ellipse cx="32" cy="16" rx="8" ry="3.4" transform="rotate(-40 32 16)" fill="#eadfcf" />
            <ellipse cx="128" cy="16" rx="8" ry="3.4" transform="rotate(40 128 16)" fill="#eadfcf" />
            <ellipse cx="50" cy="30" rx="7" ry="3" transform="rotate(-16 50 30)" fill="#f3eadf" />
            <ellipse cx="110" cy="30" rx="7" ry="3" transform="rotate(16 110 30)" fill="#f3eadf" />
          </svg>
        </div>

        <button type="button" className="seal-btn" onClick={onOpen} aria-label="Tap to open the invitation">
          <WaxSeal />
          <span className="seal-words">
            Tap to
            <br />
            open
          </span>
        </button>

        <div className="envelope-caption">
          <p className="caption-script">Nirmal & Hemanshi</p>
          <div className="caption-row">
            <span />
            <i>✦</i>
            <span />
          </div>
          <p className="caption-caps">You are invited</p>
          <div className="caption-row">
            <span />
            <i>✦</i>
            <span />
          </div>
        </div>
      </div>
    </div>
  )
}
