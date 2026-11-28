# RAHMA — A Journey Through Feelings

A cinematic, mobile-first romantic experience created as a little universe for Rahma.

## Features
- Six connected scenes: opening, petal-flight transition, dream universe, royal envelope, medieval-inspired parchment letter, and final confession.
- English-only presentation and the agreed B1-level letter.
- Beethoven's Moonlight Sonata (first movement), a public-domain Musopen recording hosted by Wikimedia Commons; begins after the visitor's first tap and continues without visible playback controls.
- Touch/pointer parallax, optional device-orientation response, floating stars and petals.
- Responsive layout, reduced-motion support, and lower particle counts on lower-powered devices.
- No login, analytics, forms, tracking, or personal-data collection.

## Run locally
Requirements: Node.js 18 or newer.
```bash
npm install
npm run dev
```
Open the local URL printed by Vite.

## Production build
```bash
npm run build
npm run preview
```

## Notes
- Google Fonts and remote photographic textures from Unsplash need an internet connection.
- Music: Ludwig van Beethoven, Piano Sonata No. 14 in C-sharp minor, Op. 27 No. 2 (Moonlight Sonata), first movement, performed by Paul Pitman for Musopen. The recording is marked public domain on Wikimedia Commons: https://commons.wikimedia.org/wiki/File:Ludwig_van_Beethoven_-_sonata_no._14_in_c_sharp_minor_%27moonlight%27,_op._27_no._2_-_i._adagio_sostenuto.ogg
- Browser autoplay policies require a user interaction before audio can start; the opening heart is that interaction.
- The project respects `prefers-reduced-motion`.
