import { useRef, useState } from 'react'
import Envelope from './components/Envelope'
import Invitation from './components/Invitation'
import Music from './components/Music'

export default function App() {
  const musicRef = useRef(null)
  const [opening, setOpening] = useState(false)
  const [open, setOpen] = useState(false)

  const openInvite = () => {
    if (opening || open) return
    musicRef.current?.play()
    setOpening(true)
    window.setTimeout(() => setOpen(true), 1100)
  }

  return (
    <>
      {open ? <Invitation /> : <Envelope opening={opening} onOpen={openInvite} />}
      <Music ref={musicRef} />
    </>
  )
}
