import markSvg from '../assets/bmf-mark.svg?raw'

// Le monogramme BMF (vectorisé depuis le logo), couleur = currentColor.
export default function Mark({ className = '', label = 'BMF' }) {
  const a11y = label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': 'true' }
  return <span className={`mark ${className}`} {...a11y} dangerouslySetInnerHTML={{ __html: markSvg }} />
}
