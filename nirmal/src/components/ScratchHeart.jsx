import { useEffect, useRef, useState } from 'react'

const HEART = 'M120 206 C120 206 18 132 18 74 C18 36 46 16 76 16 C96 16 112 28 120 48 C128 28 144 16 164 16 C194 16 222 36 222 74 C222 132 120 206 120 206 Z'

export default function ScratchHeart() {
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
      const scaleX = width / 240
      const scaleY = height / 220
      ctx.save()
      ctx.scale(scaleX, scaleY)
      const path = new Path2D(HEART)
      const gradient = ctx.createLinearGradient(40, 20, 200, 200)
      gradient.addColorStop(0, '#a24b45')
      gradient.addColorStop(0.5, '#8a3834')
      gradient.addColorStop(1, '#6d2b2c')
      ctx.fillStyle = gradient
      ctx.fill(path)
      for (let i = 0; i < 180; i += 1) {
        const x = 20 + Math.random() * 200
        const y = 16 + Math.random() * 180
        if (!ctx.isPointInPath(path, x, y)) continue
        ctx.fillStyle = Math.random() > 0.55 ? 'rgba(255,255,255,0.85)' : 'rgba(255,220,200,0.45)'
        ctx.beginPath()
        ctx.arc(x, y, Math.random() * 1.6 + 0.3, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.restore()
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
    ctx.save()
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.globalCompositeOperation = 'destination-out'
    ctx.beginPath()
    const radius = Math.max(28, rect.width * 0.085)
    ctx.arc((clientX - rect.left) * dpr, (clientY - rect.top) * dpr, radius * dpr, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
  }

  const check = () => {
    const canvas = canvasRef.current
    const wrap = wrapRef.current
    if (!canvas || !wrap) return
    const ctx = canvas.getContext('2d')
    const path = new Path2D(HEART)
    let clear = 0
    let total = 0
    ctx.save()
    ctx.setTransform(canvas.width / 240, 0, 0, canvas.height / 220, 0, 0)
    for (let y = 16; y <= 200; y += 10) {
      for (let x = 18; x <= 222; x += 10) {
        if (!ctx.isPointInPath(path, x, y)) continue
        total += 1
        const pixel = ctx.getImageData((x / 240) * canvas.width, (y / 220) * canvas.height, 1, 1).data
        if (pixel[3] < 40) clear += 1
      }
    }
    ctx.restore()
    if (total && clear / total > 0.45) setRevealed(true)
  }

  return (
    <div className={`scratch-panel ${revealed ? 'is-open' : ''}`}>
      <div ref={wrapRef} className={`heart ${revealed ? 'is-open' : ''}`}>
        <svg className="heart-shape" viewBox="0 0 240 220" aria-hidden="true">
          <path d={HEART} />
        </svg>
        <div className="heart-reveal">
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
      <p className="scratch-hint">{revealed ? 'Mark your calendar' : 'Scratch the heart'}</p>
    </div>
  )
}
