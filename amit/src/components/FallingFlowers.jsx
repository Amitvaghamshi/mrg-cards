import { motion } from 'framer-motion'

const COLORS = {
  marigold: ['#e8a317', '#f5c842', '#d4920a'],
  rose: ['#e8a0a0', '#d4788a', '#f0b8c0'],
  jasmine: ['#fffef5', '#f5f0e0', '#e8e0d0'],
  lotus: ['#ffb6c1', '#ff69b4', '#ffc0cb'],
}

function PetalSvg({ type, color }) {
  if (type === 'marigold') {
    return (
      <svg viewBox="0 0 24 32" className="w-full h-full drop-shadow-sm">
        <path
          d="M12,2 C16,8 20,14 12,30 C4,14 8,8 12,2"
          fill={color}
          opacity="0.9"
        />
        <path d="M12,6 C13,12 12,20 12,26" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="0.5" />
      </svg>
    )
  }
  if (type === 'rose') {
    return (
      <svg viewBox="0 0 28 24" className="w-full h-full drop-shadow-sm">
        <path
          d="M14,2 C22,6 26,14 14,22 C2,14 6,6 14,2"
          fill={color}
          opacity="0.85"
        />
      </svg>
    )
  }
  if (type === 'jasmine') {
    return (
      <svg viewBox="0 0 20 20" className="w-full h-full">
        {[0, 72, 144, 216, 288].map((angle) => (
          <ellipse
            key={angle}
            cx="10"
            cy="5"
            rx="3"
            ry="5"
            fill={color}
            opacity="0.8"
            transform={`rotate(${angle} 10 10)`}
          />
        ))}
        <circle cx="10" cy="10" r="2.5" fill="#fffde8" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" className="w-full h-full">
      <circle cx="12" cy="12" r="6" fill={color} opacity="0.7" />
    </svg>
  )
}

const TYPES = ['marigold', 'rose', 'jasmine', 'marigold', 'rose']

function createFlowers(count) {
  return Array.from({ length: count }, (_, i) => {
    const type = TYPES[i % TYPES.length]
    const palette = COLORS[type === 'lotus' ? 'lotus' : type]
    return {
      id: i,
      type,
      color: palette[i % palette.length],
      left: `${(i * 17 + 7) % 100}%`,
      size: type === 'jasmine' ? 10 + (i % 8) : 14 + (i % 18),
      delay: (i * 0.7) % 12,
      duration: 10 + (i % 8) * 2,
      sway: 30 + (i % 5) * 15,
      opacity: 0.35 + (i % 4) * 0.15,
      layer: i % 3,
    }
  })
}

const FLOWERS = createFlowers(36)

export default function FallingFlowers() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-[1]">
      {FLOWERS.map((flower) => (
        <motion.div
          key={flower.id}
          className="absolute"
          style={{
            left: flower.left,
            width: flower.size,
            height: flower.size,
            zIndex: flower.layer,
            opacity: flower.opacity,
          }}
          initial={{ y: '-5vh', rotate: 0, x: 0 }}
          animate={{
            y: ['-5vh', '105vh'],
            x: [0, flower.sway, -flower.sway * 0.6, flower.sway * 0.4, 0],
            rotate: [0, 180, 360, 540, 720],
          }}
          transition={{
            duration: flower.duration,
            delay: flower.delay,
            repeat: Infinity,
            ease: 'linear',
            x: { duration: flower.duration, ease: 'easeInOut' },
          }}
        >
          <PetalSvg type={flower.type} color={flower.color} />
        </motion.div>
      ))}
    </div>
  )
}
