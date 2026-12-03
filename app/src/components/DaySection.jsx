import { useRef } from 'react'
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'
import PlayingCard from './PlayingCard'
import Suit from './Suit'

export default function DaySection({ day }) {
  const root = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      const q = gsap.utils.selector(root)

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const split = SplitText.create(q('.day-theme')[0], { type: 'chars', mask: 'chars' })
        gsap.from(split.chars, {
          yPercent: 105,
          duration: 1,
          ease: 'expo.out',
          stagger: 0.035,
          scrollTrigger: { trigger: root.current, start: 'top 70%' },
        })
        gsap.from(q('.day-meta, .day-intro'), {
          y: 20,
          autoAlpha: 0,
          duration: 0.9,
          ease: 'expo.out',
          stagger: 0.08,
          scrollTrigger: { trigger: root.current, start: 'top 60%' },
        })
        return () => split.revert()
      })

      // Grand écran : la section se fige et le croupier distribue les cartes au fil du scroll
      mm.add('(min-width: 900px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)', () => {
        const deck = q('.deck')[0]
        const slots = q('.pcard-slot')
        const tl = gsap.timeline({
          defaults: { ease: 'power3.out' },
          scrollTrigger: {
            trigger: q('.day-stage')[0],
            start: 'top top',
            end: () => `+=${slots.length * window.innerHeight * 0.55}`,
            pin: true,
            scrub: 0.7,
            invalidateOnRefresh: true,
          },
        })
        slots.forEach((slot, i) => {
          const card = slot.querySelector('.pcard')
          const inner = slot.querySelector('.pcard-inner')
          const dx = () => deck.offsetLeft + deck.offsetWidth / 2 - (slot.offsetLeft + slot.offsetWidth / 2)
          const dy = () => deck.offsetTop + deck.offsetHeight / 2 - (slot.offsetTop + slot.offsetHeight / 2)
          tl.from(card, { x: dx, y: dy, rotation: () => 8 - gsap.utils.random(-3, 3), scale: () => deck.offsetWidth / slot.offsetWidth, duration: 1 }, i)
            .from(inner, { rotateY: 180, duration: 0.7, ease: 'power2.inOut' }, i + 0.45)
            .to(q('.deck-card')[i] ?? {}, { autoAlpha: 0, duration: 0.2 }, i)
        })
        tl.to({}, { duration: 0.6 })
      })

      // Mobile : chaque carte se retourne en entrant dans l'écran
      mm.add('(max-width: 899px), (max-height: 619px)', () => {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        if (reduce) return
        q('.pcard-slot').forEach((slot, i) => {
          gsap
            .timeline({ scrollTrigger: { trigger: slot, start: 'top 85%' } })
            .from(slot.querySelector('.pcard'), { y: 90, rotation: i % 2 ? 7 : -7, duration: 0.9, ease: 'expo.out' })
            .from(slot.querySelector('.pcard-inner'), { rotateY: 180, duration: 0.8, ease: 'power2.inOut' }, 0.1)
        })
      })

      mm.add('(prefers-reduced-motion: reduce)', () => {
        q('.pcard-slot').forEach((slot) => {
          gsap.from(slot, { autoAlpha: 0, duration: 0.5, scrollTrigger: { trigger: slot, start: 'top 90%' } })
        })
      })
    },
    { scope: root },
  )

  return (
    <section className="day" id={day.id} ref={root} data-felt={day.felt} style={{ '--felt': day.felt }} aria-labelledby={`${day.id}-title`}>
      <div className="day-stage">
        <div className="day-head">
          <h2 className="day-title" id={`${day.id}-title`}>
            <span className="sr-only">Jour {day.number} : </span>
            <span className="day-theme">{day.theme}</span>
          </h2>
          <p className="day-meta">
            <span className="day-num">Jour {day.number}</span>
            <span className="day-suits" aria-hidden="true">
              {day.suits.map((s) => (
                <Suit key={s} suit={s} />
              ))}
            </span>
            <span>{day.date}</span>
          </p>
          <p className="day-intro">{day.intro}</p>
        </div>

        <ol className="day-cards" style={{ '--n': day.events.length }}>
          {day.events.map((ev, i) => (
            <li
              className="pcard-slot"
              key={ev.title}
              style={{ '--i': i, '--fan': i - (day.events.length - 1) / 2, '--lift': `${(i - (day.events.length - 1) / 2) ** 2 * 9}px` }}
            >
              <PlayingCard event={ev} suit={day.suits[i % day.suits.length]} index={i} />
            </li>
          ))}
          <li className="deck" aria-hidden="true">
            {day.events.map((ev, i) => (
              <span className="deck-card" key={ev.title} style={{ '--k': i }} />
            ))}
            <span className="deck-card deck-card--base" />
          </li>
        </ol>
      </div>
    </section>
  )
}
