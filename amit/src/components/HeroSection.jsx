import photo from '../assets/portrait.webp'
import { Ganesh, Lotus, Mandala } from './Ornaments'
import FallingFlowers from './FallingFlowers'
import './hero.css'

export default function HeroSection() {
  return (
    <header id="top">
      <Mandala />
      <div className="spread hero">
        <figure className="portrait">
          <img src={photo} alt="Amit and Bhumika" fetchPriority="high"/>
        </figure>
        <div className="welcome">
          <Ganesh />
          <p className="label" lang="gu">॥ શ્રી ગણેશાય નમઃ ॥</p>
          <h1>Amit <em>&amp;</em> Bhumika</h1>
          <div className="ornament"><Lotus /></div>
          <p>Together with our families, we invite you to celebrate our wedding.</p>
          <p className="label">12 February 2027 · Surat</p>
          <nav aria-label="Invitation">
            <a href="#date">Save the date</a>
            <a href="#events">Events</a>
            <a href="#venue">Venue</a>
          </nav>
        </div>
      </div>
      <FallingFlowers />
    </header>
  )
}
