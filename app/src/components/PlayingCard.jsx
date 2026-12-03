import { useState } from 'react'
import Suit, { isRed } from './Suit'
import Mark from './Mark'
import Chip from './Chip'
import VideoSheet, { mediaFor } from './VideoSheet'

export default function PlayingCard({ event, suit, index }) {
  const red = isRed(suit)
  const [open, setOpen] = useState(false)
  const media = mediaFor(event)
  const [imgOk, setImgOk] = useState(true)
  const photo = Boolean(event.image) && imgOk
  const mediaButton = media ? (
    <button
      type="button"
      className={`pcard-play pcard-play--${media.kind}`}
      onClick={() => setOpen(true)}
      aria-label={media.buttonLabel}
    >
      <Chip color={media.kind === 'map' ? 'green' : red ? 'red' : 'blue'} suit={suit} />
      {media.kind === 'map' ? (
        <svg className="pcard-play-icon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2.5a7 7 0 0 0-7 7c0 5.3 7 12 7 12s7-6.7 7-12a7 7 0 0 0-7-7Zm0 9.6a2.6 2.6 0 1 1 0-5.2 2.6 2.6 0 0 1 0 5.2Z" fill="currentColor" />
        </svg>
      ) : (
        <svg className="pcard-play-icon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.6-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" fill="currentColor" />
        </svg>
      )}
    </button>
  ) : null
  return (
    <article className={`pcard ${photo ? 'has-photo' : ''}`} style={{ '--i': index }}>
      <div className="pcard-inner">
        <div className={`pcard-face ${red ? 'is-red' : 'is-ink'}`}>
          <div className="pcard-corner pcard-corner--top" aria-hidden="true">
            <span>{event.time}</span>
            <Suit suit={suit} />
          </div>
          {photo ? (
            <figure className="pcard-photo">
              <img src={event.image} alt={event.place} style={{ objectPosition: event.imageFocus }} loading="lazy" decoding="async" onError={() => setImgOk(false)} />
              {mediaButton}
            </figure>
          ) : (
            mediaButton ?? <Suit suit={suit} className="pcard-pip" />
          )}
          {media && <VideoSheet open={open} onClose={() => setOpen(false)} title={event.title} media={media} />}
          <div className="pcard-body">
            <p className="pcard-time">
              <span className="sr-only">À </span>
              {event.time}
            </p>
            <h4 className="pcard-title">{event.title}</h4>
            <p className="pcard-text">{event.text}</p>
            <p className="pcard-place">
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M8 1.5a4.5 4.5 0 0 0-4.5 4.5c0 3.4 4.5 8.5 4.5 8.5s4.5-5.1 4.5-8.5A4.5 4.5 0 0 0 8 1.5Zm0 6.2a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4Z" fill="currentColor" />
              </svg>
              {event.place}
            </p>
          </div>
          <div className="pcard-corner pcard-corner--bottom" aria-hidden="true">
            <span>{event.time}</span>
            <Suit suit={suit} />
          </div>
        </div>
        <div className="pcard-back" aria-hidden="true">
          <div className="pcard-back-frame">
            <Mark label="" />
          </div>
        </div>
      </div>
    </article>
  )
}

export function CardBack({ className = '', style }) {
  return (
    <div className={`pcard-back pcard-back--loose ${className}`} style={style} aria-hidden="true">
      <div className="pcard-back-frame">
        <Mark label="" />
      </div>
    </div>
  )
}
