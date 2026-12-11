import { useEffect, useRef, useState } from 'react'
import Page from './Page.jsx'
import Petals from './Petals.jsx'

export default function App() {
  const [opened, setOpened] = useState(false)
  const [leaving, setLeaving] = useState(false)
  const [playing, setPlaying] = useState(false)
  const audio = useRef(null)

  useEffect(() => {
    document.body.style.overflow = opened ? '' : 'hidden'
  }, [opened])

  const open = () => {
    const a = audio.current
    if (a) {
      a.volume = 0.7
      a.play().then(() => setPlaying(true)).catch(() => {})
    }
    setLeaving(true)
    setTimeout(() => {
      setOpened(true)
      window.scrollTo(0, 0)
    }, 900)
  }

  const toggle = () => {
    const a = audio.current
    if (!a) return
    if (a.paused) a.play().then(() => setPlaying(true)).catch(() => {})
    else {
      a.pause()
      setPlaying(false)
    }
  }

  return (
    <>
      <audio ref={audio} src="/music.mp3" loop preload="auto" />

      {!opened && (
        <section className={'cover' + (leaving ? ' cover--leave' : '')}>
          <div className="cover__inner">
            <img className="cover__mono" src="/calligraphy.png" alt="Hadil & Hiba calligraphy" />
            <p className="cover__names">HADIL . HIBA</p>
            <p className="cover__date">9 &amp; 11 . 4 . 2027</p>
            <span className="cover__rule" />
            <p className="cover__dua" dir="rtl" lang="ar">
              عسى هذا القبول مُكللاً بالبهجات
              <br />
              وعسى دعواتكم من الغيث ترويها
            </p>
            <button className="cover__btn" onClick={open}>
              Tap to Open
            </button>
          </div>
        </section>
      )}

      {opened && (
        <>
          <div className="bg" aria-hidden="true" />
          <Petals />
          <Page />
          <button className={'music' + (playing ? ' music--on' : '')} onClick={toggle} aria-label={playing ? 'Pause music' : 'Play music'}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 18V5l12-2v13" />
              <circle cx="6" cy="18" r="3" />
              <circle cx="18" cy="16" r="3" />
              {!playing && <path d="M3 3l18 18" />}
            </svg>
          </button>
        </>
      )}
    </>
  )
}
