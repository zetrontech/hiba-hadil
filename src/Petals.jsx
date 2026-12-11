import { useMemo } from 'react'

// Falling burgundy petals over the inner pages.
export default function Petals({ count = 22 }) {
  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: Math.random() * 100,
        size: 7 + Math.random() * 10,
        dur: 9 + Math.random() * 10,
        delay: -Math.random() * 18,
        drift: (Math.random() - 0.5) * 120,
        spin: 180 + Math.random() * 360,
        tone: i % 3,
      })),
    [count]
  )
  return (
    <div className="petals" aria-hidden="true">
      {petals.map((p, i) => (
        <span
          key={i}
          className={'petal petal--' + p.tone}
          style={{
            left: p.left + '%',
            width: p.size,
            height: p.size * 1.6,
            animationDuration: p.dur + 's',
            animationDelay: p.delay + 's',
            '--drift': p.drift + 'px',
            '--spin': p.spin + 'deg',
          }}
        />
      ))}
    </div>
  )
}
