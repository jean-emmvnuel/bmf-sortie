// ─────────────────────────────────────────────────────────────
//  LE PROGRAMME — tout le contenu du site se modifie ici.
//  Champs d'une activité : time, title (obligatoires),
//  text, place, image, imageFocus, video, map (facultatifs).
// ─────────────────────────────────────────────────────────────

// Début et fin du weekend (heure locale du téléphone) — servent au compte à rebours.
export const KICKOFF = '2027-01-01T00:00:00'
export const END = '2027-01-03T06:00:00'

export const days = [
  {
    id: 'jour-1',
    number: 1,
    theme: 'Enjoy Life',
    date: '1er janvier 2027',
    color: '#ff5a1f', // couleur principale de la journée
    color2: '#ff3d8b', // couleur secondaire
    events: [
      { time: 'D’abord', title: 'Chacun déjeune chez lui' },
      { time: '15h', title: 'Rassemblement' },
      {
        time: '16h',
        title: 'Départ pour le shooting',
        place: 'Galerie Cécile Fakhoury',
        image: '/lieux/galerie-cecile-fakhoury.jpg',
        imageFocus: '50% 55%',
        video: { tiktokId: '7665254496229985557', url: 'https://vt.tiktok.com/ZSsbKj3LN/' },
      },
      { time: 'Ensuite', title: 'Balade' },
      { time: 'Enfin', title: 'Soirée alcool' },
    ],
  },
  {
    id: 'jour-2',
    number: 2,
    theme: 'Chill & Fun',
    date: '2 janvier 2027',
    color: '#2f5bff',
    color2: '#b8f03a',
    events: [
      { time: '12h', title: 'Chacun mange à la maison' },
      { time: '13h', title: 'Rassemblement' },
      {
        time: '13h30',
        title: 'Départ pour l’activité 1 : Laser Park',
        place: 'Laser Park Angré',
        // Photo du lieu : fichier dans app/public/lieux/ (imageFocus = point à garder au centre du cadrage)
        image: '/lieux/laser-park.jpg',
        imageFocus: '50% 52%',
        // Vidéo TikTok : l'identifiant est le grand nombre dans l'URL tiktok.com/@…/video/<id>
        video: { tiktokId: '7626728059688717588', url: 'https://vt.tiktok.com/ZSsbbCW93/' },
      },
      {
        time: '16h',
        title: 'Prendre des snacks pour grignoter',
        place: 'Auchan Garden Plaza',
        image: '/lieux/auchan-garden-plaza.jpg',
        // Plan Google Maps : le texte de recherche du lieu
        map: { query: 'Auchan Garden Plaza, Abidjan' },
      },
      { time: 'Ensuite', title: 'Table ronde ou billard', text: 'Pour discuter entre potes.' },
      {
        time: '19h',
        title: 'Soirée jeux, bowling, etc.',
        place: 'Abidjan Mall',
        image: '/lieux/abidjan-mall.jpg',
        imageFocus: '50% 40%',
        video: { tiktokId: '7663946957022448929', url: 'https://vt.tiktok.com/ZSsbp6Uad/' },
      },
      { time: 'Après', title: 'Le dîner' },
      { time: 'Fin', title: 'Soirée alcool', text: 'On termine la journée par une soirée alcool.' },
    ],
  },
]

export const dressCode = [
  { day: 'Jour 1 · Enjoy Life', title: 'Libre', text: 'Chacun s’habille comme il veut.', color: '#ff5a1f' },
  { day: 'Jour 2 · Chill & Fun', title: 'Du noir dans son outfit', color: '#2f5bff' },
]

export const checklist = ['Chargeur et power bank', 'Ne pas sortir les poches vides']
