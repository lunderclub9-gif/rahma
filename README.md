# RAHMA — A Journey Through Feelings

A cinematic, mobile-first romantic experience created as a little universe for Rahma.

## Features
- Six connected scenes: opening, petal-flight transition, dream universe, royal envelope, medieval-inspired parchment letter, and final confession.
- English-only presentation and the agreed B1-level letter.
- Original ambient sound synthesized locally with Web Audio after the visitor's first tap (no music controls).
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
- Sound is an original ambient drone generated in-browser after a user gesture, not a downloaded commercial recording.
- Browser autoplay policies require a user interaction before audio can start; the opening heart is that interaction.
- The project respects `prefers-reduced-motion`.
