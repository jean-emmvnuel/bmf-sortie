import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import Chip from './Chip'
import { checklist } from '../data/programme'

const KEY = 'bmf-weekend-checklist'
const COLORS = ['red', 'blue', 'yellow', 'purple', 'green', 'ivory', 'red']

function load() {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || '[]')
    return Array.isArray(v) ? v : []
  } catch {
    return []
  }
}

export default function Checklist() {
  const [done, setDone] = useState(load)
  const stackRef = useRef(null)
  const lastAdded = useRef(null)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(done))
    } catch {
      /* stockage indisponible : la liste reste en mémoire */
    }
  }, [done])

  useEffect(() => {
    if (lastAdded.current == null || !stackRef.current) return
    const el = stackRef.current.querySelector(`[data-chip="${lastAdded.current}"]`)
    lastAdded.current = null
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.from(el, { y: -140, rotation: gsap.utils.random(-90, 90), autoAlpha: 0, duration: 0.7, ease: 'back.out(1.6)' })
  }, [done])

  const toggle = (i) => {
    setDone((prev) => {
      if (prev.includes(i)) return prev.filter((x) => x !== i)
      lastAdded.current = i
      return [...prev, i]
    })
  }

  const count = done.length
  const total = checklist.length
  const all = count === total

  return (
    <section className="bag" id="a-prevoir" data-felt="#0b5d3b" aria-labelledby="bag-title">
      <div className="bag-head">
        <h2 className="section-title" id="bag-title">
          À prévoir
        </h2>
        <p className="bag-hint">Touche ce qui est déjà dans ton sac. Chaque objet coché, c’est un jeton de plus sur ta mise.</p>
      </div>

      <div className="bag-layout">
        <ul className="bag-list">
          {checklist.map((item, i) => {
            const on = done.includes(i)
            return (
              <li key={item}>
                <button type="button" className={`bag-item ${on ? 'is-on' : ''}`} aria-pressed={on} onClick={() => toggle(i)}>
                  <span className="bag-box" aria-hidden="true">
                    <svg viewBox="0 0 20 20">
                      <path d="M4.5 10.5 8.5 14.5 15.5 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <span className="bag-label">{item}</span>
                </button>
              </li>
            )
          })}
        </ul>

        <div className="bag-pot" aria-live="polite">
          <div className="bag-stack" ref={stackRef} aria-hidden="true">
            {done.map((i, k) => (
              <div className="bag-stack-chip" data-chip={i} key={i} style={{ '--k': k }}>
                <Chip color={COLORS[i % COLORS.length]} suit={['heart', 'club', 'diamond', 'spade'][i % 4]} />
              </div>
            ))}
          </div>
          <p className="bag-count">
            <strong>
              {count}/{total}
            </strong>
            <span>{all ? 'Tapis ! Tu es prêt·e.' : count === 0 ? 'Aucune mise pour l’instant.' : 'Continue, la mise monte.'}</span>
          </p>
        </div>
      </div>
    </section>
  )
}
