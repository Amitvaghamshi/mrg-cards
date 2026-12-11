import { motion } from 'framer-motion'

const ADDRESS = '3, Kiran Chowkdi, Pramukhchaya Society Part D, Yoginagar Society, Surat, Gujarat 395011'
const MAPS_LINK = 'https://maps.app.goo.gl/7bNNvDprwAeSFGM18?g_st=ic'
const EMBED_URL = `https://maps.google.com/maps?q=${encodeURIComponent(ADDRESS)}&t=&z=16&ie=UTF8&iwloc=&output=embed`

export default function MapSection() {
  return (
    <section className="py-16 px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto"
      >
        <div className="text-center mb-12">
          <p className="font-script text-2xl text-[#8b1538] mb-1">📍 Venue</p>
          <h2 className="font-display text-3xl md:text-4xl text-[#5c0a1e] mb-2">Find Us in Surat</h2>
          <p className="font-serif text-lg text-[#8b6914] italic">We can&apos;t wait to celebrate with you</p>
        </div>

        <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-[#c9a227]/50">
          <iframe
            title="Wedding Venue Location"
            src={EMBED_URL}
            className="w-full h-72 md:h-96 border-0"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <div className="mt-8 text-center">
          <p className="font-serif text-lg text-[#5c0a1e] mb-4 leading-relaxed max-w-xl mx-auto">
            📍 {ADDRESS}
          </p>
          <a
            href={MAPS_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full font-display text-sm uppercase tracking-widest text-[#faf6ef] transition-all hover:scale-105 hover:shadow-lg"
            style={{
              background: 'linear-gradient(135deg, #8b1538 0%, #5c0a1e 100%)',
              boxShadow: '0 4px 20px rgba(92,10,30,0.3)',
            }}
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
            </svg>
            Open in Google Maps
          </a>
        </div>
      </motion.div>
    </section>
  )
}
