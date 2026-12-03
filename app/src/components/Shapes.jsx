// Formes graphiques plates (stickers) dessinées en SVG

export function Star({ className = '', style }) {
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} aria-hidden="true" focusable="false">
      <path
        d="M50 4c3.6 0 5.4 17.6 8.4 19.8 3 2.2 20.3-1.7 21.4 1.7 1.1 3.4-15.1 10.6-16.3 14.1-1.1 3.5 8 18.8 5.1 20.9-2.9 2.1-14.7-11.1-18.6-11.1s-15.7 13.2-18.6 11.1c-2.9-2.1 6.2-17.4 5.1-20.9C35.4 36.1 19.2 28.9 20.3 25.5c1.1-3.4 18.4.5 21.4-1.7C44.6 21.6 46.4 4 50 4Z"
        transform="translate(0 14)"
        fill="currentColor"
      />
    </svg>
  )
}

export function Flower({ className = '', style }) {
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} aria-hidden="true" focusable="false">
      <g fill="currentColor">
        {[0, 60, 120, 180, 240, 300].map((r) => (
          <ellipse key={r} cx="50" cy="26" rx="15" ry="22" transform={`rotate(${r} 50 50)`} />
        ))}
      </g>
      <circle cx="50" cy="50" r="13" fill="var(--center, #fff)" />
    </svg>
  )
}

export function Squiggle({ className = '', style }) {
  return (
    <svg viewBox="0 0 120 40" className={className} style={style} aria-hidden="true" focusable="false">
      <path
        d="M6 20c9-14 18-14 27 0s18 14 27 0 18-14 27 0 18 14 27 0"
        fill="none"
        stroke="currentColor"
        strokeWidth="9"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function Blob({ className = '', style }) {
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} aria-hidden="true" focusable="false">
      <circle cx="50" cy="50" r="46" fill="currentColor" />
    </svg>
  )
}

export function Arch({ className = '', style }) {
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} aria-hidden="true" focusable="false">
      <path d="M8 96V50a42 42 0 0 1 84 0v46Z" fill="currentColor" />
    </svg>
  )
}

export function Spark({ className = '', style }) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden="true" focusable="false">
      <path d="M12 1.5c.7 5.6 4.9 9.8 10.5 10.5-5.6.7-9.8 4.9-10.5 10.5C11.3 16.9 7.1 12.7 1.5 12 7.1 11.3 11.3 7.1 12 1.5Z" fill="currentColor" />
    </svg>
  )
}
