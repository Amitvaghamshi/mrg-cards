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
          <stop offset="0%" stopColor="#c46a66" />
          <stop offset="38%" stopColor="#8a3034" />
          <stop offset="100%" stopColor="#4c1519" />
        </radialGradient>
      </defs>
      <path d={edge} fill="#3a1014" transform="translate(0 4)" opacity="0.4" />
      <path d={edge} fill="url(#wax)" />
      <path d={edge} fill="none" stroke="#3d1216" strokeWidth="2" />
      <circle cx="100" cy="100" r="66" fill="none" stroke="#f0d7c4" strokeWidth="1.2" />
      <circle cx="100" cy="100" r="60" fill="none" stroke="#f0d7c4" strokeWidth="0.45" opacity="0.8" />
      <path d="M62 68 C78 58, 90 66, 100 74 C110 66, 122 58, 138 68" fill="none" stroke="#f0d7c4" strokeWidth="1.15" />
      <path d="M100 60 L103 69 L100 66.5 L97 69 Z" fill="#f0d7c4" />
      <path d="M62 132 C78 142, 90 134, 100 126 C110 134, 122 142, 138 132" fill="none" stroke="#f0d7c4" strokeWidth="1.15" />
      <path d="M100 140 L103 131 L100 133.5 L97 131 Z" fill="#f0d7c4" />
      <ellipse cx="74" cy="72" rx="26" ry="13" fill="#fff" opacity="0.16" transform="rotate(-28 74 72)" />
    </svg>
  )
}

const SPARKLES = [
  { left: '6%', top: '18%', delay: '0s' },
  { left: '86%', top: '14%', delay: '0.6s' },
  { left: '92%', top: '62%', delay: '1.1s' },
  { left: '4%', top: '70%', delay: '0.3s' },
  { left: '48%', top: '2%', delay: '1.5s' },
]

export default function Envelope({ opening, onOpen }) {
  return (
    <div className={`envelope-screen ${opening ? 'is-opening' : ''}`}>
      <div className="envelope">
        <div className="envelope-glow" aria-hidden="true" />
        <div className="envelope-watermark" aria-hidden="true" />
        <div className="envelope-pocket" aria-hidden="true" />

        {Array.from({ length: 8 }, (_, i) => (
          <span
            key={i}
            className={`petal env-petal ${i % 2 ? 'sway-b' : ''}`}
            style={{
              left: `${8 + ((i * 13) % 84)}%`,
              animationDelay: `${-i * 0.8}s`,
              animationDuration: `${12 + (i % 5)}s`,
              width: `${7 + (i % 3) * 2}px`,
            }}
          />
        ))}

        <div className="envelope-corners" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>

        <div className="envelope-card">
          <p className="card-kicker">The wedding of</p>
          <p className="caption-script">
            Nirmal <em>&</em> Hemanshi
          </p>
          <div className="caption-row">
            <span />
            <i>✦</i>
            <span />
          </div>
          <p className="caption-caps">You are invited</p>
          <p className="card-date">12 February 2027 · Surat</p>
        </div>

        <div className="envelope-flap">
          <svg className="flap-line" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <polyline points="0,0 50,100 100,0" fill="none" stroke="#c6a36a" strokeWidth="0.45" />
          </svg>
          <svg className="flap-sprig" viewBox="0 0 180 78" aria-hidden="true">
            <path d="M90 70 C82 42, 48 26, 18 14" fill="none" stroke="#c9b59a" strokeWidth="1.1" />
            <path d="M90 70 C98 42, 132 26, 162 14" fill="none" stroke="#c9b59a" strokeWidth="1.1" />
            <ellipse cx="28" cy="18" rx="9" ry="3.6" transform="rotate(-42 28 18)" fill="#eadfcf" />
            <ellipse cx="152" cy="18" rx="9" ry="3.6" transform="rotate(42 152 18)" fill="#eadfcf" />
            <ellipse cx="52" cy="34" rx="8" ry="3.2" transform="rotate(-18 52 34)" fill="#f4ece3" />
            <ellipse cx="128" cy="34" rx="8" ry="3.2" transform="rotate(18 128 34)" fill="#f4ece3" />
            <circle cx="90" cy="22" r="5.5" fill="#f7f1e8" stroke="#c9b59a" strokeWidth="0.8" />
            <circle cx="90" cy="22" r="2" fill="#e7c98a" />
          </svg>
        </div>

        <div className="sparkles" aria-hidden="true">
          {SPARKLES.map((spark) => (
            <i key={`${spark.left}-${spark.top}`} style={{ left: spark.left, top: spark.top, animationDelay: spark.delay }} />
          ))}
        </div>

        <button type="button" className="seal-btn" onClick={onOpen} aria-label="Tap to open the invitation">
          <span className="seal-orbit" />
          <span className="seal-ring" />
          <span className="seal-ring late" />
          <WaxSeal />
          <span className="seal-shine" />
          <span className="seal-words">
            <em>N · H</em>
            Tap to
            <br />
            open
          </span>
        </button>
      </div>
    </div>
  )
}
