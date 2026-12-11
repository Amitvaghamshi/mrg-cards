import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './envelope.css'

function EmbossedFlorals() {
  return (
    <svg
      className="absolute inset-0 w-full h-[55%] pointer-events-none"
      viewBox="0 0 400 220"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
    >
      <defs>
        <filter id="emboss">
          <feGaussianBlur in="SourceAlpha" stdDeviation="1" result="blur" />
          <feOffset dx="0.5" dy="0.5" result="offsetBlur" />
          <feComposite in="SourceGraphic" in2="offsetBlur" operator="over" />
        </filter>
      </defs>
      <g fill="none" stroke="#ffffff" strokeWidth="0.8" opacity="0.18" filter="url(#emboss)">
        {/* Left bouquet */}
        <path d="M30,180 Q20,140 45,120 Q70,100 55,75 Q40,50 65,45 Q85,40 90,65 Q95,90 75,105 Q55,120 60,150 Q65,175 30,180" />
        <path d="M55,75 Q65,60 80,70 Q90,80 75,90" />
        <path d="M45,120 Q35,105 50,95 Q65,85 60,105" />
        <circle cx="72" cy="58" r="8" />
        <circle cx="48" cy="88" r="6" />
        <circle cx="58" cy="130" r="7" />
        {/* Right bouquet */}
        <path d="M370,180 Q380,140 355,120 Q330,100 345,75 Q360,50 335,45 Q315,40 310,65 Q305,90 325,105 Q345,120 340,150 Q335,175 370,180" />
        <path d="M345,75 Q335,60 320,70 Q310,80 325,90" />
        <circle cx="328" cy="58" r="8" />
        <circle cx="352" cy="88" r="6" />
        {/* Center top florals */}
        <path d="M200,30 Q185,50 200,70 Q215,50 200,30" />
        <path d="M170,55 Q160,75 175,90 Q190,75 170,55" />
        <path d="M230,55 Q240,75 225,90 Q210,75 230,55" />
        <path d="M200,70 Q200,95 200,115" />
        <circle cx="200" cy="45" r="10" />
        <circle cx="175" cy="72" r="7" />
        <circle cx="225" cy="72" r="7" />
        {/* Scattered small blooms */}
        {[
          [120, 90], [280, 90], [150, 130], [250, 130], [100, 150], [300, 150],
        ].map(([cx, cy]) => (
          <g key={`${cx}-${cy}`}>
            <circle cx={cx} cy={cy} r="5" />
            <path d={`M${cx},${cy - 8} Q${cx + 4},${cy - 4} ${cx},${cy} Q${cx - 4},${cy - 4} ${cx},${cy - 8}`} />
          </g>
        ))}
      </g>
    </svg>
  )
}

function WaxSeal({ breaking }) {
  return (
    <motion.div
      className="relative seal-glow"
      animate={breaking ? { scale: 1.4, opacity: 0, rotate: 15 } : {}}
      transition={{ duration: 0.6 }}
    >
      {/* Tap rings */}
      {!breaking && (
        <>
          <div className="absolute inset-0 rounded-full border border-white/20 tap-ring" />
          <div className="absolute inset-0 rounded-full border border-white/10 tap-ring" style={{ animationDelay: '1s' }} />
        </>
      )}

      <svg viewBox="0 0 160 160" className="w-36 h-36 md:w-44 md:h-44">
        <defs>
          <radialGradient id="sealBase" cx="38%" cy="32%" r="65%">
            <stop offset="0%" stopColor="#faf3e0" />
            <stop offset="35%" stopColor="#e8dcc0" />
            <stop offset="70%" stopColor="#c4b090" />
            <stop offset="100%" stopColor="#9a8868" />
          </radialGradient>
          <radialGradient id="sealInner" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f0e8d4" />
            <stop offset="100%" stopColor="#d4c4a8" />
          </radialGradient>
        </defs>

        {/* Drop shadow */}
        <ellipse cx="82" cy="88" rx="68" ry="66" fill="rgba(0,0,0,0.25)" />

        {/* Main seal body */}
        <circle cx="80" cy="80" r="72" fill="url(#sealBase)" />
        <circle cx="80" cy="80" r="72" fill="none" stroke="#8a7858" strokeWidth="1.5" opacity="0.4" />

        {/* Outer raised rim */}
        <circle cx="80" cy="80" r="66" fill="none" stroke="#a89878" strokeWidth="3" opacity="0.6" />
        <circle cx="80" cy="80" r="62" fill="none" stroke="#7a6848" strokeWidth="1" />

        {/* Ornate paisley ring */}
        <circle cx="80" cy="80" r="56" fill="url(#sealInner)" />
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => (
          <g key={angle} transform={`rotate(${angle} 80 80)`}>
            <path
              d="M80,26 Q84,30 80,34 Q76,30 80,26"
              fill="#9a8868"
              opacity="0.5"
            />
            <ellipse cx="80" cy="28" rx="3" ry="5" fill="none" stroke="#8a7858" strokeWidth="0.6" />
          </g>
        ))}

        {/* Inner decorative scallop */}
        <circle cx="80" cy="80" r="48" fill="none" stroke="#8a7858" strokeWidth="0.8" strokeDasharray="3 4" opacity="0.5" />

        {/* Filigree corners inside ring */}
        {[45, 135, 225, 315].map((angle) => (
          <g key={angle} transform={`rotate(${angle} 80 80)`}>
            <path d="M80,38 Q88,42 80,48 Q72,42 80,38" fill="none" stroke="#7a6848" strokeWidth="0.7" opacity="0.6" />
          </g>
        ))}

        {/* Monogram area */}
        <circle cx="80" cy="82" r="34" fill="#ddd0b4" opacity="0.35" />

        {/* A&B monogram */}
        <text
          x="80"
          y="92"
          textAnchor="middle"
          fontFamily="'Great Vibes', cursive"
          fontSize="38"
          fill="#5c4838"
          style={{ textShadow: '0 1px 0 rgba(255,255,255,0.4)' }}
        >
          A&amp;B
        </text>

        {/* Highlight */}
        <ellipse cx="62" cy="58" rx="28" ry="18" fill="rgba(255,255,255,0.15)" transform="rotate(-20 62 58)" />
      </svg>
    </motion.div>
  )
}

function EnvelopeFlaps({ isOpening }) {
  const flapBase = {
    position: 'absolute',
    transformStyle: 'preserve-3d',
  }

  return (
    <>
      {/* Base envelope body */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(160deg, #7a1028 0%, #8b1538 40%, #721028 100%)',
        }}
      />

      {/* Fold crease lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-10" viewBox="0 0 100 100" preserveAspectRatio="none">
        <line x1="0" y1="0" x2="50" y2="50" stroke="rgba(0,0,0,0.15)" strokeWidth="0.3" />
        <line x1="100" y1="0" x2="50" y2="50" stroke="rgba(0,0,0,0.15)" strokeWidth="0.3" />
        <line x1="0" y1="100" x2="50" y2="50" stroke="rgba(0,0,0,0.15)" strokeWidth="0.3" />
        <line x1="100" y1="100" x2="50" y2="50" stroke="rgba(0,0,0,0.15)" strokeWidth="0.3" />
        <line x1="0" y1="0" x2="100" y2="0" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
      </svg>

      {/* Top flap — with florals */}
      <motion.div
        style={{
          ...flapBase,
          top: 0,
          left: 0,
          right: 0,
          height: '50%',
          transformOrigin: 'bottom center',
          background: 'linear-gradient(180deg, #a01840 0%, #921838 60%, #8b1538 100%)',
          clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
          zIndex: 20,
        }}
        animate={isOpening ? { rotateX: -175, y: -30, opacity: 0.6 } : {}}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <EmbossedFlorals />
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            background: 'linear-gradient(180deg, rgba(255,255,255,0.3) 0%, transparent 60%)',
          }}
        />
      </motion.div>

      {/* Left flap */}
      <motion.div
        style={{
          ...flapBase,
          top: 0,
          left: 0,
          width: '50%',
          height: '100%',
          transformOrigin: 'right center',
          background: 'linear-gradient(90deg, #6b0f22 0%, #801530 70%, #8b1538 100%)',
          clipPath: 'polygon(0 0, 100% 50%, 0 100%)',
          zIndex: 12,
        }}
        animate={isOpening ? { rotateY: 130, opacity: 0.4 } : {}}
        transition={{ duration: 1.1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Right flap */}
      <motion.div
        style={{
          ...flapBase,
          top: 0,
          right: 0,
          width: '50%',
          height: '100%',
          transformOrigin: 'left center',
          background: 'linear-gradient(270deg, #6b0f22 0%, #801530 70%, #8b1538 100%)',
          clipPath: 'polygon(100% 0, 0 50%, 100% 100%)',
          zIndex: 12,
        }}
        animate={isOpening ? { rotateY: -130, opacity: 0.4 } : {}}
        transition={{ duration: 1.1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Bottom flap */}
      <motion.div
        style={{
          ...flapBase,
          bottom: 0,
          left: 0,
          right: 0,
          height: '50%',
          transformOrigin: 'top center',
          background: 'linear-gradient(0deg, #5c0818 0%, #721028 60%, #8b1538 100%)',
          clipPath: 'polygon(0 100%, 50% 0, 100% 100%)',
          zIndex: 11,
        }}
        animate={isOpening ? { rotateX: 140, opacity: 0.4 } : {}}
        transition={{ duration: 1.1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      />
    </>
  )
}

export default function EnvelopeIntro({ onOpen, onOpenStart }) {
  const [isOpening, setIsOpening] = useState(false)

  const handleOpen = () => {
    if (isOpening) return
    setIsOpening(true)
    onOpenStart?.()
    setTimeout(onOpen, 2000)
  }

  return (
    <motion.div
      className="fixed inset-0 z-50 envelope-screen overflow-hidden"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.9 }}
    >
      {/* Texture layers */}
      <div className="absolute inset-0 envelope-grain pointer-events-none" />
      <div className="absolute inset-0 envelope-vignette pointer-events-none" />

      {/* Full-screen envelope */}
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{ perspective: '1200px' }}
      >
        <div className="relative w-full h-full max-w-lg mx-auto" style={{ transformStyle: 'preserve-3d' }}>
          {/* Inner letter */}
          <AnimatePresence>
            {isOpening && (
              <motion.div
                initial={{ y: '40%', opacity: 0, scale: 0.9 }}
                animate={{ y: '-15%', opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-x-6 md:inset-x-10 top-[20%] bottom-[25%] z-[5] rounded-sm flex flex-col items-center justify-center"
                style={{
                  background: 'linear-gradient(180deg, #fffaf3 0%, #f5ede0 100%)',
                  boxShadow: '0 -8px 40px rgba(0,0,0,0.3), inset 0 0 0 1px rgba(201,162,39,0.3)',
                }}
              >
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#c9a227] to-transparent" />
                <p className="font-script text-4xl md:text-5xl text-[#5c0a1e]">Amit & Bhumika</p>
                <div className="flex items-center gap-3 my-4">
                  <div className="h-px w-10 bg-[#c9a227]/60" />
                  <span className="text-[#c9a227] text-lg">✦</span>
                  <div className="h-px w-10 bg-[#c9a227]/60" />
                </div>
                <p className="font-display text-sm md:text-base text-[#8b6914] tracking-[0.35em] uppercase">
                  12 · 02 · 2027
                </p>
                <p className="font-serif text-[#8b6914] italic mt-3 text-sm">Surat, Gujarat</p>
              </motion.div>
            )}
          </AnimatePresence>

          <EnvelopeFlaps isOpening={isOpening} />

          {/* Interactive center overlay */}
          <button
            onClick={handleOpen}
            disabled={isOpening}
            className="absolute inset-0 z-30 flex flex-col items-center justify-center cursor-pointer bg-transparent border-none outline-none disabled:cursor-default"
            aria-label="Tap to reveal wedding invitation"
          >
            <AnimatePresence>
              {!isOpening && (
                <motion.div
                  exit={{ opacity: 0, scale: 0.85, filter: 'blur(8px)' }}
                  transition={{ duration: 0.5 }}
                  className="flex flex-col items-center px-6"
                >
                  <motion.p
                    className="font-script text-white text-3xl md:text-4xl mb-8 md:mb-10 invite-text-glow tracking-wide"
                    animate={{ opacity: [0.75, 1, 0.75] }}
                    transition={{ duration: 2.5, repeat: Infinity }}
                  >
                    Tap to Reveal
                  </motion.p>

                  <WaxSeal breaking={false} />

                  <motion.p
                    className="font-script text-white text-2xl md:text-3xl mt-8 md:mt-10 invite-text-glow"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.8 }}
                  >
                    To new beginnings!
                  </motion.p>

                  {/* Bottom hint */}
                  <motion.div
                    className="absolute bottom-10 flex flex-col items-center gap-2"
                    animate={{ opacity: [0.4, 0.8, 0.4] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <div className="w-5 h-8 rounded-full border-2 border-white/30 flex justify-center pt-1.5">
                      <motion.div
                        className="w-1 h-2 rounded-full bg-white/50"
                        animate={{ y: [0, 6, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      />
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {isOpening && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center"
              >
                <WaxSeal breaking={true} />
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="font-script text-white text-2xl md:text-3xl mt-6 invite-text-glow"
                >
                  Opening your invitation...
                </motion.p>
              </motion.div>
            )}
          </button>
        </div>
      </div>

      {/* Subtle gold corner ornaments */}
      <svg className="absolute top-6 left-6 w-12 h-12 opacity-20 pointer-events-none" viewBox="0 0 48 48">
        <path d="M0,0 L0,20 Q0,0 20,0 Z" fill="#c9a227" />
        <path d="M4,4 L4,14 Q4,4 14,4 Z" fill="none" stroke="#c9a227" strokeWidth="0.5" />
      </svg>
      <svg className="absolute top-6 right-6 w-12 h-12 opacity-20 pointer-events-none rotate-90" viewBox="0 0 48 48">
        <path d="M0,0 L0,20 Q0,0 20,0 Z" fill="#c9a227" />
      </svg>
      <svg className="absolute bottom-6 left-6 w-12 h-12 opacity-20 pointer-events-none -rotate-90" viewBox="0 0 48 48">
        <path d="M0,0 L0,20 Q0,0 20,0 Z" fill="#c9a227" />
      </svg>
      <svg className="absolute bottom-6 right-6 w-12 h-12 opacity-20 pointer-events-none rotate-180" viewBox="0 0 48 48">
        <path d="M0,0 L0,20 Q0,0 20,0 Z" fill="#c9a227" />
      </svg>
    </motion.div>
  )
}
