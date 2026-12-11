import { useEffect, useState } from 'react'
import ScratchHeart from './ScratchHeart'

const ADDRESS = '3, Kiran Chowkdi, Pramukhchaya Society Part D, Yoginagar Society, Surat, Gujarat 395011'
const MAPS_LINK = 'https://maps.app.goo.gl/7bNNvDprwAeSFGM18?g_st=ic'
const EMBED_URL = `https://maps.google.com/maps?q=${encodeURIComponent(ADDRESS)}&z=16&output=embed`
const PHERAS_AT = new Date('2027-02-12T19:00:00+05:30')

const BLESSINGS = [
  { text: 'सात जन्मों का बंधन', sub: 'A bond for seven lifetimes' },
  { text: 'शुभ विवाह', sub: 'Blessed union' },
  { text: 'सदा सुहागन', sub: 'Everlasting togetherness' },
]

const PROGRAM = [
  {
    label: 'Thursday, 11 February 2027',
    items: [
      {
        when: '11 feb 8:00 PM',
        title: 'Raas Garba',
        image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=80',
        note: 'Dance the night away',
      },
    ],
  },
  {
    label: 'Friday, 12 February 2027',
    items: [
      {
        when: '12 feb 7:00 AM',
        title: 'Mandap Muhurat',
        image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1000&q=80',
        note: 'Sacred beginning of the day',
      },
      {
        when: '12 feb 8:30 AM',
        title: 'Haldi Rasam',
        image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1000&q=80',
        note: 'Turmeric, colour, and joy',
      },
      {
        when: '12 feb 4:30 PM',
        title: 'Jan Aagman',
        image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=80',
        note: 'The wedding procession arrives',
      },
      {
        when: '12 feb 7:00 PM',
        title: 'Pheras',
        main: true,
        image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1000&q=80',
        note: 'Seven vows around the fire',
      },
    ],
  },
]

function timeLeft() {
  const diff = Math.max(0, PHERAS_AT - new Date())
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

function HeartRule() {
  return (
    <div className="heart-rule" aria-hidden="true">
      <span />
      <i>♥</i>
      <span />
    </div>
  )
}

function Wave() {
  return (
    <svg className="wave" viewBox="0 0 360 36" aria-hidden="true">
      <path d="M0 18 C40 18 50 8 80 8 C110 8 120 28 160 28 C200 28 210 8 250 8 C290 8 300 22 360 18" fill="none" stroke="#b08984" strokeWidth="1.2" />
      <circle cx="70" cy="10" r="2.2" fill="#b08984" />
      <circle cx="180" cy="26" r="2.2" fill="#b08984" />
      <circle cx="290" cy="12" r="2.2" fill="#b08984" />
    </svg>
  )
}

function SectionHeading({ icon, children }) {
  return (
    <header className="section-head">
      {icon && <div className="section-icon">{icon}</div>}
      <h2>{children}</h2>
      <HeartRule />
    </header>
  )
}

function Timeline({ groups }) {
  return (
    <div className="timeline">
      {groups.map((group) => (
        <div key={group.label} className="time-day">
          <p className="time-date"><span />{group.label}<span /></p>
          <ol>
            {group.items.map((item) => (
              <li key={item.title} className={item.main ? 'ceremony main' : 'ceremony'}>
                <figure className="ceremony-photo">
                  <img src={item.image} alt="" />
                </figure>
                <div className="ceremony-copy">
                  <time>{item.when}</time>
                  <h3>{item.title}</h3>
                  <p>{item.note}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  )
}

function SideFlorals() {
  return (
    <div className="florals" aria-hidden="true">
      <svg className="vine left" viewBox="0 0 80 800" preserveAspectRatio="xMidYMin slice">
        <path d="M50 0 C30 80 60 140 28 220 C10 280 40 340 24 420 C8 500 46 560 22 660 C10 720 30 760 18 800" fill="none" stroke="#6d8a62" strokeWidth="1.4" />
        <g fill="#7a3034">
          <ellipse cx="22" cy="150" rx="8" ry="5" transform="rotate(-30 22 150)" />
          <ellipse cx="18" cy="360" rx="7" ry="4" transform="rotate(20 18 360)" />
          <ellipse cx="16" cy="560" rx="8" ry="5" transform="rotate(-20 16 560)" />
        </g>
        <g fill="#86a06a">
          <ellipse cx="40" cy="90" rx="10" ry="4" transform="rotate(-50 40 90)" />
          <ellipse cx="36" cy="250" rx="11" ry="4" transform="rotate(40 36 250)" />
          <ellipse cx="34" cy="470" rx="10" ry="4" transform="rotate(-35 34 470)" />
          <ellipse cx="30" cy="690" rx="11" ry="4" transform="rotate(30 30 690)" />
        </g>
      </svg>
      <svg className="vine right" viewBox="0 0 80 800" preserveAspectRatio="xMidYMin slice">
        <path d="M30 0 C50 80 20 140 52 220 C70 280 40 340 56 420 C72 500 34 560 58 660 C70 720 50 760 62 800" fill="none" stroke="#6d8a62" strokeWidth="1.4" />
        <g fill="#7a3034">
          <ellipse cx="58" cy="170" rx="8" ry="5" transform="rotate(25 58 170)" />
          <ellipse cx="62" cy="390" rx="7" ry="4" transform="rotate(-20 62 390)" />
          <ellipse cx="64" cy="600" rx="8" ry="5" transform="rotate(18 64 600)" />
        </g>
        <g fill="#86a06a">
          <ellipse cx="40" cy="100" rx="10" ry="4" transform="rotate(50 40 100)" />
          <ellipse cx="44" cy="280" rx="11" ry="4" transform="rotate(-40 44 280)" />
          <ellipse cx="46" cy="500" rx="10" ry="4" transform="rotate(35 46 500)" />
          <ellipse cx="50" cy="720" rx="11" ry="4" transform="rotate(-30 50 720)" />
        </g>
      </svg>
    </div>
  )
}

function saveDate() {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Nirmal and Hemanshi//Wedding//EN',
    'BEGIN:VEVENT',
    'DTSTART:20270212T110000Z',
    'DTEND:20270212T163000Z',
    'SUMMARY:Nirmal & Hemanshi — Wedding',
    `LOCATION:${ADDRESS}`,
    'DESCRIPTION:Jan Aagman at 4:30 PM. Pheras at 7:00 PM. Raas Garba is on 11 Feb at 8:00 PM. Mandap Muhurat 7:00 AM. Haldi Rasam 8:30 AM.',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')
  const file = new Blob([ics], { type: 'text/calendar' })
  const url = URL.createObjectURL(file)
  const link = document.createElement('a')
  link.href = url
  link.download = 'nirmal-hemanshi-wedding.ics'
  link.click()
  URL.revokeObjectURL(url)
}

export default function Invitation() {
  const [left, setLeft] = useState(timeLeft)

  useEffect(() => {
    window.scrollTo(0, 0)
    const id = setInterval(() => setLeft(timeLeft()), 1000)
    return () => clearInterval(id)
  }, [])

  const counts = [
    ['Days', left.days],
    ['Hours', left.hours],
    ['Minutes', left.minutes],
    ['Seconds', left.seconds],
  ]

  return (
    <div className="invite">
      <SideFlorals />

      <section className="hero">
        <div className="hero-scene" aria-hidden="true">
          <div className="hero-photo">
            <img src="/couple.jpg" alt="Nirmal and Hemanshi" />
          </div>
          <div className="hero-shade" />
          <div className="hero-sweep" />
          {Array.from({ length: 18 }, (_, i) => (
            <span
              key={i}
              className={`petal ${i % 2 ? 'sway-b' : ''}`}
              style={{
                left: `${6 + ((i * 17) % 88)}%`,
                animationDelay: `${-i * 0.65}s`,
                animationDuration: `${11 + (i % 6)}s`,
                width: `${8 + (i % 4) * 2}px`,
              }}
            />
          ))}
        </div>

        <div className="hero-copy">
          <div className="hero-text">
            <p className="hero-heart" aria-hidden="true">♥</p>
            <p className="hero-kicker">We&apos;re getting married</p>
            <HeartRule />
            <h1>
              <span>Nirmal</span>
              <span className="amp">&</span>
              <span>Hemanshi</span>
            </h1>
            <p className="hero-date">12 feb 2027 · Surat</p>
          </div>
          <a className="scroll-cue" href="#welcome">Scroll</a>
        </div>
      </section>

      <main>
        <section id="welcome" className="block narrow">
          <p className="welcome">
            We are honored to welcome you to the wedding ceremony of Nirmal & Hemanshi.
            As they begin their journey together in faith and love, we thank you for being
            part of this blessed occasion.
          </p>
        </section>

        <section className="block">
          <SectionHeading>Scratch to Reveal</SectionHeading>
          <ScratchHeart />
          <button type="button" className="pill" onClick={saveDate}>
            Save the date
          </button>
        </section>

        <Wave />

        <section className="block">
          <SectionHeading>Counting Down to Forever</SectionHeading>
          <p className="until">Pheras · 12 feb 7:00 PM</p>
          <div className="countdown">
            {counts.map(([label, value]) => (
              <div key={label}>
                <strong>{String(value).padStart(2, '0')}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </section>

        <Wave />

        <section className="block">
          <SectionHeading icon="◷">Program Timeline</SectionHeading>
          <Timeline groups={PROGRAM} />
        </section>

        <Wave />

        <section className="block">
          <SectionHeading icon="⌖">Venue</SectionHeading>
          <p className="place-name">Yoginagar Society, Surat</p>
          <p className="place-address">{ADDRESS}</p>
          <div className="map-card">
            <iframe title="Wedding venue in Surat" src={EMBED_URL} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            <a href={MAPS_LINK} target="_blank" rel="noopener noreferrer">Open in Maps</a>
          </div>
        </section>

        <Wave />

        <section className="block">
          <div className="blessings">
            <p className="blessings-mark" aria-hidden="true">♥</p>
            <h2>With Blessings &amp; Love</h2>
            <ul>
              {BLESSINGS.map((item) => (
                <li key={item.text} className="blessing">
                  <p lang="hi">{item.text}</p>
                  <span>{item.sub}</span>
                </li>
              ))}
            </ul>
            <p className="blessings-close">Your presence is the greatest gift we could ask for</p>
          </div>
        </section>

        <footer className="end">
          <HeartRule />
          <p className="end-names">Nirmal & Hemanshi</p>
          <p className="end-meta">12 February 2027 · Surat</p>
        </footer>
      </main>
    </div>
  )
}
