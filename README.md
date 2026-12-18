# Pasko sa Pixel — GDG × Christmas

[![Live Demo](https://img.shields.io/badge/Live_Demo-pasko--sa--pixel.vercel.app-F5B700?style=for-the-badge&logo=vercel&logoColor=black)](https://pasko-sa-pixel.vercel.app)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![JavaScript](https://img.shields.io/badge/Vanilla_JS-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Aseprite](https://img.shields.io/badge/Aseprite-7D929E?style=for-the-badge&logo=aseprite&logoColor=white)](https://www.aseprite.org/)
[![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)

A cozy Filipino pixel-art Christmas living room built for **GDGoC-CITU Pixel Perfect Week 5**, celebrating warm lights, *parols*, *Simbang Gabi*, *Noche Buena*, and gathering together with hand-drawn Aseprite pixel sprites, compiled Tailwind CSS, and interactive touches.

- **Live Site:** [https://pasko-sa-pixel.vercel.app](https://pasko-sa-pixel.vercel.app)
- **Repository:** [github.com/eitophetamine9/PixelPerfectW5_GDG](https://github.com/eitophetamine9/PixelPerfectW5_GDG)
- **Full Credits & Licenses:** [CREDITS.md](./CREDITS.md)

---

## Features
- **Interactive Pixel Living Room Stage:** Layered scene with hand-drawn Aseprite sprites (`christmas-tree.gif`, `tree-star.gif`, `family-opening-gifts.gif`, `gifts-pile.png`, and 3 mood-reactive `parol-*.gif` star lanterns).
- **Clickable Tree-Top Star Greeting:** Clicking the glowing star opens a festive holiday greeting modal showcasing enlarged views of the star and family-opening-gifts pixel GIFs.
- **Interactive Noche Buena Table:** Clickable pixel-art dishes (*Hamon*, *Lechon*, *Leche Flan*, and *Puto Bumbong*) that open an enlarged pixel-art inspection pop-up.
- **Simbang Gabi 9-Night Candle Tracker:** Nine hand-drawn pixel candles (`Dec 16–24`) that automatically light up based on today's date.
- **Holiday Cork Pin Board (with Hidden Easter Egg):** Tactile framed corkboard where visitors pin colored sticky notes (saved in `localStorage`) alongside a live Christmas countdown—and a discreet hidden pin tucked in the corner that opens the 3D flipping archive book (`assets/easter_egg/`).
- **Christmas BGM Miniplayer:** Icon-driven miniplayer ([Lucide Icons](https://lucide.dev/), ISC License) with 4 bundled free-to-use Christmas tracks by [Kevin MacLeod](https://incompetech.com/) (CC BY 4.0), auto-advance, volume control, mute, and collapse.
- **Dynamic Cozy Controls:** `Lights: ON / OFF` full-room dimming toggle and 3 *Room Vibe* moods (*Parol Gold*, *Simbang Gabi*, *GDG Night*).

---

## Project Structure

```text
PixelPerfectW5/
├── index.html                  # Semantic static HTML entry point
├── styles.css                  # Compiled static Tailwind + custom CSS
├── package.json                # Tailwind CLI build script
├── tailwind.config.js          # Theme color & font configuration
├── README.md                   # Project overview, credits & AI coding disclosure
├── CREDITS.md                  # Full asset, font, audio & news source licenses
├── src/
│   ├── input.css               # Tailwind directives, CSS tokens & @keyframes
│   └── main.js                 # Interactive modals, audio player, reveals & corkboard
└── assets/
    ├── sprites/                # Hand-drawn Aseprite pixel art by -eitophetamine9
    │   ├── christmas-tree.gif
    │   ├── tree-star.gif
    │   ├── family-opening-gifts.gif
    │   ├── gifts-pile.png
    │   ├── parol-gold.gif / parol-simbang-gabi.gif / parol-gdg.gif
    │   ├── simbang-gabi-candle-lit.gif / simbang-gabi-candle-unlit.png
    │   └── dish-hamon.png / dish-lechon.png / dish-leche-flan.png / dish-puto-bumbong.png
    ├── pinboard/               # Free-to-use corkboard texture (CC BY 2.0) & Noto pushpins (Apache 2.0)
    ├── easter_egg/             # Hidden pin archive book portrait (Public Domain) & Kenney SFX (CC0)
    └── audio/                  # 4 free-to-use Christmas BGM tracks (CC BY 4.0)
```

---

## Assets & Credits

### Original Pixel Art — by `-eitophetamine9`
All 13 pixel-art sprites in [`assets/sprites/`](./assets/sprites/) were hand-drawn in [Aseprite](https://www.aseprite.org/) by **-eitophetamine9** (zero AI-generated visual assets):
- **Living Room Scene:** `christmas-tree.gif`, `tree-star.gif`, `family-opening-gifts.gif`, `gifts-pile.png`
- **Mood-Reactive Filipino Parol:** `parol-gold.gif`, `parol-simbang-gabi.gif`, `parol-gdg.gif`
- **Simbang Gabi Candles:** `simbang-gabi-candle-lit.gif`, `simbang-gabi-candle-unlit.png`
- **Noche Buena Dishes:** `dish-hamon.png`, `dish-lechon.png`, `dish-leche-flan.png`, `dish-puto-bumbong.png`

### Third-Party Licensed Assets
- **Corkboard Texture:** *Cork 01* by **merc boyan** ([Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Cork_01.jpg), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/))
- **Pushpin Icons:** *Noto Emoji v2.034* (`pushpin.svg` & `round-pin.svg`) by **Google** ([GitHub](https://github.com/googlefonts/noto-emoji), [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0))
- **Background Music (4 Tracks):** *Silent Night*, *Jingle Bells Calm*, *It Came Upon a Midnight Clear*, and *Jingle Bells* by **Kevin MacLeod** ([incompetech.com](https://incompetech.com/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/))
- **Book Page-Flip SFX:** *RPG Audio* (`bookOpen`, `bookFlip1–3`, `bookClose`) by **Kenney** ([kenney.nl/assets/rpg-audio](https://kenney.nl/assets/rpg-audio), [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/))
- **Archive Portrait:** *Vice President Sara Z. Duterte Official Photo* by the **Office of the Vice President of the Philippines** ([Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Vice_President_Sara_Duterte_(cropped).jpg), Public Domain `PD-PhilippinesGov`)
- **UI Icons:** [Lucide Icons](https://lucide.dev/) (ISC License)
- **Fonts:** [Silkscreen](https://fonts.google.com/specimen/Silkscreen), [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans), and [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) via [Google Fonts](https://fonts.google.com/) (SIL OFL 1.1)

Full license details and news attributions are documented in [CREDITS.md](./CREDITS.md).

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
- **No AI-Generated Visual Assets:** Zero AI tools were used to generate graphics, sprites, icons, or illustrations. All pixel art in `assets/sprites/` is original hand-drawn work by **-eitophetamine9**; all third-party assets are properly licensed and credited in [CREDITS.md](./CREDITS.md).
