import { useRef } from 'react'
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'
import EventItem from './EventItem'
import { Star, Flower } from './Shapes'

export default function DaySection({ day }) {
  const root = useRef(null)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const split = SplitText.create(q('.day-title')[0], { type: 'chars,words', mask: 'chars' })
        gsap.from(split.chars, {
          yPercent: 120,
          rotate: 10,
          duration: 1.1,
          ease: 'expo.out',
          stagger: 0.03,
          scrollTrigger: { trigger: q('.day-head')[0], start: 'top 75%' },
        })
        gsap.from(q('.day-badge, .day-date, .day-intro, .day-empty'), {
          y: 24,
          autoAlpha: 0,
          duration: 0.9,
          ease: 'expo.out',
          stagger: 0.08,
          scrollTrigger: { trigger: q('.day-head')[0], start: 'top 70%' },
        })

        // Le grand numéro du jour glisse en sens inverse du scroll
        gsap.fromTo(
          q('.day-bignum'),
          { yPercent: 30 },
          { yPercent: -30, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } },
        )
        gsap.to(q('.day-deco'), {
          rotate: 220,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
        })

        // La ligne du temps se remplit au fil du scroll
        if (q('.timeline').length) gsap.fromTo(
          q('.timeline-fill'),
          { scaleY: 0 },
          { scaleY: 1, ease: 'none', scrollTrigger: { trigger: q('.timeline')[0], start: 'top 60%', end: 'bottom 60%', scrub: 0.4 } },
        )

        q('.ev').forEach((ev) => {
          const tl = gsap.timeline({ scrollTrigger: { trigger: ev, start: 'top 82%' } })
          tl.from(ev.querySelector('.ev-dot'), { scale: 0, duration: 0.6, ease: 'back.out(3)' })
            .from(ev.querySelector('.ev-time'), { x: -24, autoAlpha: 0, duration: 0.7, ease: 'expo.out' }, 0.05)
            .from(ev.querySelector('.ev-card'), { y: 60, rotate: 2.5, autoAlpha: 0, duration: 1, ease: 'expo.out' }, 0.1)
          const photo = ev.querySelector('.ev-photo')
          if (photo) {
            tl.from(photo, { clipPath: 'inset(100% 0% 0% 0% round 18px)', duration: 1.1, ease: 'expo.inOut' }, 0.2)
            gsap.fromTo(
              photo.querySelector('img'),
              { scale: 1.25, yPercent: -6 },
              { scale: 1.05, yPercent: 6, ease: 'none', scrollTrigger: { trigger: photo, start: 'top bottom', end: 'bottom top', scrub: true } },
            )
          }
        })
        return () => split.revert()
      })

      // Le point de l'activité s'allume quand on passe dessus
      q('.ev').forEach((ev) => {
        gsap.to(ev, {
          scrollTrigger: { trigger: ev, start: 'top 60%', toggleClass: { targets: ev, className: 'is-on' } },
        })
      })
    },
    { scope: root },
  )

  return (
    <section
      className="day"
      id={day.id}
      ref={root}
      style={{ '--c': day.color, '--c2': day.color2 }}
      aria-labelledby={`${day.id}-title`}
    >
      <div className="day-head">
        <span className="day-bignum" aria-hidden="true">
          0{day.number}
        </span>
        <div className="day-deco" aria-hidden="true">
          {day.number === 1 ? <Flower /> : <Star />}
        </div>
        <p className="day-badge">Jour {day.number}</p>
        <h2 className="day-title" id={`${day.id}-title`}>
          {day.theme}
        </h2>
        <p className="day-date">{day.date}</p>
        {day.intro && <p className="day-intro">{day.intro}</p>}
      </div>

      {day.events.length === 0 ? (
        <p className="day-empty">Le programme de cette journée arrive bientôt.</p>
      ) : (
      <ol className="timeline">
        <li className="timeline-rail" aria-hidden="true">
          <span className="timeline-fill" />
        </li>
        {day.events.map((ev, i) => (
          <EventItem key={ev.title} event={ev} index={i} />
        ))}
      </ol>
      )}
    </section>
  )
}
