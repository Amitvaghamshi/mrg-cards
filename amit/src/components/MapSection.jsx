
const ADDRESS = '3, Kiran Chowkdi, Pramukhchaya Society Part D, Yoginagar Society, Surat, Gujarat 395011'
const MAPS_LINK = 'https://maps.app.goo.gl/7bNNvDprwAeSFGM18?g_st=ic'
const EMBED_URL = `https://maps.google.com/maps?q=${encodeURIComponent(ADDRESS)}&t=&z=16&ie=UTF8&iwloc=&output=embed`

export default function MapSection() {
  return (
    <>
      <div>
        <p className="label">The venue</p>
        <h2>Join us in Surat</h2>
        <address>{ADDRESS}</address>
        <a className="action" href={MAPS_LINK} target="_blank" rel="noopener noreferrer">
          Open in Google Maps ↗
        </a>
      </div>
      <iframe title="Wedding venue location" src={EMBED_URL} allowFullScreen loading="lazy"
        referrerPolicy="no-referrer-when-downgrade" />
    </>
  )
}
