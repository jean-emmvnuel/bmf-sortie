import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import gsap from 'gsap'

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Ce que la feuille affiche pour une activité : une vidéo TikTok ou un plan Google Maps
export function mediaFor(event) {
  if (event.video) {
    return {
      kind: 'video',
      src: `https://www.tiktok.com/player/v1/${event.video.tiktokId}?music_info=1&description=1&rel=0&autoplay=1`,
      frameTitle: `Vidéo TikTok : ${event.title}`,
      link: event.video.url,
      linkLabel: 'Ouvrir dans TikTok',
      buttonLabel: `Voir la vidéo : ${event.title}`,
      loading: 'Chargement de la vidéo…',
    }
  }
  if (event.map) {
    const q = encodeURIComponent(event.map.query)
    return {
      kind: 'map',
      src: `https://maps.google.com/maps?q=${q}&z=16&output=embed`,
      frameTitle: `Plan : ${event.map.query}`,
      link: `https://www.google.com/maps/dir/?api=1&destination=${q}`,
      linkLabel: 'Itinéraire dans Google Maps',
      buttonLabel: `Voir le plan : ${event.place}`,
      loading: 'Chargement du plan…',
    }
  }
  return null
}

// Feuille : glisse depuis le bas, se ferme avec le bouton, Échap, un tap à côté,
// ou en la tirant vers le bas par sa poignée.
export default function VideoSheet({ open, onClose, title, media }) {
  const dialog = useRef(null)
  const sheet = useRef(null)
  const [loaded, setLoaded] = useState(false)
  const closing = useRef(false)

  useEffect(() => {
    const d = dialog.current
    if (!d) return
    if (open && !d.open) {
      closing.current = false
      d.showModal()
      document.documentElement.classList.add('sheet-open')
      if (reduced()) gsap.fromTo(sheet.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 })
      else gsap.fromTo(sheet.current, { yPercent: 100 }, { yPercent: 0, y: 0, duration: 0.55, ease: 'expo.out' })
      gsap.fromTo(d, { '--scrim': 0 }, { '--scrim': 1, duration: 0.35 })
    }
  }, [open])

  const close = (velocity = 0) => {
    const d = dialog.current
    if (!d || closing.current) return
    closing.current = true
    const done = () => {
      d.close()
      document.documentElement.classList.remove('sheet-open')
      setLoaded(false)
      onClose()
    }
    if (reduced()) {
      gsap.to(sheet.current, { autoAlpha: 0, duration: 0.15, onComplete: done })
      return
    }
    // la feuille part dans la direction du geste, à sa vitesse
    const dur = gsap.utils.clamp(0.18, 0.4, 0.4 - velocity / 6000)
    gsap.to(sheet.current, { yPercent: 100, y: 0, duration: dur, ease: 'power2.in', onComplete: done })
    gsap.to(d, { '--scrim': 0, duration: dur })
  }

  // Tirer pour fermer (poignée + en-tête)
  const drag = useRef(null)
  const onPointerDown = (e) => {
    if (e.target.closest('button, a')) return
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { startY: e.clientY, y: 0, hist: [{ y: e.clientY, t: performance.now() }] }
  }
  const onPointerMove = (e) => {
    const g = drag.current
    if (!g) return
    const dy = e.clientY - g.startY
    // vers le haut : résistance élastique ; vers le bas : suit le doigt 1:1
    g.y = dy < 0 ? -(Math.abs(dy) * 60) / (60 + Math.abs(dy)) : dy
    g.hist.push({ y: e.clientY, t: performance.now() })
    if (g.hist.length > 5) g.hist.shift()
    gsap.set(sheet.current, { y: g.y })
  }
  const onPointerUp = () => {
    const g = drag.current
    drag.current = null
    if (!g) return
    const a = g.hist[0]
    const b = g.hist[g.hist.length - 1]
    const v = b.t > a.t ? ((b.y - a.y) / (b.t - a.t)) * 1000 : 0 // px/s
    const projected = g.y + ((v / 1000) * 0.998) / (1 - 0.998)
    if (projected > sheet.current.offsetHeight * 0.35) close(v)
    else gsap.to(sheet.current, { y: 0, duration: 0.45, ease: 'back.out(1.2)' })
  }

  return createPortal(
    <dialog
      ref={dialog}
      className={`vsheet vsheet--${media.kind}`}
      aria-labelledby={`vsheet-title-${media.kind}`}
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onClick={(e) => {
        if (e.target === dialog.current) close()
      }}
    >
      <div className="vsheet-panel" ref={sheet}>
        <div
          className="vsheet-head"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          <span className="vsheet-grip" aria-hidden="true" />
          <h3 className="vsheet-title" id={`vsheet-title-${media.kind}`}>
            {title}
          </h3>
          <button type="button" className="vsheet-close" onClick={() => close()} aria-label="Fermer">
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M5 5l10 10M15 5 5 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <div className={`vsheet-frame ${loaded ? 'is-loaded' : ''}`}>
          {open && (
            <iframe
              src={media.src}
              title={media.frameTitle}
              allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              onLoad={() => setLoaded(true)}
            />
          )}
          <p className="vsheet-loading" aria-hidden={loaded}>
            {media.loading}
          </p>
        </div>
        <a className="vsheet-link" href={media.link} target="_blank" rel="noopener noreferrer">
          {media.linkLabel}
        </a>
      </div>
    </dialog>,
    document.body,
  )
}
