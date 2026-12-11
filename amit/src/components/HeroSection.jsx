import { motion } from 'framer-motion'
import CouplePhoto from './CouplePhoto'
import './hero.css'

function SideFlorals({ side }) {
  const isLeft = side === 'left'
  return (
    <div
      className={`absolute ${isLeft ? 'left-1' : 'right-1'} top-[12%] bottom-[14%] w-12 sm:w-16 md:w-20 pointer-events-none opacity-70`}
      style={{ transform: isLeft ? 'none' : 'scaleX(-1)' }}
    >
      <svg viewBox="0 0 60 200" className="h-full w-full" preserveAspectRatio="none" aria-hidden>
        <g fill="none" stroke="#c9a227" strokeWidth="0.6" opacity="0.35">
          <path d="M30,200 Q10,150 25,100 Q5,60 30,10" />
        </g>
        {[
          [28, 25, '#f5c842'],
          [22, 80, '#f0b8c0'],
          [35, 130, '#e8a0a0'],
          [28, 175, '#f5c842'],
        ].map(([cx, cy, fill], i) => (
          <circle key={i} cx={cx} cy={cy} r="4.5" fill={fill} opacity="0.6" />
        ))}
      </svg>
    </div>
  )
}

function FullscreenArch() {
  return (
    <svg
      className="hero-arch-overlay"
      viewBox="0 0 390 844"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
    >
      <defs>
        <linearGradient id="heroArchStroke" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#c9a227" stopOpacity="0.15" />
          <stop offset="50%" stopColor="#f5e6b8" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#c9a227" stopOpacity="0.15" />
        </linearGradient>
      </defs>

      <path
        d="M16,820 L16,340 Q16,60 195,60 Q374,60 374,340 L374,820"
        stroke="url(#heroArchStroke)"
        strokeWidth="2"
      />
      <path
        d="M28,820 L28,345 Q28,78 195,78 Q362,78 362,345 L362,820"
        stroke="#c9a227"
        strokeWidth="0.5"
        opacity="0.25"
      />

      <g opacity="0.45">
        <path d="M195,60 Q165,78 145,98" stroke="#c9a227" strokeWidth="0.7" fill="none" />
        <path d="M195,60 Q225,78 245,98" stroke="#c9a227" strokeWidth="0.7" fill="none" />
        <circle cx="145" cy="95" r="3.5" fill="#f0b8c0" />
        <circle cx="245" cy="95" r="3.5" fill="#f0b8c0" />
        <circle cx="195" cy="68" r="4" fill="#f5c842" />
      </g>

      {[140, 180, 220, 260, 300, 340, 380, 420, 460].map((y) => (
        <path
          key={y}
          d={`M36,${y} Q195,${y - 5} 354,${y}`}
          stroke="#c9a227"
          strokeWidth="0.35"
          opacity="0.12"
        />
      ))}
    </svg>
  )
}

function GoldDivider({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-2.5 ${className}`}>
      <div className="h-px w-8 sm:w-12 bg-gradient-to-r from-transparent to-[#c9a227]/60 hero-shimmer-line" />
      <svg width="12" height="12" viewBox="0 0 16 16" className="text-[#c9a227]/80 shrink-0">
        <path fill="currentColor" d="M8,0 L9.5,5.5 L15,7 L9.5,8.5 L8,14 L6.5,8.5 L1,7 L6.5,5.5 Z" />
      </svg>
      <div className="h-px w-8 sm:w-12 bg-gradient-to-l from-transparent to-[#c9a227]/60 hero-shimmer-line" />
    </div>
  )
}

export default function HeroSection() {
  return (
    <section className="hero-section relative min-h-[100dvh] flex flex-col">
      {/* Background decor — full bleed, not a box */}
      <FullscreenArch />
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[10%] left-[8%] w-28 h-28 rounded-full bg-[#f5c842]/10 blur-3xl" />
        <div className="absolute top-[20%] right-[6%] w-36 h-36 rounded-full bg-[#e8a0a0]/10 blur-3xl" />
      </div>
      <SideFlorals side="left" />
      <SideFlorals side="right" />

      {/* Main content — flex-1, vertically centred, safe padding */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center w-full px-6 sm:px-10 pt-10 pb-2 min-h-0">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center w-full max-w-sm"
        >
          <motion.p
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-script text-2xl sm:text-3xl text-[#8b6914]"
          >
            Wedding Day
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="font-display text-sm sm:text-base text-[#5c0a1e]/85 tracking-[0.28em] mt-1"
          >
            12 · 02 · 27
          </motion.p>

          <GoldDivider className="my-4 sm:my-5" />

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.45, type: 'spring', stiffness: 150 }}
            className="relative hero-float"
          >
            <div className="absolute -inset-3 hero-photo-glow rounded-2xl" />
            <div className="relative">
              <div
                className="absolute -inset-[2px] rounded-2xl"
                style={{ background: 'linear-gradient(145deg, #e8d5a3, #c9a227, #8b1538, #c9a227)' }}
              />
              <CouplePhoto
                variant="hero"
                className="relative !w-[130px] sm:!w-[150px] !border-2 !border-[#fffdf8] shadow-md"
              />
            </div>
          </motion.div>

          <GoldDivider className="my-4 sm:my-5" />

          <motion.h1
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, type: 'spring', stiffness: 110 }}
            className="font-script text-[2.4rem] sm:text-[2.85rem] md:text-[3.2rem] gold-shimmer leading-[1.1]"
          >
            Amit & Bhumika
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.75 }}
            className="font-serif text-[13px] sm:text-sm text-[#8b6914] italic mt-3 leading-relaxed max-w-[280px]"
          >
            Together with their families, invite you to celebrate their union
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.85 }}
            className="mt-4 px-4 py-1.5 rounded-full border border-[#c9a227]/30"
          >
            <span className="font-display text-[9px] sm:text-[10px] uppercase tracking-[0.26em] text-[#5c0a1e]/75">
              Surat · Gujarat
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll — own row, never overlaps content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="relative z-10 shrink-0 flex flex-col items-center pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-3"
      >
        <div className="hero-scroll-bounce flex flex-col items-center gap-0.5">
          <span className="font-script text-sm sm:text-base text-[#8b6914]/70">Scroll down</span>
          <svg className="w-4 h-4 text-[#c9a227]/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </motion.div>
    </section>
  )
}
