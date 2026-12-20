export default function FallingFlowers() {
  return (
    <div className="petals" aria-hidden="true">
      {Array.from({length: 22}, (_, i) => (
        <i key={i} style={{
          left: (i * 37 % 100) + '%',
          width: (7 + i % 8) + 'px',
          animationDuration: (10 + i % 7) + 's',
          animationDelay: -(i * 1.77) + 's',
        }}/>
      ))}
    </div>
  )
}
