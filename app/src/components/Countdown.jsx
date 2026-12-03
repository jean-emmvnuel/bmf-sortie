import { useEffect, useState } from 'react'
import { KICKOFF, END } from '../data/programme'

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]

function Reel({ digit }) {
  return (
    <span className="reel" aria-hidden="true">
      <span className="reel-strip" style={{ '--d': digit }}>
        {DIGITS.map((n) => (
          <span key={n}>{n}</span>
        ))}
      </span>
    </span>
  )
}

function Unit({ value, label, pad = 2, color }) {
  const digits = String(value).padStart(pad, '0').split('').map(Number)
  return (
    <div className="cd-tile" style={{ '--c': color }}>
      <div className="cd-window">
        {digits.map((d, i) => (
          <Reel key={digits.length - i} digit={d} />
        ))}
      </div>
      <span className="cd-label">{label}</span>
    </div>
  )
}

function split(ms) {
  const s = Math.max(0, Math.floor(ms / 1000))
  return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 }
}

export default function Countdown() {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])

  const start = new Date(KICKOFF).getTime()
  const end = new Date(END).getTime()

  if (now >= end) {
    return <p className="cd-status">C’était le weekend de l’année. Merci la famille.</p>
  }
  if (now >= start) {
    return <p className="cd-status">C’est parti ! Regarde le programme du jour.</p>
  }

  const t = split(start - now)
  const spoken = `Début dans ${t.d} jours, ${t.h} heures et ${t.m} minutes`
  return (
    <div className="countdown">
      <p className="sr-only">{spoken}</p>
      <div className="cd-row" aria-hidden="true">
        <Unit value={t.d} label="jours" pad={t.d > 99 ? 3 : 2} color="var(--orange)" />
        <Unit value={t.h} label="heures" color="var(--pink)" />
        <Unit value={t.m} label="min" color="var(--blue)" />
        <Unit value={t.s} label="sec" color="var(--lime)" />
      </div>
    </div>
  )
}
