export interface SamplePortrait {
  id: string;
  name: string;
  persona: string;
  imageDataUri: string;
  quickDescription: string;
}

// Crisp, stylized SVG portraits converted to base64 Data URIs
const traveler1Svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400">
  <defs>
    <linearGradient id="bg1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1e293b"/>
      <stop offset="100%" stop-color="#0f172a"/>
    </linearGradient>
    <linearGradient id="skin1" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#fdba74"/>
      <stop offset="100%" stop-color="#ea580c"/>
    </linearGradient>
    <linearGradient id="hair1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#451a03"/>
      <stop offset="100%" stop-color="#1c1917"/>
    </linearGradient>
  </defs>
  <rect width="400" height="400" fill="url(#bg1)"/>
  <circle cx="200" cy="200" r="180" fill="none" stroke="#d97706" stroke-width="2" stroke-opacity="0.3"/>
  <!-- Torso & modern jacket -->
  <path d="M 90 400 C 90 310 140 280 200 280 C 260 280 310 310 310 400 Z" fill="#334155"/>
  <path d="M 160 280 L 200 340 L 240 280 Z" fill="#f8fafc"/>
  <path d="M 180 295 L 200 370 L 220 295 Z" fill="#d97706"/>
  <!-- Neck -->
  <rect x="175" y="220" width="50" height="70" fill="url(#skin1)" rx="10"/>
  <!-- Head & Face -->
  <ellipse cx="200" cy="180" rx="65" ry="80" fill="url(#skin1)"/>
  <!-- Hair -->
  <path d="M 130 170 C 130 90 270 90 270 170 C 270 140 250 110 200 110 C 150 110 130 140 130 170 Z" fill="url(#hair1)"/>
  <path d="M 135 160 C 130 130 170 120 200 120 C 230 120 270 130 265 160 C 250 135 220 130 200 130 C 175 130 150 135 135 160 Z" fill="#292524"/>
  <!-- Eyebrows -->
  <path d="M 155 155 Q 175 150 185 155" stroke="#1c1917" stroke-width="4" stroke-linecap="round" fill="none"/>
  <path d="M 215 155 Q 225 150 245 155" stroke="#1c1917" stroke-width="4" stroke-linecap="round" fill="none"/>
  <!-- Eyes -->
  <ellipse cx="170" cy="170" rx="9" ry="6" fill="#ffffff"/>
  <circle cx="170" cy="170" r="4" fill="#1e293b"/>
  <ellipse cx="230" cy="170" rx="9" ry="6" fill="#ffffff"/>
  <circle cx="230" cy="170" r="4" fill="#1e293b"/>
  <!-- Nose -->
  <path d="M 200 165 L 196 195 L 206 195" stroke="#c2410c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  <!-- Lips -->
  <path d="M 185 220 Q 200 226 215 220" stroke="#9a3412" stroke-width="3" stroke-linecap="round" fill="none"/>
  <!-- Light ambient rim -->
  <circle cx="200" cy="180" r="95" fill="none" stroke="#fbbf24" stroke-width="1.5" stroke-dasharray="8 6" opacity="0.6"/>
</svg>`;

const traveler2Svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400">
  <defs>
    <linearGradient id="bg2" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1e1b4b"/>
      <stop offset="100%" stop-color="#0f172a"/>
    </linearGradient>
    <linearGradient id="skin2" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#fed7aa"/>
      <stop offset="100%" stop-color="#fb923c"/>
    </linearGradient>
    <linearGradient id="hair2" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#d97706"/>
      <stop offset="100%" stop-color="#78350f"/>
    </linearGradient>
  </defs>
  <rect width="400" height="400" fill="url(#bg2)"/>
  <circle cx="200" cy="200" r="180" fill="none" stroke="#6366f1" stroke-width="2" stroke-opacity="0.3"/>
  <!-- Torso & turtleneck -->
  <path d="M 85 400 C 85 305 135 275 200 275 C 265 275 315 305 315 400 Z" fill="#1e293b"/>
  <!-- Neck -->
  <rect x="175" y="215" width="50" height="70" fill="url(#skin2)" rx="10"/>
  <!-- Head & Face -->
  <ellipse cx="200" cy="175" rx="62" ry="78" fill="url(#skin2)"/>
  <!-- Hair Long Flowing -->
  <path d="M 130 170 C 120 100 280 100 270 170 C 285 240 260 270 250 290 C 235 230 250 170 240 140 C 210 115 170 115 155 140 C 145 175 160 230 145 290 C 135 270 115 240 130 170 Z" fill="url(#hair2)"/>
  <!-- Eyebrows -->
  <path d="M 160 152 Q 175 148 185 152" stroke="#78350f" stroke-width="3.5" stroke-linecap="round" fill="none"/>
  <path d="M 215 152 Q 225 148 240 152" stroke="#78350f" stroke-width="3.5" stroke-linecap="round" fill="none"/>
  <!-- Eyes -->
  <ellipse cx="172" cy="165" rx="8" ry="5.5" fill="#ffffff"/>
  <circle cx="172" cy="165" r="4" fill="#047857"/>
  <ellipse cx="228" cy="165" rx="8" ry="5.5" fill="#ffffff"/>
  <circle cx="228" cy="165" r="4" fill="#047857"/>
  <!-- Nose -->
  <path d="M 200 160 L 197 188 L 205 188" stroke="#ea580c" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  <!-- Lips -->
  <path d="M 188 214 Q 200 220 212 214" stroke="#c2410c" stroke-width="3" stroke-linecap="round" fill="none"/>
  <!-- Temporal circuit circle -->
  <circle cx="200" cy="175" r="95" fill="none" stroke="#818cf8" stroke-width="1.5" stroke-dasharray="10 8" opacity="0.6"/>
</svg>`;

const traveler3Svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400">
  <defs>
    <linearGradient id="bg3" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#14532d"/>
      <stop offset="100%" stop-color="#022c22"/>
    </linearGradient>
    <linearGradient id="skin3" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#a16207"/>
      <stop offset="100%" stop-color="#713f12"/>
    </linearGradient>
    <linearGradient id="hair3" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#18181b"/>
      <stop offset="100%" stop-color="#09090b"/>
    </linearGradient>
  </defs>
  <rect width="400" height="400" fill="url(#bg3)"/>
  <circle cx="200" cy="200" r="180" fill="none" stroke="#10b981" stroke-width="2" stroke-opacity="0.3"/>
  <!-- Torso & coat -->
  <path d="M 90 400 C 90 310 140 280 200 280 C 260 280 310 310 310 400 Z" fill="#27272a"/>
  <!-- Collar -->
  <path d="M 160 280 L 200 320 L 240 280 Z" fill="#d4d4d8"/>
  <!-- Neck -->
  <rect x="175" y="215" width="50" height="70" fill="url(#skin3)" rx="10"/>
  <!-- Head & Face -->
  <ellipse cx="200" cy="175" rx="66" ry="80" fill="url(#skin3)"/>
  <!-- Hair Buzz/Short Waves -->
  <path d="M 134 165 C 130 95 270 95 266 165 C 260 135 240 110 200 110 C 160 110 140 135 134 165 Z" fill="url(#hair3)"/>
  <!-- Eyebrows -->
  <path d="M 155 152 Q 175 148 185 152" stroke="#09090b" stroke-width="4" stroke-linecap="round" fill="none"/>
  <path d="M 215 152 Q 225 148 245 152" stroke="#09090b" stroke-width="4" stroke-linecap="round" fill="none"/>
  <!-- Eyes -->
  <ellipse cx="170" cy="165" rx="8" ry="6" fill="#ffffff"/>
  <circle cx="170" cy="165" r="4.5" fill="#451a03"/>
  <ellipse cx="230" cy="165" rx="8" ry="6" fill="#ffffff"/>
  <circle cx="230" cy="165" r="4.5" fill="#451a03"/>
  <!-- Glasses -->
  <rect x="156" y="154" width="28" height="22" rx="5" fill="none" stroke="#f59e0b" stroke-width="2.5"/>
  <rect x="216" y="154" width="28" height="22" rx="5" fill="none" stroke="#f59e0b" stroke-width="2.5"/>
  <line x1="184" y1="164" x2="216" y2="164" stroke="#f59e0b" stroke-width="2.5"/>
  <!-- Nose -->
  <path d="M 200 162 L 195 192 L 205 192" stroke="#542e0a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  <!-- Beard / Goatee & Lips -->
  <path d="M 186 216 Q 200 222 214 216" stroke="#451a03" stroke-width="3" stroke-linecap="round" fill="none"/>
  <path d="M 180 230 C 185 255 215 255 220 230" stroke="#18181b" stroke-width="4" stroke-linecap="round" fill="none"/>
  <!-- Rings -->
  <circle cx="200" cy="175" r="95" fill="none" stroke="#34d399" stroke-width="1.5" stroke-dasharray="12 6" opacity="0.6"/>
</svg>`;

export const SAMPLE_PORTRAITS: SamplePortrait[] = [
  {
    id: 'traveler-alex',
    name: 'Elena Vance',
    persona: 'The Modern Explorer',
    quickDescription: 'Warm complexion, dark hair, confident gaze. Exceptional match with Renaissance & Ancient Egypt.',
    imageDataUri: `data:image/svg+xml;base64,${btoa(traveler1Svg)}`
  },
  {
    id: 'traveler-maya',
    name: 'Soren Lindqvist',
    persona: 'The Northern Scholar',
    quickDescription: 'Auburn flowing hair, emerald eyes, contemplative expression. High affinity for Viking Age & Victorian London.',
    imageDataUri: `data:image/svg+xml;base64,${btoa(traveler2Svg)}`
  },
  {
    id: 'traveler-marcus',
    name: 'Dr. Marcus Cole',
    persona: 'The Chronos Engineer',
    quickDescription: 'Sculpted beard, wireframe glasses, focused demeanor. Perfect resonance for 1969 Apollo & 1920s Harlem.',
    imageDataUri: `data:image/svg+xml;base64,${btoa(traveler3Svg)}`
  }
];
