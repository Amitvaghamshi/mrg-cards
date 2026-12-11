function Vine() {
  return (
    <svg className="vine" viewBox="0 0 180 900" preserveAspectRatio="xMinYMin slice" aria-hidden="true">
      <path d="M24 0 C70 70 8 130 48 210 C92 290 18 360 56 460 C96 560 20 640 62 760 C84 830 40 870 28 900" fill="none" stroke="#8ea58a" strokeWidth="1.6" />
      <path d="M48 210 C90 190 110 230 96 260" fill="none" stroke="#8ea58a" strokeWidth="1.1" />
      <path d="M56 460 C20 440 8 490 34 510" fill="none" stroke="#8ea58a" strokeWidth="1.1" />
      <g fill="#d7e4cf">
        <ellipse cx="30" cy="60" rx="18" ry="7" transform="rotate(-48 30 60)" />
        <ellipse cx="62" cy="110" rx="16" ry="6" transform="rotate(20 62 110)" />
        <ellipse cx="86" cy="180" rx="18" ry="6.5" transform="rotate(32 86 180)" />
        <ellipse cx="24" cy="250" rx="16" ry="6" transform="rotate(-30 24 250)" />
        <ellipse cx="40" cy="340" rx="17" ry="6" transform="rotate(-18 40 340)" />
        <ellipse cx="92" cy="420" rx="16" ry="6" transform="rotate(36 92 420)" />
        <ellipse cx="28" cy="520" rx="18" ry="6.5" transform="rotate(-28 28 520)" />
        <ellipse cx="80" cy="600" rx="16" ry="6" transform="rotate(24 80 600)" />
        <ellipse cx="36" cy="700" rx="17" ry="6" transform="rotate(-34 36 700)" />
        <ellipse cx="70" cy="800" rx="16" ry="6" transform="rotate(18 70 800)" />
      </g>
      <g fill="#e7b7c4">
        <circle cx="22" cy="120" r="7" />
        <circle cx="34" cy="120" r="6" />
        <circle cx="28" cy="110" r="6" />
        <circle cx="70" cy="250" r="6.5" />
        <circle cx="82" cy="250" r="5.5" />
        <circle cx="76" cy="240" r="5.5" />
        <circle cx="24" cy="430" r="7" />
        <circle cx="36" cy="430" r="6" />
        <circle cx="30" cy="420" r="6" />
        <circle cx="78" cy="610" r="6.5" />
        <circle cx="90" cy="610" r="5.5" />
        <circle cx="84" cy="600" r="5.5" />
        <circle cx="26" cy="800" r="7" />
        <circle cx="38" cy="800" r="6" />
        <circle cx="32" cy="790" r="6" />
      </g>
      <g fill="#f7e4c2">
        <circle cx="28" cy="116" r="2.2" />
        <circle cx="76" cy="246" r="2" />
        <circle cx="30" cy="426" r="2.2" />
        <circle cx="84" cy="606" r="2" />
        <circle cx="32" cy="796" r="2.2" />
      </g>
    </svg>
  )
}

function Flourish() {
  return (
    <svg viewBox="0 0 140 28" aria-hidden="true">
      <path d="M8 16 C28 16 36 6 54 8 C64 9 68 16 70 16 C72 16 76 9 86 8 C104 6 112 16 132 16" fill="none" stroke="#b08968" strokeWidth="0.8" />
      <path d="M70 6 C66 10 66 14 70 16 C74 14 74 10 70 6 Z" fill="#c4a07a" />
    </svg>
  )
}

export default function Gate({ opening, onOpen }) {
  return (
    <div className={`gate ${opening ? 'is-opening' : ''}`}>
      <div className="doors">
        <div className="door left">
          <Vine />
        </div>
        <div className="door right">
          <Vine />
        </div>
      </div>

      <div className="burst" aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => (
          <span key={i} style={{ transform: `rotate(${i * 30}deg)` }} />
        ))}
      </div>

      <div className="medal-wrap">
        <span className="medal-ring" />
        <span className="medal-ring late" />
        <button type="button" className="medallion" onClick={onOpen} aria-label="Tap to open the invitation">
          <Flourish />
          <span>
            Tap to
            <br />
            Open
          </span>
          <Flourish />
        </button>
      </div>

      <p className="gate-names">Parth & Dayu</p>
    </div>
  )
}
