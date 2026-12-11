import { motion } from 'framer-motion'
import CouplePhoto from './CouplePhoto'

export default function OurStory() {
  return (
    <section className="py-20 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#8b1538]/[0.03] to-transparent" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto relative z-10"
      >
        <div className="text-center mb-12">
          <p className="font-script text-3xl text-[#8b1538] mb-2">Our Story</p>
          <h2 className="font-display text-3xl md:text-4xl text-[#5c0a1e]">A Love Written in the Stars</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -inset-3 rounded-2xl bg-gradient-to-br from-[#c9a227]/30 to-[#8b1538]/20 blur-sm" />
            <CouplePhoto variant="story" alt="Amit and Bhumika together" />
            <div className="absolute -bottom-4 -right-4 bg-[#faf6ef] px-5 py-3 rounded-xl shadow-lg border border-[#c9a227]/20">
              <p className="font-script text-2xl text-[#8b1538]">Forever & Always</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="space-y-6"
          >
            <blockquote className="relative pl-6 border-l-2 border-[#c9a227]">
              <p className="font-serif text-xl md:text-2xl text-[#5c0a1e] italic leading-relaxed">
                &ldquo;In your light, I learn how to love. In your beauty, how to make poems.
                You dance inside my chest where no one sees you.&rdquo;
              </p>
              <cite className="font-display text-sm text-[#8b6914] mt-3 block not-italic tracking-wider">
                — Rumi
              </cite>
            </blockquote>

            <p className="font-serif text-lg text-[#5c0a1e]/80 leading-relaxed">
              From the first smile to countless memories, our journey has been nothing short of magical.
              Now we invite you to witness the most beautiful chapter — as we take seven vows
              and begin our forever together.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              {['Love', 'Laughter', 'Forever'].map((word, i) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className="px-5 py-2 rounded-full text-sm font-display uppercase tracking-widest text-[#5c0a1e] border border-[#c9a227]/40 bg-[#c9a227]/5"
                >
                  {word}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
