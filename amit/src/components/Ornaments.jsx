export function Ganesh() {
  return (
    <svg className="ganesh" viewBox="0 0 100 94" aria-hidden="true" fill="currentColor">
      <path d="M27 28Q51 14 73 28Q50 22 27 28M32 21Q50 8 68 21Q50 16 32 21M39 14Q50 4 61 14Q50 10 39 14M50 1Q42 9 50 9Q58 9 50 1"/>
      <path d="M40 34C3 10 0 46 24 59Q34 65 31 56C10 46 9 20 40 34M60 34C95 10 100 46 75 59Q66 64 69 56C90 46 91 20 60 34"/>
      <path d="M34 39Q61 47 50 68C43 88 72 91 72 73C73 63 58 67 64 74C52 68 76 56 76 74C75 99 34 96 41 67Q50 48 34 39M61 39Q52 45 55 59Q57 45 61 39"/>
      <path d="M28 44Q35 45 39 51Q32 52 28 44M72 44Q65 45 61 51Q68 52 72 44M38 56Q37 67 27 71Q34 64 33 56M61 55L66 61L62 63Z"/>
      <path d="M49 27Q43 34 49 39Q55 34 49 27"/>
    </svg>
  )
}

export function Lotus() {
  return (
    <svg className="lotus" viewBox="0 0 60 36" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M30 31Q14 19 30 2Q46 19 30 31ZM30 31Q12 31 10 9L21 15M30 31Q48 31 50 9L39 15M30 31Q11 37 2 19L13 22M30 31Q49 37 58 19L47 22"/>
    </svg>
  )
}

export function Mandala() {
  return (
    <svg className="mandala" viewBox="-205 -205 410 410" fill="none" stroke="currentColor" aria-hidden="true">
      {[33, 37, 70, 72, 121, 125, 164, 168].map(r => <circle key={r} r={r}/>)}
      {Array.from({ length: 24 }, (_, i) =>
        <g key={i} transform={`rotate(${i * 15})`}>
          <path d="M0 0Q-9 22 0 33Q9 22 0 0M0 37Q-13 56 0 69Q13 56 0 37M0 72Q-23 95 0 121Q23 95 0 72M0 89Q-10 99 0 113Q10 99 0 89M0 125Q-25 143 0 164Q25 143 0 125M0 168Q-23 168 -25 185Q-9 180 0 200Q9 180 25 185Q23 168 0 168"/>
          <circle cy="144" r="6"/><circle cy="177" r="3" fill="currentColor"/>
        </g>
      )}
    </svg>
  )
}
