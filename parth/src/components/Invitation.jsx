import { useEffect, useState } from 'react'
import Scratch from './Scratch'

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
      { when: '11 feb 7:00 AM', title: 'Mandap Muhurat', note: 'Sacred beginning of the day' },
      { when: '11 feb 8:30 AM', title: 'Haldi Rasam', note: 'Turmeric, colour, and joy' },
      { when: '11 feb 9:00 PM', title: 'Raas Garba', note: 'Dance the night away' },
    ],
  },
  {
    label: 'Friday, 12 February 2027',
    items: [
      { when: '12 feb 4:30 PM', title: 'Jan Aagman', note: 'The wedding procession arrives' },
      { when: '12 feb 7:00 PM', title: 'Pheras', note: 'Seven vows around the fire', main: true },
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

function saveDate() {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Parth and Dayu//Wedding//EN',
    'BEGIN:VEVENT',
    'DTSTART:20270211T013000Z',
    'DTEND:20270212T163000Z',
    'SUMMARY:Parth & Dayu — Wedding',
    'DESCRIPTION:11 Feb: Mandap Muhurat 7:00 AM, Haldi Rasam 8:30 AM, Raas Garba 9:00 PM. 12 Feb: Jan Aagman 4:30 PM, Pheras 7:00 PM.',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')
  const file = new Blob([ics], { type: 'text/calendar' })
  const url = URL.createObjectURL(file)
  const link = document.createElement('a')
  link.href = url
  link.download = 'parth-dayu-wedding.ics'
  link.click()
  URL.revokeObjectURL(url)
}

function Heading({ children }) {
  return (
    <header className="section-head">
      <h2>{children}</h2>
      <div className="flora-rule" aria-hidden="true">
        <span />
        <i>✿</i>
        <span />
      </div>
    </header>
  )
}

export default function Invitation() {
  const [left, setLeft] = useState(timeLeft)

  useEffect(() => {
    window.scrollTo(0, 0)
    const id = setInterval(() => setLeft(timeLeft()), 1000)
    const nodes = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add('is-in')
      })
    }, { threshold: 0.16 })
    nodes.forEach((node) => observer.observe(node))
    return () => {
      clearInterval(id)
      observer.disconnect()
    }
  }, [])

  const counts = [
    ['Days', left.days],
    ['Hours', left.hours],
    ['Minutes', left.minutes],
    ['Seconds', left.seconds],
  ]

  return (
    <div className="invite">
      <section className="hero">
        <div className="petals" aria-hidden="true">
          {Array.from({ length: 12 }, (_, i) => (
            <span
              key={i}
              className={i % 2 ? 'sway-b' : ''}
              style={{
                left: `${6 + ((i * 13) % 88)}%`,
                animationDelay: `${-i * 0.7}s`,
                animationDuration: `${11 + (i % 5)}s`,
              }}
            />
          ))}
        </div>
        <div className="hero-stage">
          <p className="hero-kicker">We&apos;re getting married</p>
          <figure className="hero-frame">
            <img src="/outdoor.jpg" alt="Parth and Dayu" />
            <span className="hero-sweep" />
          </figure>
          <h1>
            <span>Parth</span>
            <em>&</em>
            <span>Dayu</span>
          </h1>
          <p className="hero-date">12 February 2027</p>
          <a className="scroll-cue" href="#welcome">Scroll</a>
        </div>
      </section>

      <main>
        <section id="welcome" className="block reveal">
          <p className="welcome">
            We are honored to welcome you to the wedding ceremony of Parth & Dayu.
            As they begin their journey together in faith and love, we thank you for being
            part of this blessed occasion.
          </p>
          <figure className="portrait">
            <img src="/indoor.jpg" alt="Parth and Dayu together" />
          </figure>
        </section>

        <section className="block reveal">
          <Heading>Scratch to Reveal</Heading>
          <Scratch />
          <button type="button" className="pill" onClick={saveDate}>Save the date</button>
        </section>

        <section className="block reveal">
          <Heading>Counting Down to Forever</Heading>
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

        <section className="block reveal">
          <Heading>Program Timeline</Heading>
          <div className="program">
            {PROGRAM.map((group) => (
              <div key={group.label} className="day">
                <p className="day-label"><span />{group.label}<span /></p>
                <ol>
                  {group.items.map((item) => (
                    <li key={item.title} className={item.main ? 'event main' : 'event'}>
                      <time>{item.when}</time>
                      <div>
                        <h3>{item.title}</h3>
                        <p>{item.note}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </section>

        <section className="block reveal">
          <div className="blessings">
            <p className="blessings-mark" aria-hidden="true">✿</p>
            <h2>With Blessings &amp; Love</h2>
            <ul>
              {BLESSINGS.map((item) => (
                <li key={item.text}>
                  <p lang="hi">{item.text}</p>
                  <span>{item.sub}</span>
                </li>
              ))}
            </ul>
            <p className="blessings-close">Your presence is the greatest gift we could ask for</p>
          </div>
        </section>

        <footer className="end">
          <p className="end-names">Parth & Dayu</p>
          <p className="end-meta">12 February 2027</p>
        </footer>
      </main>
    </div>
  )
}
