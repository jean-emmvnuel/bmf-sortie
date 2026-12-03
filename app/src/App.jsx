import { useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'
import Lenis from 'lenis'
import Intro from './components/Intro'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import DaySection from './components/DaySection'
import DressCode from './components/DressCode'
import Checklist from './components/Checklist'
import Footer from './components/Footer'
import { days } from './data/programme'

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP)
// Mobile : pas de recalcul quand la barre d'adresse apparaît/disparaît (évite les sauts)
ScrollTrigger.config({ ignoreMobileResize: true })

export default function App() {
  const [ready, setReady] = useState(false)

  // Défilement amorti à la molette sur ordinateur ; au doigt, on garde le scroll natif du téléphone
  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduce) return
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true, syncTouch: false, anchors: { offset: -72 } })
    lenis.on('scroll', ScrollTrigger.update)
    const raf = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
    }
  }, [])

  useGSAP(() => {
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
    gsap.to('.nav-progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } })

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // Les cartes se penchent selon la vitesse du doigt, puis se redressent
    const cards = gsap.utils.toArray('.ev-card, .dress-panel')
    const skew = cards.map((el) => gsap.quickTo(el, 'skewY', { duration: 0.5, ease: 'power3.out' }))
    let last = 0
    ScrollTrigger.create({
      onUpdate: (self) => {
        const v = gsap.utils.clamp(-6, 6, self.getVelocity() / -350)
        if (Math.abs(v - last) < 0.2) return
        last = v
        skew.forEach((fn) => fn(v))
        gsap.delayedCall(0.12, () => {
          last = 0
          skew.forEach((fn) => fn(0))
        })
      },
    })
  })

  return (
    <>
      <Intro onDone={() => setReady(true)} />
      <a className="skip" href="#jour-1">
        Aller au programme
      </a>
      <Nav />
      <Hero ready={ready} />
      <Marquee className="marquee--hot" items={['Enjoy Life', '1er janvier 2027', 'Chill & Fun', '2 janvier 2027']} />
      <main>
        <DaySection day={days[0]} />
        <Marquee className="marquee--night" items={['La nuit porte conseil', 'On recharge', 'Et on remet ça']} reverse speed={34} />
        <DaySection day={days[1]} />
        <DressCode />
        <Checklist />
      </main>
      <Footer />
    </>
  )
}
