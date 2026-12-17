# GDG × Christmas — Pixel Perfect Week 5 (GDGoC-CITU)

A static holiday webpage built for **GDGoC-CITU Pixel Perfect Week 5**, celebrating warm lights, *parols*, cozy nights, and gathering together with hand-drawn pixel art sprites, compiled Tailwind CSS, and interactive touches.

---

## Features
- **Interactive Pixel Tree Stage:** Layered scene with exact-ratio drop-in slots for hand-drawn Aseprite sprites (`christmas-tree.gif`, `tree-star.gif`, `family-opening-gifts.gif`, `gifts-pile.png`, and optional `gdg-ornament.gif`).
- **Clickable Tree-Top Star Modal:** Clicking the star opens an accessible, source-attributed civic briefing modal on the December 2026 impeachment proceedings of Vice President Sara Duterte.
- **Christmas BGM Miniplayer:** Icon-driven miniplayer (Lucide Icons, ISC License) with 4 bundled free-to-use Christmas tracks by Kevin MacLeod (CC BY 4.0), auto-advance, volume control, and mute.
- **Dynamic Cozy Controls:** `Lights: ON / Cozy Dim` toggle, 3 room glow moods (*Parol Gold*, *Simbang Gabi*, *GDG Night*), smooth dynamic scrolling & reveals, and a `localStorage`-backed Holiday Wish Wall with add & remove support.

---

## Project Structure

```text
PixelPerfectW5/
├── index.html                  # Semantic static HTML entry point
├── styles.css                  # Compiled static Tailwind + custom CSS
├── package.json                # Tailwind CLI build script
├── tailwind.config.js          # Theme color & font configuration
├── README.md                   # Project guide & AI coding disclosure
├── CREDITS.md                  # Full asset, font, audio & news source licenses
├── src/
│   ├── input.css               # Tailwind directives, CSS tokens & @keyframes
│   └── main.js                 # Interactive modal, audio player, reveals & wish wall
└── assets/
    ├── sprites/                # Hand-drawn Aseprite exports (1x native, transparent)
    │   ├── christmas-tree.gif        (160×220 or 192×256)
    │   ├── tree-star.gif             (48×48 or 64×64)
    │   ├── family-opening-gifts.gif  (160×96 or 192×112)
    │   ├── gifts-pile.png            (128×48)
    │   └── gdg-ornament.gif          (32×32, optional)
    └── audio/                  # 4 free-to-use Christmas BGM tracks (CC BY 4.0)
        ├── silent-night.mp3
        ├── jingle-bells-calm.mp3
        ├── it-came-upon-a-midnight-clear.ogg
        └── jingle-bells-festive.ogg
```

---

## Dropping In Your Custom Assets

### 1. Pixel Art Sprites (Aseprite)
Export each sprite at **`100%` (1× native resolution)** with a **transparent background** into `assets/sprites/` using the exact filenames above. Refresh `index.html` and the page automatically replaces the mockup placeholders with your pixel art (scaled sharply via `image-rendering: pixelated`).

### 2. Free-to-Use Christmas BGM Tracks (Already Included)
Four Creative Commons (`CC BY 4.0`) Christmas tracks by Kevin MacLeod (`incompetech.com`) are bundled in `assets/audio/` and credited in [CREDITS.md](./CREDITS.md). You can swap any file with another licensed track (e.g., from Pixabay Music) and update `CREDITS.md` accordingly.

---

## Local Development

```bash
# Install Tailwind CSS dev dependency
npm install

# Compile static styles.css (production minified)
npm run build:css

# Watch for CSS changes during edits
npm run watch:css
```

Serve the folder locally with any static server (e.g., `npx serve .` or VS Code Live Server) and open `index.html`.

---

## Contest Compliance & AI Disclosure

- **AI Tools Used:** **Gemini** and **Google Antigravity** were used for **coding assistance only**, in full compliance with GDGoC-CITU Pixel Perfect Week 5 rules.
- **No AI-Generated Visual Assets:** Zero AI tools were used to generate graphics, sprites, icons, or illustrations. All pixel art in `assets/sprites/` is hand-drawn original work by the author; the final book page uses an official Public Domain portrait from Wikimedia Commons (`assets/images/sara-duterte-portrait.jpg`); UI icons are from Lucide Icons (ISC License); decorative elements (fairy lights, parol, window, Simbang Gabi candles, Noche Buena table placeholders, snowfall, book pages) are pure CSS; all fonts, image, and audio licenses are documented in [CREDITS.md](./CREDITS.md).
