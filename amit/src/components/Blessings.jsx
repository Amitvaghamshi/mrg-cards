import { motion } from 'framer-motion'

const BLESSINGS = [
  { text: 'सात जन्मों का बंधन', sub: 'A bond for seven lifetimes' },
  { text: 'शुभ विवाह', sub: 'Blessed union' },
  { text: 'सदा सुहागन', sub: 'Everlasting togetherness' },
]

export default function Blessings() {
  return (
    <section className="py-16 px-4 relative">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto text-center"
      >
        <div
          className="relative rounded-3xl p-10 md:p-14 overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #5c0a1e 0%, #8b1538 50%, #5c0a1e 100%)',
            boxShadow: '0 20px 60px rgba(92,10,30,0.25)',
          }}
        >
          {/* Pattern overlay */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23c9a227'%3E%3Cpath d='M20 0l4 12h12l-10 8 4 12-10-8-10 8 4-12-10-8h12z'/%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />

          <div className="relative z-10">
            <p className="font-script text-3xl md:text-4xl text-[#f5e6b8] mb-2">🪷</p>
            <h2 className="font-display text-2xl md:text-3xl text-[#f5e6b8] mb-8 tracking-wide">
              With Blessings & Love
            </h2>

            <div className="grid gap-6 md:grid-cols-3">
              {BLESSINGS.map((b, i) => (
                <motion.div
                  key={b.text}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="py-4 px-3 rounded-xl bg-white/5 border border-[#c9a227]/20"
                >
                  <p className="font-display text-xl text-[#e8d5a3] mb-1">{b.text}</p>
                  <p className="font-serif text-sm text-[#f5e6b8]/70 italic">{b.sub}</p>
                </motion.div>
              ))}
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="font-serif text-[#f5e6b8]/80 mt-8 text-lg italic"
            >
              Your presence is the greatest gift we could ask for
            </motion.p>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
