# BMF · Le Weekend 2027

Le programme du weekend BMF, sous forme de site : **Enjoy Life** le 1er janvier et **Chill & Fun** le 2 janvier 2027.
Fait avec React (Vite) et GSAP (animations au scroll).

## Lancer le site

```bash
cd app
npm install
npm run dev
```

## Modifier le programme

Tout le contenu (horaires, activités, lieux, dress code, checklist) se trouve dans
[`app/src/data/programme.js`](app/src/data/programme.js).

- Vidéo TikTok sur une activité : ajouter `video: { tiktokId: '…', url: '…' }`
- Plan Google Maps : ajouter `map: { query: 'Nom du lieu, Ville' }`

## Logo et favicon

Les icônes du site sont dans `app/public/`. Les fichiers sources du monogramme sont dans `brand/`.
