# Pasko sa Pixel — GDG × Christmas (Pixel Perfect Week 5)

A cozy Filipino pixel-art Christmas living room built for **GDGoC-CITU Pixel Perfect Week 5**, celebrating warm lights, *parols*, *Simbang Gabi*, *Noche Buena*, and gathering together with hand-drawn Aseprite pixel sprites, compiled Tailwind CSS, and interactive touches.

---

## Features
- **Interactive Pixel Living Room Stage:** Layered scene with hand-drawn Aseprite sprites (`christmas-tree.gif`, `tree-star.gif`, `family-opening-gifts.gif`, `gifts-pile.png`, and 3 mood-reactive `parol-*.gif` star lanterns).
- **Clickable Tree-Top Star Greeting:** Clicking the glowing star opens a festive holiday greeting modal showcasing enlarged views of the star and family-opening-gifts pixel GIFs.
- **Interactive Noche Buena Table:** Clickable pixel-art dishes (*Hamon*, *Lechon*, *Leche Flan*, and *Puto Bumbong*) that open an enlarged pixel-art inspection pop-up.
- **Simbang Gabi 9-Night Candle Tracker:** Nine hand-drawn pixel candles (`Dec 16–24`) that automatically light up based on today's date.
- **Holiday Cork Pin Board (with Hidden Easter Egg):** Tactile framed corkboard where visitors pin colored sticky notes (saved in `localStorage`) alongside a live Christmas countdown—and a discreet hidden pin tucked in the corner that opens the 3D flipping archive book (`assets/easter_egg/`).
- **Christmas BGM Miniplayer:** Icon-driven miniplayer (Lucide Icons, ISC License) with 4 bundled free-to-use Christmas tracks by Kevin MacLeod (CC BY 4.0), auto-advance, volume control, mute, and collapse.
- **Dynamic Cozy Controls:** `Lights: ON / OFF` full-room dimming toggle and 3 *Room Vibe* moods (*Parol Gold*, *Simbang Gabi*, *GDG Night*).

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
    │   └── ...                       (parol, candles, Noche Buena dishes)
    ├── pinboard/               # Free-to-use corkboard texture (CC BY 2.0) & Noto pushpins (Apache 2.0)
    │   ├── cork-board.jpg
    │   ├── pushpin.svg
    │   └── round-pin.svg
    ├── easter_egg/             # Hidden pin archive book portrait (Public Domain) & Kenney SFX (CC0)
    │   ├── sara-duterte-portrait.jpg
    │   └── sfx/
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
- **No AI-Generated Visual Assets:** Zero AI tools were used to generate graphics, sprites, icons, or illustrations. All pixel art in `assets/sprites/` is hand-drawn original work by the author; the cork pinboard uses a CC BY 2.0 Wikimedia cork texture and Apache 2.0 Google Noto Emoji pushpins (`assets/pinboard/`); the hidden archive book uses an official Public Domain portrait from Wikimedia Commons (`assets/easter_egg/sara-duterte-portrait.jpg`) and Kenney CC0 SFX (`assets/easter_egg/sfx/`); UI icons are from Lucide Icons (ISC License); decorative elements are pure CSS; all licenses are documented in [CREDITS.md](./CREDITS.md).
