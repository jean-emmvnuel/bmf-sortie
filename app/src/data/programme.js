// ─────────────────────────────────────────────────────────────
//  LE PROGRAMME — tout le contenu du site se modifie ici.
//  Horaires, activités, lieux et textes sont des exemples :
//  remplacez-les par le vrai planning de la crew.
// ─────────────────────────────────────────────────────────────

// Début du weekend (heure locale du téléphone) — sert au compte à rebours.
export const KICKOFF = '2027-01-01T13:00:00'
export const END = '2027-01-03T02:00:00'

export const days = [
  {
    id: 'jour-1',
    number: 1,
    theme: 'Enjoy Life',
    date: 'Vendredi 1er janvier 2027',
    shortDate: '01.01.27',
    color: '#ff5a1f', // couleur principale de la journée
    color2: '#ff3d8b', // couleur secondaire
    intro: 'On ouvre l’année en grand : bonne table, belles tenues, et on profite de chaque minute.',
    events: [
      { time: '13h', title: 'Brunch du Nouvel An', text: 'Pancakes, œufs, jus frais. On se remet doucement de la veille.', place: 'Lieu à confirmer' },
      { time: '15h30', title: 'Balade & shooting', text: 'Sortie en ville et première photo de famille de 2027.', place: 'Centre-ville' },
      { time: '18h', title: 'Apéro rooftop', text: 'Cocktails au coucher du soleil, la playlist est déjà prête.', place: 'Rooftop à réserver' },
      { time: '20h30', title: 'Grand dîner', text: 'Une seule grande tablée et un toast à l’année qui commence.', place: 'Restaurant à réserver' },
      { time: '23h', title: 'La soirée', text: 'Club ou soirée privée. Le dress code est de rigueur.', place: 'Surprise' },
    ],
  },
  {
    id: 'jour-2',
    number: 2,
    theme: 'Chill & Fun',
    date: 'Samedi 2 janvier 2027',
    shortDate: '02.01.27',
    color: '#2f5bff',
    color2: '#b8f03a',
    intro: 'Zéro réveil, zéro stress. On récupère, on rigole, et on finit la soirée tous ensemble.',
    events: [
      { time: '12h', title: 'Déjeuner chacun chez soi', text: 'Chacun mange à la maison et prend des forces pour l’après-midi.', place: 'Chacun chez soi' },
      { time: '13h', title: 'Rassemblement', text: 'Tout le monde au point de rendez-vous, on part ensemble.', place: 'Lieu à confirmer' },
      {
        time: '13h30',
        title: 'Activité 1 : Laser Park',
        text: 'Départ pour le Laser Park. Équipes, lasers, et zéro pitié.',
        place: 'Laser Park Angré',
        // Photo du lieu : fichier dans app/public/lieux/ (imageFocus = point à garder au centre du cadrage)
        image: '/lieux/laser-park.jpg',
        imageFocus: '50% 52%',
        // Vidéo TikTok : l'identifiant est le grand nombre dans l'URL tiktok.com/@…/video/<id>
        video: { tiktokId: '7626728059688717588', url: 'https://vt.tiktok.com/ZSsbbCW93/' },
      },
      {
        time: '16h',
        title: 'Ravitaillement snacks',
        text: 'On fait le plein de trucs à grignoter pour la suite de la journée.',
        place: 'Auchan Garden Plaza',
        image: '/lieux/auchan-garden-plaza.jpg',
        // Plan Google Maps : le texte de recherche du lieu
        map: { query: 'Auchan Garden Plaza, Abidjan' },
      },
      {
        time: 'Ensuite',
        title: 'Table ronde ou billard',
        text: 'Juste après le grignotage : on se pose, on discute entre potes, ou on lance une partie de billard.',
        place: 'Lieu à confirmer',
      },
      {
        time: '19h',
        title: 'Soirée jeux à Abidjan Mall',
        text: 'Bowling, jeux et compagnie. Que le meilleur gagne.',
        place: 'Abidjan Mall, Riviera',
        image: '/lieux/abidjan-mall.jpg',
        imageFocus: '50% 40%',
        video: { tiktokId: '7663946957022448929', url: 'https://vt.tiktok.com/ZSsbp6Uad/' },
      },
      { time: 'Après', title: 'Le dîner', text: 'Après les jeux, on se retrouve autour d’un bon dîner.', place: 'Lieu à confirmer' },
      { time: 'Fin', title: 'Soirée alcool', text: 'On termine la journée en beauté : verres, musique et bonne ambiance. Avec modération, et on rentre en sécurité.', place: 'Lieu à confirmer' },
    ],
  },
]

export const dressCode = [
  { day: 'Jour 1 · Enjoy Life', title: 'Chic de soirée', text: 'Noir, or et tout ce qui brille. Chemise ouverte, belle robe, belles chaussures.', color: '#ff5a1f' },
  { day: 'Jour 2 · Chill & Fun', title: 'Une touche de noir', text: 'Avoir du noir dans son outfit. Le reste, c’est toi qui choisis.', color: '#2f5bff' },
]

export const checklist = [
  'Tenue de soirée pour le jour 1',
  'Tenue confort pour le jour 2',
  'Chargeur et power bank',
  'Ne pas sortir les poches vides',
  'Un jeu de cartes',
  'La bonne humeur',
]
