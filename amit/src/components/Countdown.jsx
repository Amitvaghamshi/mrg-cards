import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const wedding = Date.parse('2027-02-12T19:00:00+05:30')
const remaining = () => Math.max(0, Math.ceil((wedding - Date.now()) / 1000))

export default function Countdown() {
  const [seconds, setSeconds] = useState(remaining)
  useEffect(() => {
    const timer = setInterval(() => setSeconds(remaining()), 1000)
    return () => clearInterval(timer)
  }, [])

  const units = {
    Days: Math.floor(seconds / 86400),
    Hours: Math.floor(seconds / 3600) % 24,
    Minutes: Math.floor(seconds / 60) % 60,
    Seconds: seconds % 60,
  }
  return (
    <div>
      <p className="label">Save the date</p>
      <h2>{seconds ? 'Until our pheras' : 'Our wedding day'}</h2>
      <p>12 February 2027 · 7:00 PM IST</p>
      {seconds > 0 && <div className="clock">
        {Object.entries(units).map(([label, value]) => (
          <div key={label}>
            <motion.span key={value} initial={{ opacity: .4, y: 5 }} animate={{ opacity: 1, y: 0 }}>
              {String(value).padStart(2,'0')}
            </motion.span>
            <p className="label">{label}</p>
          </div>
        ))}
      </div>}
    </div>
  )
}
