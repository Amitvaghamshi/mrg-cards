import photo from '../assets/my/couple-second.jpg'
import { Lotus } from './Ornaments'

export default function OurStory() {
  return (
    <>
      <div>
        <p className="label">Our story</p>
        <h2>A love written<br/>in the stars</h2>
        <Lotus />
        <blockquote>
          “In your light, I learn how to love. In your beauty, how to make poems.
          You dance inside my chest where no one sees you.”
          <cite>— Rumi</cite>
        </blockquote>
        <p>From our first smile to this moment, we’ve made so many memories together.
          Now we invite you to share in the next one as we take our seven vows.</p>
      </div>
      <figure className="portrait">
        <img src={photo} alt="Amit and Bhumika together" loading="lazy"/>
      </figure>
    </>
  )
}
