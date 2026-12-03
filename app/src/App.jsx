import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import DaySection from './components/DaySection'
import Interlude from './components/Interlude'
import DressCode from './components/DressCode'
import Checklist from './components/Checklist'
import Footer from './components/Footer'
import { days } from './data/programme'

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP)

export default function App() {
  const felt = useRef(null)

  // Le tapis change de couleur selon la table sur laquelle on se trouve
  useGSAP(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    gsap.utils.toArray('[data-felt]').forEach((section) => {
      const color = section.dataset.felt
      const go = () =>
        gsap.to(felt.current, { backgroundColor: color, duration: reduce ? 0.3 : 0.9, ease: 'power2.out', overwrite: 'auto' })
      ScrollTrigger.create({ trigger: section, start: 'top 55%', end: 'bottom 55%', onEnter: go, onEnterBack: go })
    })
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
  })

  return (
    <>
      <div className="felt" ref={felt} aria-hidden="true" />
      <a className="skip" href="#jour-1">
        Aller au programme
      </a>
      <Nav />
      <Hero />
      <main>
        <DaySection day={days[0]} />
        <Interlude />
        <DaySection day={days[1]} />
        <DressCode />
        <Checklist />
      </main>
      <Footer />
    </>
  )
}
