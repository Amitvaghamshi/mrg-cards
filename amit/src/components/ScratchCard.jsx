import { useRef, useState } from 'react'
import { Lotus } from './Ornaments'

export default function ScratchCard() {
  const [revealed, setRevealed] = useState(false)
  const previous = useRef(null)

  function scratch(event) {
    const canvas = event.currentTarget
    if (!canvas.hasPointerCapture(event.pointerId)) return
    const rect = canvas.getBoundingClientRect()
    const x = (event.clientX - rect.left) * canvas.width / rect.width
    const y = (event.clientY - rect.top) * canvas.height / rect.height
    const ctx = canvas.getContext('2d')
    ctx.globalCompositeOperation = 'destination-out'
    ctx.lineWidth = 108
    ctx.lineCap = 'round'
    ctx.beginPath()
    ctx.moveTo(previous.current?.x ?? x, previous.current?.y ?? y)
    ctx.lineTo(x, y)
    ctx.stroke()
    previous.current = { x, y }
  }

  function check(event) {
    previous.current = null
    const ctx = event.currentTarget.getContext('2d')
    const pixels = ctx.getImageData(0, 0, 720, 460).data
    let cleared = 0
    for (let i = 3; i < pixels.length; i += 4) {
      if (pixels[i] === 0) cleared++
    }
    if (cleared > pixels.length / 4 * .32) setRevealed(true)
  }

  return (
    <div>
      <div className={'scratch' + (revealed ? ' revealed' : '')}>
        <Lotus/>
        <strong>12</strong>
        <p className="label">February 2027</p>
        <canvas width="720" height="460" aria-hidden="true"
          ref={paintFoil}
          onPointerDown={event => {
            event.currentTarget.setPointerCapture(event.pointerId)
            scratch(event)
          }}
          onPointerMove={scratch}
          onLostPointerCapture={check}/>
      </div>
      <button className="reveal-date" onClick={() => setRevealed(true)} disabled={revealed}>
        {revealed ? 'Friday, 12 February 2027' : 'Scratch the gold or tap here to reveal'}
      </button>
    </div>
  )
}

function paintFoil(canvas) {
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  const foil = ctx.createLinearGradient(0,0,720,460)
  ;['#bb8033','#fff1b8','#e3b65f','#fff0b3','#b47828'].forEach((color,i) => foil.addColorStop(i/4,color))
  ctx.fillStyle = foil
  ctx.fillRect(0,0,720,460)
  ctx.strokeStyle = '#955321'
  ctx.strokeRect(16,16,688,428)
  ctx.strokeRect(23,23,674,414)
  ctx.fillStyle = '#752039'
  ctx.textAlign = 'center'
  ctx.font = 'italic 64px Georgia, serif'
  ctx.fillText('Save the date',360,248)
  ctx.font = '36px Georgia, serif'
  ctx.fillText('✧',360,142)
  ctx.fillText('✧',360,350)
}
