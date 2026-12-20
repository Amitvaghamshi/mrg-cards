import { motion } from 'framer-motion'
import { Lotus } from './Ornaments'

const events = [
  ['Raas Garba', '11 Feb', '8:00 PM', 'Dance the night away',
    'M5 9l5-4 33 35-5 4ZM29 16L39 5l4 4-10 11M16 26L5 39l5 4 11-12M10 14l5-4m-1 9 5-5m10 21 5-5m-2 9 5-5M24 3v5m-4-4 1 3m7-3-1 3'],
  ['Mandap Muhurat', '12 Feb', '7:00 AM', 'The sacred beginning',
    'M3 18Q19 13 24 5Q29 13 45 18ZM7 18v23h5V18M36 18v23h5V18M4 41h40M24 5V2M12 19Q24 36 36 19M24 28v6m-2 2h4'],
  ['Haldi Rasam', '12 Feb', '8:30 AM', 'Blessings of turmeric and joy',
    'M5 24Q24 28 43 24Q40 38 24 39Q8 38 5 24ZM10 24Q15 22 24 13Q33 22 38 24M17 39v3h14v-3M24 13V4M21 15Q9 15 9 6Q18 5 21 15ZM27 15Q39 15 39 6Q30 5 27 15ZM8 29Q24 33 40 29'],
  ['Jan Aagman', '12 Feb', '4:30 PM', 'The wedding procession arrives',
    'M7 22Q7 14 22 14Q39 14 42 29L7 35ZM7 30Q24 23 40 25M12 19Q16 20 22 25M26 15Q35 15 38 25M8 34Q4 37 14 40L42 34V29M21 27Q9 2 3 5Q3 20 21 27ZM22 26a3 3 0 1 0 .1 0'],
  ['Pheras', '12 Feb', '7:00 PM', 'Seven vows around the sacred fire',
    'M5 32H43L36 40H12ZM7 43h34M24 32Q7 31 13 14Q15 19 18 19Q16 12 25 3Q24 11 32 19L35 14Q42 31 24 32ZM24 32Q16 30 25 19Q32 29 24 32Z'],
]

export default function EventSchedule() {
  return (
    <>
      <div className="ornament"><Lotus /></div>
      <h2>The celebrations</h2>
      <p className="label">11 &amp; 12 February 2027</p>
      <ol>
        {events.map(([name, date, time, caption, path]) => (
          <motion.li key={name} initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .65 }}>
            <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6"
              strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d={path}/></svg>
            <div><h3>{name}</h3><p>{caption}</p></div>
            <div><p className="label">{date}</p>{time}</div>
          </motion.li>
        ))}
      </ol>
    </>
  )
}
