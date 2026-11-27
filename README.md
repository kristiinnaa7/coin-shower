<<<<<<< HEAD
# Coin Shower React

A Vite + React starter project that embeds your original PixiJS / GSAP coin-shower animation as a transparent, full-screen overlay.

## Requirements

- Node.js 18 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

## Project structure

```text
coin-shower-react/
├── public/
│   └── coin-shower/
│       └── index.html       # Original PixiJS coin animation
├── src/
│   ├── components/
│   │   └── CoinShower.jsx   # React iframe wrapper
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
└── vite.config.js
```

The original animation logic and embedded coin image are preserved. Click the golden pot image in the React page to start the shower; click it again to stop it. The pot artwork is stored at `public/images/gold-pot.png`. The PixiJS canvas background is made transparent so the React page remains visible. The iframe ignores pointer input so buttons and other page controls remain clickable.

PixiJS and GSAP are loaded from jsDelivr in the original animation HTML, so an internet connection is required when the animation runs.
=======
# coin-shower
>>>>>>> 01974d8adfa70950bae88a5e422b78c8b12135a1
