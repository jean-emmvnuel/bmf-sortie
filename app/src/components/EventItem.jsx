import { useState } from 'react'
import VideoSheet, { mediaFor } from './VideoSheet'

const icons = {
  video: <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.6-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" fill="currentColor" />,
  map: (
    <path d="M12 2.5a7 7 0 0 0-7 7c0 5.3 7 12 7 12s7-6.7 7-12a7 7 0 0 0-7-7Zm0 9.6a2.6 2.6 0 1 1 0-5.2 2.6 2.6 0 0 1 0 5.2Z" fill="currentColor" />
  ),
}

export default function EventItem({ event, index }) {
  const [open, setOpen] = useState(false)
  const [imgOk, setImgOk] = useState(true)
  const media = mediaFor(event)
  const photo = Boolean(event.image) && imgOk

  return (
    <li className={`ev ${photo ? 'has-photo' : ''}`} style={{ '--k': index }}>
      <span className="ev-dot" aria-hidden="true" />
      <p className="ev-time">{event.time}</p>
      <article className="ev-card">
        {photo && (
          <figure className="ev-photo">
            <img
              src={event.image}
              alt={event.place}
              style={{ objectPosition: event.imageFocus }}
              loading="lazy"
              decoding="async"
              onError={() => setImgOk(false)}
            />
          </figure>
        )}
        <div className="ev-body">
          <h3 className="ev-title">{event.title}</h3>
          {event.text && <p className="ev-text">{event.text}</p>}
          {(event.place || media) && (
          <div className="ev-foot">
            {event.place && (
              <p className="ev-place">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  {icons.map}
                </svg>
                {event.place}
              </p>
            )}
            {media && (
              <button type="button" className={`ev-action ev-action--${media.kind}`} onClick={() => setOpen(true)} aria-label={media.buttonLabel}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  {icons[media.kind]}
                </svg>
                {media.kind === 'video' ? 'Voir la vidéo' : 'Voir le plan'}
              </button>
            )}
          </div>
          )}
        </div>
      </article>
      {media && <VideoSheet open={open} onClose={() => setOpen(false)} title={event.title} media={media} />}
    </li>
  )
}
