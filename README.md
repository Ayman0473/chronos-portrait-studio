# ⏳ Chronos: Historical Time Travel Portrait Studio

[![React 19](https://img.shields.io/badge/React-19.0.1-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-7.0-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4.3-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Recharts](https://img.shields.io/badge/Recharts-3.10-22b5bf?logo=d3.js&logoColor=white)](https://recharts.org/)
[![Gemini API](https://img.shields.io/badge/Google_Gemini-2.4.0-4285F4?logo=google&logoColor=white)](https://ai.google.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Tests Passing](https://img.shields.io/badge/Tests-23%20Passed-10b981?logo=node.js&logoColor=white)](https://nodejs.org/)

> **Step through the temporal rift.** Upload any portrait photo to be authentically transported across 3,300+ years of human civilization. Featuring multimodal facial analysis, identity-preserving historical synthesis, text-prompt modification, real-time quantum stability telemetry, and procedural Web Audio time-rift soundscapes.

---

## ✨ Key Features

### 1. 🧬 Multimodal Facial Biometrics Analysis
- **Identity Preservation**: Extracts key facial geometry, bone structure, eye morphology, expression nuance, and complexion tones.
- **Epoch Resonance Matching**: Recommends historical eras with high compatibility scores, authentic wardrobe suggestions, and period roles based on facial aesthetics.

### 2. 🏛️ 8 Documented Historical Eras
- **Ancient Egypt (1350 BCE)**: Amarna period, sheer pleated linen kalasiris, lapis lazuli and gold collars, papyrus textures.
- **Roman Republic (44 BCE)**: Forum Romanum, senatorial wool togas, Mediterranean naturalism, Corinthian colonnades.
- **Viking Age (870 CE)**: Vestfold fjords, homespun wool tunics, tortoise brooches, pine-torch hearth glow.
- **Renaissance Florence (1505 CE)**: Chiaroscuro & sfumato oil glazes, crimson velvet doublets, Arno workshop backdrops.
- **Feudal Japan (1640 CE)**: Early Edo Pax Tokugawa, silk kosode kimonos, Kyoto bamboo screens and paper lanterns.
- **Victorian London (1888 CE)**: Gaslit Thames fog, tailored wool frock coats, wet cobblestone reflections.
- **Roaring Twenties (1925 CE)**: Art Deco geometric beadwork, velvet speakeasy brass, incandescent high-contrast lighting.
- **Apollo Space Race (1969 CE)**: NASA Apollo mission suits, Houston telemetry consoles, vintage Kodachrome 64 grain.

### 3. 🧭 Chronological Distance & Flight Vector Axis
- Visual chronological vector displaying the exact chronological distance (up to 3,376 years) between origin epoch (2026 CE) and target coordinates.
- Interactive waypoints with real-time paradox flux indicators and historical era context notes.

### 4. 📊 Temporal Drift & Stability Meter (Recharts Circular Gauge)
- **Circular Progress Meter**: Procedural radial bar gauge built with Recharts (`RadialBarChart`, `PolarAngleAxis`, `RadialBar`).
- **Dynamic Decoherence Decay**: Calculates quantum continuum stability ($100\% \to 8\%$) based on the number of prompt iterations performed on a portrait.
- **Quantum Telemetry**: Tracks Quantum Flux Drag (GHz), Paradox Risk probability, and provides a chronological alteration chain with a "Stabilize Continuum" recalibration trigger.

### 5. 🪞 Dual Comparison: Interactive Split Slider & Side-by-Side
- **Interactive Split Slider**: Smooth drag wipe slider comparing original traveler reference with the historical synthesized portrait.
- **Side-by-Side Dual View**: Grid comparison across multiple archived records for rapid facial preservation inspection.

### 6. 🪄 Iterative Prompt Editor
- Apply text-guided adjustments to props, atmosphere, and lighting using natural language prompts (e.g. *"Add an ornate brass pocket watch"*, *"Change lighting to candlelit interior sfumato"*).
- Displays historical modification trail tracking each timeline adjustment.

### 7. 🔊 Procedural "Time Rift" Soundscapes (Zero External Audio Files)
- **100% Pure Web Audio API**: No MP3 or WAV dependencies.
- **Era-Specific Resonant Profiles**: Sacred 108 Hz Nilotic drone, 220 Hz Florentine harmonic fifth, 98 Hz Nordic timber hum, 293 Hz Apollo telemetry carrier.
- **Continuous Pitch Gliding**: Smooth frequency morphing when scrubbing timelines or selecting eras.
- **Studio Audio Toggles**: Dedicated controls in `SettingsModal` for sound FX, ambient rift drone, volume slider, and live acoustic telemetry.

### 8. 💾 Hall of Lifetimes Archive, 2K Export & Local Auto-Save
- **High-Resolution Export**: Download portraits as PNG, JPEG, or WebP with 1024px or 2048px (2K) upscaled rendering.
- **Temporal Voyager Passport / Visa**: Generate a printable/PDF historical travel document with official seals.
- **Auto-Save Engine**: Local browser sandbox (`localStorage`) persistence for seamless session restoration on page reload.

---

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| **Frontend Framework** | React 19, TypeScript, Vite 8 |
| **Styling & Design** | Tailwind CSS v4, Lucide Icons, Cinzel & JetBrains Mono Typography |
| **Data Visualization** | Recharts 3.10 (Circular Progress & Radial Charts) |
| **AI & Multimodal Models** | Google GenAI SDK (`@google/genai`), Gemini 3.8 Flash, Gemini Nano Banana 2.1 |
| **Audio Synthesis** | HTML5 Web Audio API (Multi-oscillator sub-bass, harmonic drones, and LFOs) |
| **Server Runtime** | Node.js, Express, TSX |
| **Testing** | Node.js Test Runner (`node:test`, `node:assert/strict`) |

---

## 🚀 Quick Start

### Prerequisites
- [Node.js](https://nodejs.org/) (version 20.x or higher recommended)
- [npm](https://www.npmjs.com/) (version 10.x or higher)
- A Google Gemini API Key ([Get one for free at Google AI Studio](https://aistudio.google.com/app/apikey))

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/chronos-temporal-studio.git
cd chronos-temporal-studio
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Copy the example environment file and insert your Gemini API key:
```bash
cp .env.example .env
```
Edit `.env`:
```env
GEMINI_API_KEY="AIzaSy..."
PORT=3000
```

### 4. Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📦 Available Scripts

| Script | Command | Purpose |
|---|---|---|
| **dev** | `npm run dev` | Starts Express server with Vite middleware on port 3000 |
| **build** | `npm run build` | Compiles TypeScript and builds optimized production bundles |
| **start** | `npm start` | Runs the compiled server for production deployments |
| **lint** | `npm run lint` | Runs `tsc --noEmit` to validate all TypeScript types |
| **test** | `npm test` | Runs the full automated test suite (23 test cases) |
| **preview** | `npm run preview` | Previews the production build locally |

---

## 🧪 Testing Suite

Chronos includes comprehensive unit tests validating core mathematical algorithms, procedural graphics, audio synthesis, and persistence logic:

```bash
npm test
```

### Tested Subsystems:
- ✅ `temporalDrift.test.ts`: Quantum stability decay curves, floor limits, and risk levels.
- ✅ `timeline.test.ts`: Temporal displacement distance, paradox risk formulas, and BCE/CE formatting.
- ✅ `audio.test.ts`: SoundEngine lifecycle, Web Audio synthesis safety, and era resonance frequencies.
- ✅ `exportImage.test.ts`: Canvas image rendering, resolution scaling (1K/2K), and filename formatting.
- ✅ `storage.test.ts`: localStorage auto-save, quota fallbacks, and audio setting state persistence.
- ✅ `historicalRenderer.test.ts`: Procedural SVG historical portrait generator and prop overlays.

---

## 📡 API Endpoints

The Express server (`server.ts`) handles Gemini API proxying server-side:

- `POST /api/analyze-portrait`: Submits base64 portrait to Gemini for biometric facial feature breakdown and historical era recommendations.
- `POST /api/generate-travel`: Synthesizes a new historical portrait for the chosen epoch while preserving facial likeness and applying period art styles.
- `POST /api/edit-travel`: Applies text-guided prompt modifications to the generated portrait.

---

## 📂 Project Structure

```text
chronos-temporal-studio/
├── .env.example              # Environment variables template
├── .gitignore                # Production & build ignore rules
├── index.html                # Entry point with Cinzel & JetBrains fonts
├── LICENSE                   # MIT License
├── package.json              # Project dependencies & scripts
├── server.ts                 # Express proxy server with Vite middleware
├── tsconfig.json             # TypeScript configuration
├── vite.config.ts            # Vite & Tailwind CSS plugins
└── src/
    ├── App.tsx               # Main Chronos application orchestrator
    ├── main.tsx              # React entry point
    ├── index.css             # Tailwind v4 directives & custom themes
    ├── components/
    │   ├── AnalysisPanel.tsx           # Biometric facial dossier & era match
    │   ├── EraSelector.tsx             # Epoch picker & timeline scrubber
    │   ├── GuideModal.tsx              # Chronos user manual & temporal lore
    │   ├── Header.tsx                  # Top navigation, status & audio toggle
    │   ├── PassportModal.tsx           # Printable Temporal Voyager Visa
    │   ├── PromptEditor.tsx            # Text-guided image iteration
    │   ├── SettingsModal.tsx           # Auto-save & Ambient Sound controls
    │   ├── TemporalDistanceTimeline.tsx# Distance flight vector & waypoints
    │   ├── TemporalDriftMeter.tsx      # Recharts Circular Stability Progress
    │   ├── TimeTravelCanvas.tsx        # Split slider observation rift & export
    │   ├── TimelineComparisonCard.tsx  # Dual / Split record card
    │   ├── TimelineGallery.tsx         # Hall of Lifetimes archive
    │   └── TravelerUpload.tsx          # Portrait upload & sample picker
    ├── data/
    │   ├── eras.ts                     # Historical eras catalog (8 eras)
    │   └── samplePortraits.ts          # Sample traveler portraits
    ├── types/
    │   └── chronos.ts                  # TypeScript interfaces & types
    └── utils/
        ├── audio.ts                    # Procedural Web Audio time-rift synthesizer
        ├── audio.test.ts               # Audio tests
        ├── exportImage.ts              # High-res image download & canvas upscaler
        ├── exportImage.test.ts         # Export tests
        ├── historicalRenderer.ts       # Procedural SVG historical graphics
        ├── historicalRenderer.test.ts  # Renderer tests
        ├── storage.ts                  # localStorage persistence
        ├── storage.test.ts             # Storage tests
        ├── timeline.ts                 # Displacement & paradox calculations
        ├── timeline.test.ts            # Timeline tests
        ├── temporalDrift.ts            # Temporal stability calculations
        └── temporalDrift.test.ts       # Stability tests
```

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
