import { useEffect, useRef, useState, useCallback } from 'react'
import { motion } from 'framer-motion'

export default function ScratchCard() {
  const canvasRef = useRef(null)
  const containerRef = useRef(null)
  const [revealed, setRevealed] = useState(false)
  const [percent, setPercent] = useState(0)
  const isDrawing = useRef(false)

  const initCanvas = useCallback(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return

    const rect = container.getBoundingClientRect()
    const dpr = window.devicePixelRatio || 1
    canvas.width = rect.width * dpr
    canvas.height = rect.height * dpr
    canvas.style.width = `${rect.width}px`
    canvas.style.height = `${rect.height}px`

    const ctx = canvas.getContext('2d')
    ctx.scale(dpr, dpr)

    // Gold foil scratch surface
    const gradient = ctx.createLinearGradient(0, 0, rect.width, rect.height)
    gradient.addColorStop(0, '#c9a227')
    gradient.addColorStop(0.3, '#f5e6b8')
    gradient.addColorStop(0.5, '#d4af37')
    gradient.addColorStop(0.7, '#f5e6b8')
    gradient.addColorStop(1, '#b8941f')
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, rect.width, rect.height)

    // Add sparkle texture
    ctx.fillStyle = 'rgba(255,255,255,0.3)'
    for (let i = 0; i < 60; i++) {
      ctx.beginPath()
      ctx.arc(Math.random() * rect.width, Math.random() * rect.height, Math.random() * 2, 0, Math.PI * 2)
      ctx.fill()
    }

    // Instruction text on scratch layer
    ctx.fillStyle = '#5c0a1e'
    ctx.font = 'italic 16px "Cormorant Garamond", serif'
    ctx.textAlign = 'center'
    ctx.fillText('Scratch to reveal our special day ✨', rect.width / 2, rect.height / 2)
  }, [])

  useEffect(() => {
    initCanvas()
    window.addEventListener('resize', initCanvas)
    return () => window.removeEventListener('resize', initCanvas)
  }, [initCanvas])

  const scratch = (x, y) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    ctx.globalCompositeOperation = 'destination-out'
    ctx.beginPath()
    ctx.arc(x, y, 24, 0, Math.PI * 2)
    ctx.fill()
  }

  const checkReveal = () => {
    const canvas = canvasRef.current
    if (!canvas || revealed) return
    const ctx = canvas.getContext('2d')
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
    let transparent = 0
    for (let i = 3; i < imageData.data.length; i += 4) {
      if (imageData.data[i] === 0) transparent++
    }
    const pct = (transparent / (imageData.data.length / 4)) * 100
    setPercent(Math.round(pct))
    if (pct > 45) setRevealed(true)
  }

  const getPos = (e) => {
    const canvas = canvasRef.current
    const rect = canvas.getBoundingClientRect()
    const clientX = e.touches ? e.touches[0].clientX : e.clientX
    const clientY = e.touches ? e.touches[0].clientY : e.clientY
    return { x: clientX - rect.left, y: clientY - rect.top }
  }

  const handleStart = (e) => {
    e.preventDefault()
    isDrawing.current = true
    const { x, y } = getPos(e)
    scratch(x, y)
  }

  const handleMove = (e) => {
    if (!isDrawing.current) return
    e.preventDefault()
    const { x, y } = getPos(e)
    scratch(x, y)
  }

  const handleEnd = () => {
    isDrawing.current = false
    checkReveal()
  }

  return (
    <section className="py-20 px-4 relative">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-[#c9a227]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-[#8b1538]/5 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-lg mx-auto text-center relative z-10"
      >
        <p className="font-script text-2xl text-[#8b1538] mb-1">✨ Save the Date ✨</p>
        <h2 className="font-display text-3xl md:text-4xl text-[#5c0a1e] mb-2">Reveal Our Special Day</h2>
        <p className="font-serif text-lg text-[#8b6914] mb-10 italic">Scratch the golden card to unveil the date</p>

        <div
          ref={containerRef}
          className="relative mx-auto w-full max-w-sm aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border-4 border-[#c9a227]"
          style={{
            background: 'linear-gradient(135deg, #5c0a1e 0%, #8b1538 50%, #5c0a1e 100%)',
          }}
        >
          {/* Revealed content underneath */}
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6">
            <div className="absolute inset-0 opacity-20" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23c9a227' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }} />
            <p className="font-script text-[#e8d5a3] text-2xl mb-2">Our Wedding Day</p>
            <p className="font-display text-5xl md:text-6xl gold-shimmer font-bold">12</p>
            <p className="font-display text-2xl md:text-3xl text-[#f5e6b8] tracking-widest uppercase">February</p>
            <p className="font-display text-4xl md:text-5xl text-[#e8d5a3] font-bold">2027</p>
            <div className="mt-4 flex items-center gap-3">
              <div className="h-px w-12 bg-[#c9a227]" />
              <span className="font-script text-xl text-[#e8d5a3]">Amit & Bhumika</span>
              <div className="h-px w-12 bg-[#c9a227]" />
            </div>
          </div>

          {/* Scratch canvas */}
          <canvas
            ref={canvasRef}
            className={`absolute inset-0 touch-none cursor-crosshair transition-opacity duration-700 ${revealed ? 'opacity-0 pointer-events-none' : ''}`}
            onMouseDown={handleStart}
            onMouseMove={handleMove}
            onMouseUp={handleEnd}
            onMouseLeave={handleEnd}
            onTouchStart={handleStart}
            onTouchMove={handleMove}
            onTouchEnd={handleEnd}
          />
        </div>

        {!revealed && percent > 0 && (
          <p className="mt-4 text-sm text-[#8b6914]">{percent}% revealed — keep scratching!</p>
        )}
        {revealed && (
          <motion.p
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-6 font-script text-3xl text-[#8b1538]"
          >
            Mark your calendars! 🎉
          </motion.p>
        )}
      </motion.div>
    </section>
  )
}
