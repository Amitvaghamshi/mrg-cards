import { motion } from 'framer-motion'

const EVENTS = [
  {
    title: 'Raas Garba',
    subtitle: 'Dance the night away',
    date: '11 feb',
    time: '8:00 PM',
    icon: '💃',
    image: 'https://images.unsplash.com/photo-1606800053562-677e28a8e2a0?w=800&q=80',
    gradient: 'from-purple-900/80 to-pink-900/80',
  },
  {
    title: 'Mandap Muhurat',
    subtitle: 'Sacred beginning of our union',
    date: '12 feb',
    time: '7:00 AM',
    icon: '🙏',
    image: 'https://images.unsplash.com/photo-1519741347686-c1e0aadf4611?w=800&q=80',
    gradient: 'from-amber-900/80 to-orange-900/80',
  },
  {
    title: 'Haldi Rasam',
    subtitle: 'Blessings of turmeric & joy',
    date: '12 feb',
    time: '8:30 AM',
    icon: '🌼',
    image: 'https://images.unsplash.com/photo-1591604466107-ec98de904778?w=800&q=80',
    gradient: 'from-yellow-700/80 to-amber-800/80',
  },
  {
    title: 'Jan Aagman',
    subtitle: 'The wedding procession arrives',
    date: '12 feb',
    time: '4:30 PM',
    icon: '🎊',
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80',
    gradient: 'from-rose-900/80 to-fuchsia-900/80',
  },
  {
    title: 'Pheras',
    subtitle: 'Seven vows around the sacred fire',
    date: '12 feb',
    time: '7:00 PM',
    icon: '🔥',
    image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&q=80',
    gradient: 'from-red-900/80 to-rose-900/80',
    highlight: true,
  },
]

export default function EventSchedule() {
  return (
    <section className="py-16 px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto"
      >
        <div className="text-center mb-14">
          <p className="font-script text-2xl text-[#8b1538] mb-1">🎊 The Celebrations</p>
          <h2 className="font-display text-3xl md:text-4xl text-[#5c0a1e] mb-2">Event Schedule</h2>
          <p className="font-serif text-lg text-[#8b6914] italic">Five beautiful moments of love & tradition</p>
        </div>

        <div className="space-y-6">
          {EVENTS.map((event, i) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className={`relative rounded-2xl overflow-hidden shadow-xl ${event.highlight ? 'ring-2 ring-[#c9a227] ring-offset-2 ring-offset-[#faf6ef]' : ''}`}
            >
              <div className="relative h-48 md:h-56">
                <img
                  src={event.image}
                  alt={event.title}
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="lazy"
                />
                <div className={`absolute inset-0 bg-gradient-to-r ${event.gradient}`} />
                <div className="absolute inset-0 flex items-center px-6 md:px-10">
                  <div className="flex items-center gap-4 md:gap-6 w-full">
                    <span className="text-4xl md:text-5xl drop-shadow-lg">{event.icon}</span>
                    <div className="flex-1 text-white">
                      <h3 className="font-display text-2xl md:text-3xl font-bold">{event.title}</h3>
                      <p className="font-serif text-sm md:text-base text-white/80 italic">{event.subtitle}</p>
                    </div>
                    <div className="text-right text-white shrink-0">
                      <p className="font-display text-base md:text-lg font-semibold leading-tight">
                        {event.date} {event.time}
                      </p>
                    </div>
                  </div>
                </div>
                {event.highlight && (
                  <div className="absolute top-3 right-3 bg-[#c9a227] text-[#5c0a1e] text-xs font-display font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    Main Event
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
