import { useEffect, useState } from 'react'

const TARGET = new Date('2027-04-09T16:00:00+05:30').getTime()

function left() {
  const d = Math.max(0, TARGET - Date.now())
  return {
    days: Math.floor(d / 86400000),
    hrs: Math.floor(d / 3600000) % 24,
    min: Math.floor(d / 60000) % 60,
    sec: Math.floor(d / 1000) % 60,
  }
}

export default function Countdown() {
  const [t, setT] = useState(left)
  useEffect(() => {
    const id = setInterval(() => setT(left()), 1000)
    return () => clearInterval(id)
  }, [])
  const cells = [
    [t.days, 'Days'],
    [t.hrs, 'Hrs'],
    [t.min, 'Min'],
    [t.sec, 'Sec'],
  ]
  return (
    <div className="cd__grid">
      {cells.map(([v, l]) => (
        <div className="cd__cell" key={l}>
          <span className="cd__num">{String(v).padStart(2, '0')}</span>
          <span className="cd__lbl">{l}</span>
        </div>
      ))}
    </div>
  )
}
