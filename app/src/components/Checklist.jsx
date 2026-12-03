import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { checklist } from '../data/programme'

const KEY = 'bmf-weekend-checklist'
const COLORS = ['var(--orange)', 'var(--pink)', 'var(--blue)', 'var(--lime)', 'var(--yellow)']

function load() {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || '[]')
    return Array.isArray(v) ? v.filter((i) => i < checklist.length) : []
  } catch {
    return []
  }
}

// Petite pluie de confettis quand tout est coché
function burst(origin) {
  if (!origin || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const r = origin.getBoundingClientRect()
  for (let i = 0; i < 28; i++) {
    const el = document.createElement('span')
    el.className = 'confetti'
    el.style.background = COLORS[i % COLORS.length]
    el.style.left = `${r.left + r.width / 2}px`
    el.style.top = `${r.top + r.height / 2}px`
    document.body.appendChild(el)
    const angle = gsap.utils.random(-Math.PI, 0)
    const dist = gsap.utils.random(80, 220)
    gsap
      .timeline({ onComplete: () => el.remove() })
      .to(el, {
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist,
        rotate: gsap.utils.random(-360, 360),
        duration: 0.7,
        ease: 'expo.out',
      })
      .to(el, { y: '+=180', autoAlpha: 0, duration: 0.9, ease: 'power1.in' })
  }
}

export default function Checklist() {
  const [done, setDone] = useState(load)
  const countRef = useRef(null)
  const prev = useRef(done.length)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(done))
    } catch {
      /* stockage indisponible : la liste reste en mémoire */
    }
    if (done.length === checklist.length && prev.current < checklist.length) burst(countRef.current)
    if (done.length !== prev.current && countRef.current && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.fromTo(countRef.current, { scale: 1.25 }, { scale: 1, duration: 0.5, ease: 'back.out(2)' })
    }
    prev.current = done.length
  }, [done])

  const toggle = (i) => setDone((p) => (p.includes(i) ? p.filter((x) => x !== i) : [...p, i]))

  const count = done.length
  const total = checklist.length
  const all = count === total

  return (
    <section className="bag" id="a-prevoir" aria-labelledby="bag-title">
      <div className="bag-head">
        <h2 className="section-title" id="bag-title">
          À <em>prévoir</em>
        </h2>
        <p className="bag-hint">Coche ce qui est déjà dans ton sac. Ta liste reste enregistrée sur ton téléphone.</p>
      </div>

      <div className="bag-progress" aria-live="polite">
        <p className="bag-count">
          <strong ref={countRef}>
            {count}/{total}
          </strong>
          <span>{all ? 'Sac bouclé, tu es prêt·e !' : count === 0 ? 'Rien de coché pour l’instant.' : 'Ça avance, continue.'}</span>
        </p>
        <div className="bag-bar" aria-hidden="true">
          {checklist.map((_, i) => (
            <span key={i} className={i < count ? 'is-on' : ''} style={{ '--c': COLORS[i % COLORS.length] }} />
          ))}
        </div>
      </div>

      <ul className="bag-list">
        {checklist.map((item, i) => {
          const on = done.includes(i)
          return (
            <li key={item}>
              <button
                type="button"
                className={`bag-item ${on ? 'is-on' : ''}`}
                style={{ '--c': COLORS[i % COLORS.length] }}
                aria-pressed={on}
                onClick={() => toggle(i)}
              >
                <span className="bag-box" aria-hidden="true">
                  <svg viewBox="0 0 20 20">
                    <path d="M4.5 10.5 8.5 14.5 15.5 6" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="bag-label">{item}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
