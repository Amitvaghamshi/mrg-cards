import { Lotus } from './Ornaments'

const blessings = [
  ['सात जन्मों का बंधन', 'A bond for seven lifetimes'],
  ['शुभ विवाह', 'Blessed union'],
  ['सदा सुहागन', 'Everlasting togetherness'],
]

export default function Blessings() {
  return (
    <>
      <Lotus/>
      <h2>With blessings &amp; love</h2>
      <div>
        {blessings.map(([text, meaning]) => (
          <p key={text}><span lang="hi">{text}</span>{meaning}</p>
        ))}
      </div>
      <p>Your presence is the greatest gift we could ask for.</p>
    </>
  )
}
