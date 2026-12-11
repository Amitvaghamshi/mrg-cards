import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const WEDDING_DATE = new Date('2027-02-12T17:00:00+05:30')

function TimeBlock({ value, label }) {
  return (
    <div className="flex flex-col items-center">
      <motion.div
        key={value}
        initial={{ rotateX: -90, opacity: 0 }}
        animate={{ rotateX: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="relative w-16 h-20 md:w-20 md:h-24 rounded-xl flex items-center justify-center overflow-hidden"
        style={{
          background: 'linear-gradient(180deg, #3d0815 0%, #5c0a1e 50%, #3d0815 100%)',
          boxShadow: '0 4px 20px rgba(92,10,30,0.4), inset 0 1px 0 rgba(201,162,39,0.3)',
        }}
      >
        <span className="font-display text-3xl md:text-4xl font-bold text-[#f5e6b8]">{String(value).padStart(2, '0')}</span>
        <div className="absolute inset-x-0 top-1/2 h-px bg-[#c9a227]/30" />
      </motion.div>
      <span className="mt-2 font-serif text-xs md:text-sm uppercase tracking-widest text-[#8b6914]">{label}</span>
    </div>
  )
}

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState(calcTimeLeft())

  function calcTimeLeft() {
    const diff = WEDDING_DATE - new Date()
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 }
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    }
  }

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(calcTimeLeft()), 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="py-20 px-4 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 w-48 h-48 bg-[#c9a227]/8 rounded-full blur-3xl -translate-y-1/2" />
        <div className="absolute top-1/2 right-0 w-48 h-48 bg-[#8b1538]/8 rounded-full blur-3xl -translate-y-1/2" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto text-center relative z-10"
      >
        <p className="font-script text-2xl text-[#8b1538] mb-1">⏳ Counting Every Moment</p>
        <h2 className="font-display text-3xl md:text-4xl text-[#5c0a1e] mb-2">Until We Say &ldquo;I Do&rdquo;</h2>
        <p className="font-serif text-lg text-[#8b6914] mb-12 italic">Pheras 12 feb 5:00 PM</p>

        <div className="flex justify-center gap-3 md:gap-6">
          <TimeBlock value={timeLeft.days} label="Days" />
          <span className="font-display text-3xl text-[#c9a227] self-start mt-6">:</span>
          <TimeBlock value={timeLeft.hours} label="Hours" />
          <span className="font-display text-3xl text-[#c9a227] self-start mt-6">:</span>
          <TimeBlock value={timeLeft.minutes} label="Minutes" />
          <span className="font-display text-3xl text-[#c9a227] self-start mt-6">:</span>
          <TimeBlock value={timeLeft.seconds} label="Seconds" />
        </div>
      </motion.div>
    </section>
  )
}
