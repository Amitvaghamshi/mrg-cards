import { useEffect, useRef, useState } from 'react'

export default function Scratch() {
  const wrapRef = useRef(null)
  const canvasRef = useRef(null)
  const drawing = useRef(false)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    const wrap = wrapRef.current
    if (!canvas || !wrap) return

    const paint = () => {
      const { width, height } = wrap.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = width * dpr
      canvas.height = height * dpr
      const ctx = canvas.getContext('2d')
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const gradient = ctx.createLinearGradient(0, 0, width, height)
      gradient.addColorStop(0, '#e7c3c8')
      gradient.addColorStop(0.45, '#d7a8b0')
      gradient.addColorStop(1, '#c48996')
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, width, height)

      ctx.strokeStyle = 'rgba(255, 248, 242, 0.45)'
      ctx.lineWidth = 1
      for (let i = 0; i < 7; i += 1) {
        const x = 24 + (i * width) / 7
        ctx.beginPath()
        ctx.ellipse(x, height * 0.5, 16, 7, -0.6, 0, Math.PI * 2)
        ctx.stroke()
      }
      for (let i = 0; i < 26; i += 1) {
        ctx.fillStyle = i % 2 ? 'rgba(255,255,255,0.7)' : 'rgba(255, 232, 214, 0.55)'
        ctx.beginPath()
        ctx.arc(Math.random() * width, Math.random() * height, Math.random() * 1.5 + 0.4, 0, Math.PI * 2)
        ctx.fill()
      }

      ctx.fillStyle = 'rgba(90, 42, 48, 0.72)'
      ctx.font = '500 13px Cinzel, serif'
      ctx.textAlign = 'center'
      ctx.fillText('SCRATCH TO REVEAL', width / 2, height / 2 + 4)
    }

    paint()
    window.addEventListener('resize', paint)
    return () => window.removeEventListener('resize', paint)
  }, [])

  const scratch = (clientX, clientY) => {
    const canvas = canvasRef.current
    if (!canvas || revealed) return
    const rect = canvas.getBoundingClientRect()
    const ctx = canvas.getContext('2d')
    const dpr = canvas.width / rect.width
    const radius = Math.max(28, rect.width * 0.08)
    ctx.save()
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.globalCompositeOperation = 'destination-out'
    ctx.beginPath()
    ctx.arc((clientX - rect.left) * dpr, (clientY - rect.top) * dpr, radius * dpr, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
  }

  const check = () => {
    const canvas = canvasRef.current
    if (!canvas || revealed) return
    const ctx = canvas.getContext('2d')
    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height)
    let clear = 0
    let total = 0
    for (let i = 3; i < data.length; i += 64) {
      total += 1
      if (data[i] < 40) clear += 1
    }
    if (total && clear / total > 0.42) setRevealed(true)
  }

  return (
    <div className="scratch">
      <div ref={wrapRef} className={`scratch-card ${revealed ? 'is-open' : ''}`}>
        <div className="scratch-reveal">
          <p>You&apos;re invited</p>
          <strong>12 February 2027</strong>
          <span>Friday · 7:00 PM</span>
        </div>
        <canvas
          ref={canvasRef}
          className={revealed ? 'is-gone' : ''}
          onPointerDown={(event) => {
            drawing.current = true
            event.currentTarget.setPointerCapture(event.pointerId)
            scratch(event.clientX, event.clientY)
          }}
          onPointerMove={(event) => {
            if (!drawing.current) return
            scratch(event.clientX, event.clientY)
          }}
          onPointerUp={() => {
            drawing.current = false
            check()
          }}
          onPointerLeave={() => {
            if (!drawing.current) return
            drawing.current = false
            check()
          }}
        />
      </div>
      <p className="scratch-hint">{revealed ? 'Mark your calendar' : 'Scratch the card'}</p>
    </div>
  )
}
