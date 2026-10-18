import type { HistoricalEra } from '../types/chronos.ts';

interface RenderOptions {
  era: HistoricalEra;
  customPrompt?: string;
  styleMode?: string;
  editInstruction?: string;
}

export function generateProceduralHistoricalPortrait(options: RenderOptions): string {
  const { era, customPrompt = '', styleMode = 'photorealistic', editInstruction = '' } = options;

  // Era-specific colors, garments, and architectural background
  const eraThemes: Record<string, {
    bgGradient: [string, string, string];
    garmentColor: string;
    garmentHighlight: string;
    collarColor: string;
    backdropSvg: string;
    lightingOverlay: string;
    roleBadge: string;
  }> = {
    'ancient-egypt': {
      bgGradient: ['#451a03', '#1e1b4b', '#0f0c05'],
      garmentColor: '#fef08a',
      garmentHighlight: '#d97706',
      collarColor: '#2563eb',
      backdropSvg: `
        <!-- Papyrus columns and Nile sunset -->
        <rect x="50" y="40" width="60" height="360" fill="#78350f" opacity="0.4" rx="4"/>
        <rect x="490" y="40" width="60" height="360" fill="#78350f" opacity="0.4" rx="4"/>
        <circle cx="300" cy="140" r="50" fill="#fbbf24" opacity="0.3"/>
        <path d="M 0 340 Q 300 310 600 340 L 600 400 L 0 400 Z" fill="#b45309" opacity="0.3"/>
      `,
      lightingOverlay: '<circle cx="300" cy="200" r="280" fill="none" stroke="#f59e0b" stroke-width="1.5" opacity="0.2"/>',
      roleBadge: 'Amarna Royal Scribe'
    },
    'ancient-rome': {
      bgGradient: ['#3f1d1d', '#1e1e24', '#0c0a09'],
      garmentColor: '#f8fafc',
      garmentHighlight: '#991b1b',
      collarColor: '#dc2626',
      backdropSvg: `
        <!-- Roman Forum Corinthian Colonnade -->
        <rect x="70" y="50" width="40" height="350" fill="#e2e8f0" opacity="0.3" rx="2"/>
        <rect x="140" y="60" width="40" height="340" fill="#cbd5e1" opacity="0.25" rx="2"/>
        <rect x="430" y="60" width="40" height="340" fill="#cbd5e1" opacity="0.25" rx="2"/>
        <rect x="500" y="50" width="40" height="350" fill="#e2e8f0" opacity="0.3" rx="2"/>
        <path d="M 50 50 L 550 50 L 530 80 L 70 80 Z" fill="#94a3b8" opacity="0.35"/>
      `,
      lightingOverlay: '<rect width="600" height="600" fill="#ea580c" opacity="0.05"/>',
      roleBadge: 'Roman Senatorial Tribune'
    },
    'viking-age': {
      bgGradient: ['#0f172a', '#1e293b', '#090d16'],
      garmentColor: '#334155',
      garmentHighlight: '#0284c7',
      collarColor: '#94a3b8',
      backdropSvg: `
        <!-- Misty fjord & longhouse beams -->
        <path d="M 0 250 Q 200 180 400 240 Q 500 200 600 250 L 600 400 L 0 400 Z" fill="#1e293b" opacity="0.7"/>
        <path d="M 120 180 L 160 400 M 480 180 L 440 400" stroke="#78350f" stroke-width="8" opacity="0.4"/>
        <path d="M 50 320 Q 150 280 250 320 L 200 340 Z" fill="#0f172a" opacity="0.6"/>
      `,
      lightingOverlay: '<circle cx="300" cy="300" r="260" fill="none" stroke="#38bdf8" stroke-width="1.5" opacity="0.2" stroke-dasharray="10 15"/>',
      roleBadge: 'Norse Skald Navigator'
    },
    'renaissance-florence': {
      bgGradient: ['#2a1810', '#180e09', '#080503'],
      garmentColor: '#7f1d1d',
      garmentHighlight: '#b45309',
      collarColor: '#fef08a',
      backdropSvg: `
        <!-- Renaissance studio window overlooking Florence -->
        <rect x="360" y="70" width="180" height="260" rx="6" fill="#1c2538"/>
        <path d="M 360 250 Q 420 200 480 230 Q 520 210 540 250 L 540 330 L 360 330 Z" fill="#0f172a" opacity="0.8"/>
        <circle cx="480" cy="130" r="24" fill="#fef08a" opacity="0.3"/>
        <rect x="355" y="65" width="190" height="270" rx="8" fill="none" stroke="#78350f" stroke-width="5"/>
      `,
      lightingOverlay: '<circle cx="300" cy="300" r="280" fill="none" stroke="#d97706" stroke-width="1" opacity="0.15" stroke-dasharray="15 20"/>',
      roleBadge: 'Medici Court Polymath'
    },
    'feudal-japan': {
      bgGradient: ['#1e1b4b', '#0f172a', '#050811'],
      garmentColor: '#1e3a8a',
      garmentHighlight: '#6366f1',
      collarColor: '#ffffff',
      backdropSvg: `
        <!-- Kyoto sliding shoji screen & lanterns -->
        <rect x="60" y="60" width="480" height="320" fill="none" stroke="#78350f" stroke-width="4" opacity="0.5"/>
        <line x1="60" y1="160" x2="540" y2="160" stroke="#78350f" stroke-width="2" opacity="0.4"/>
        <line x1="60" y1="260" x2="540" y2="260" stroke="#78350f" stroke-width="2" opacity="0.4"/>
        <line x1="200" y1="60" x2="200" y2="380" stroke="#78350f" stroke-width="2" opacity="0.4"/>
        <line x1="400" y1="60" x2="400" y2="380" stroke="#78350f" stroke-width="2" opacity="0.4"/>
        <circle cx="130" cy="120" r="22" fill="#f59e0b" opacity="0.6"/>
      `,
      lightingOverlay: '<rect width="600" height="600" fill="#4f46e5" opacity="0.04"/>',
      roleBadge: 'Edo Tea Master'
    },
    'victorian-london': {
      bgGradient: ['#1c1917', '#0f172a', '#050505'],
      garmentColor: '#18181b',
      garmentHighlight: '#3f3f46',
      collarColor: '#f4f4f5',
      backdropSvg: `
        <!-- Gaslit Victorian cobblestone alley & Thames fog -->
        <path d="M 460 100 L 480 80 L 500 100 L 485 110 L 485 360 L 475 360 L 475 110 Z" fill="#44403c"/>
        <circle cx="480" cy="95" r="18" fill="#fbbf24" opacity="0.7"/>
        <circle cx="480" cy="95" r="35" fill="#f59e0b" opacity="0.2"/>
        <path d="M 0 350 L 600 350 L 560 400 L 40 400 Z" fill="#292524" opacity="0.6"/>
      `,
      lightingOverlay: '<circle cx="300" cy="300" r="280" fill="none" stroke="#78716c" stroke-width="2" opacity="0.3"/>',
      roleBadge: 'Royal Geographic Fellow'
    },
    'roaring-twenties': {
      bgGradient: ['#291804', '#17100b', '#070503'],
      garmentColor: '#18181b',
      garmentHighlight: '#f59e0b',
      collarColor: '#fef08a',
      backdropSvg: `
        <!-- Harlem Speakeasy Art Deco geometry -->
        <path d="M 100 400 L 300 150 L 500 400 Z" fill="none" stroke="#d97706" stroke-width="2" opacity="0.2"/>
        <path d="M 160 400 L 300 220 L 440 400 Z" fill="none" stroke="#d97706" stroke-width="2" opacity="0.2"/>
        <circle cx="300" cy="180" r="80" fill="none" stroke="#fbbf24" stroke-width="1.5" opacity="0.25"/>
      `,
      lightingOverlay: '<rect width="600" height="600" fill="#f59e0b" opacity="0.05"/>',
      roleBadge: 'Harlem Jazz Virtuoso'
    },
    'apollo-space-race': {
      bgGradient: ['#022c22', '#064e3b', '#021812'],
      garmentColor: '#f8fafc',
      garmentHighlight: '#047857',
      collarColor: '#0f172a',
      backdropSvg: `
        <!-- NASA Mission Control consoles & CRT monitors -->
        <rect x="60" y="160" width="140" height="110" rx="8" fill="#064e3b" opacity="0.5"/>
        <rect x="70" y="170" width="120" height="90" rx="4" fill="#022c22"/>
        <circle cx="130" cy="215" r="28" fill="none" stroke="#34d399" stroke-width="2"/>
        <line x1="80" y1="215" x2="180" y2="215" stroke="#34d399" stroke-width="1" opacity="0.6"/>
        <rect x="400" y="160" width="140" height="110" rx="8" fill="#064e3b" opacity="0.5"/>
        <rect x="410" y="170" width="120" height="90" rx="4" fill="#022c22"/>
        <path d="M 420 220 L 450 190 L 480 230 L 520 185" fill="none" stroke="#34d399" stroke-width="2"/>
      `,
      lightingOverlay: '<rect width="600" height="600" fill="#10b981" opacity="0.03"/>',
      roleBadge: 'Apollo Guidance Engineer'
    }
  };

  const theme = eraThemes[era.id] || eraThemes['renaissance-florence'];

  // Check custom prompt or edit instructions for dynamic prop overlays
  const combinedText = `${customPrompt} ${editInstruction}`.toLowerCase();
  let extraPropsSvg = '';

  if (combinedText.includes('watch') || combinedText.includes('pocket')) {
    extraPropsSvg += `
      <!-- Pocket Watch with gold chain -->
      <path d="M 270 450 Q 300 480 330 450" fill="none" stroke="#fbbf24" stroke-width="4"/>
      <circle cx="330" cy="455" r="14" fill="#d97706" stroke="#fef08a" stroke-width="2"/>
      <circle cx="330" cy="455" r="10" fill="#f8fafc"/>
      <line x1="330" y1="455" x2="330" y2="448" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="330" y1="455" x2="335" y2="455" stroke="#1e293b" stroke-width="1.5"/>
    `;
  }

  if (combinedText.includes('rain') || combinedText.includes('weather')) {
    extraPropsSvg += `
      <!-- Rain & wet reflections -->
      <line x1="100" y1="40" x2="80" y2="120" stroke="#93c5fd" stroke-width="1" opacity="0.4"/>
      <line x1="220" y1="30" x2="200" y2="110" stroke="#93c5fd" stroke-width="1" opacity="0.4"/>
      <line x1="380" y1="50" x2="360" y2="130" stroke="#93c5fd" stroke-width="1" opacity="0.4"/>
      <line x1="500" y1="35" x2="480" y2="115" stroke="#93c5fd" stroke-width="1" opacity="0.4"/>
    `;
  }

  if (combinedText.includes('hawk') || combinedText.includes('falcon') || combinedText.includes('pet')) {
    extraPropsSvg += `
      <!-- Perched Falcon on Shoulder -->
      <g transform="translate(140, 360)">
        <ellipse cx="20" cy="20" rx="16" ry="24" fill="#451a03"/>
        <circle cx="20" cy="0" r="10" fill="#78350f"/>
        <polygon points="12,0 8,4 12,6" fill="#fbbf24"/>
        <circle cx="18" cy="-2" r="2.5" fill="#fef08a"/>
        <circle cx="18" cy="-2" r="1" fill="#000000"/>
        <path d="M 28 15 Q 45 35 35 55 L 20 40 Z" fill="#292524"/>
      </g>
    `;
  }

  if (combinedText.includes('astrolabe') || combinedText.includes('telescope') || combinedText.includes('instrument')) {
    extraPropsSvg += `
      <!-- Antique Brass Astrolabe -->
      <g transform="translate(360, 420)">
        <circle cx="30" cy="30" r="26" fill="#b45309" stroke="#fbbf24" stroke-width="3"/>
        <circle cx="30" cy="30" r="18" fill="none" stroke="#fef08a" stroke-width="1.5" stroke-dasharray="4 4"/>
        <line x1="30" y1="6" x2="30" y2="54" stroke="#fbbf24" stroke-width="2"/>
        <line x1="6" y1="30" x2="54" y2="30" stroke="#fbbf24" stroke-width="2"/>
        <circle cx="30" cy="30" r="4" fill="#fef08a"/>
      </g>
    `;
  }

  const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="600" height="600">
    <defs>
      <radialGradient id="vignette_${era.id}" cx="50%" cy="50%" r="70%">
        <stop offset="30%" stop-color="${theme.bgGradient[0]}"/>
        <stop offset="85%" stop-color="${theme.bgGradient[1]}"/>
        <stop offset="100%" stop-color="${theme.bgGradient[2]}"/>
      </radialGradient>
      <linearGradient id="robe_${era.id}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${theme.garmentHighlight}"/>
        <stop offset="50%" stop-color="${theme.garmentColor}"/>
        <stop offset="100%" stop-color="#09090b"/>
      </linearGradient>
      <linearGradient id="collar_${era.id}" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="${theme.collarColor}"/>
        <stop offset="50%" stop-color="#fef08a"/>
        <stop offset="100%" stop-color="${theme.collarColor}"/>
      </linearGradient>
      <filter id="filmGrain">
        <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch"/>
        <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.04 0"/>
        <feComposite operator="in" in2="SourceGraphic"/>
      </filter>
    </defs>

    <!-- Background Vignette -->
    <rect width="600" height="600" fill="url(#vignette_${era.id})"/>

    <!-- Architectural & Environmental Backdrop -->
    ${theme.backdropSvg}

    <!-- Historical Subject Garments -->
    <path d="M 110 600 C 110 430 190 390 300 390 C 410 390 490 430 490 600 Z" fill="url(#robe_${era.id})"/>
    <path d="M 220 390 L 300 480 L 380 390 Z" fill="#f8fafc" opacity="0.9"/>
    <path d="M 260 400 L 300 510 L 340 400 Z" fill="url(#collar_${era.id})"/>

    <!-- Neck -->
    <rect x="260" y="300" width="80" height="110" fill="#ea580c" rx="14" opacity="0.9"/>

    <!-- Head & Face -->
    <ellipse cx="300" cy="245" rx="92" ry="118" fill="#ea580c"/>
    <ellipse cx="286" cy="232" rx="74" ry="94" fill="#fdba74" opacity="0.88"/>

    <!-- Hair tailored to era -->
    <path d="M 198 235 C 190 115 410 115 402 235 C 402 175 370 135 300 135 C 230 135 198 175 198 235 Z" fill="#1c1917"/>

    <!-- Eyebrows -->
    <path d="M 235 205 Q 265 198 280 205" stroke="#1c1917" stroke-width="4.5" stroke-linecap="round" fill="none"/>
    <path d="M 320 205 Q 335 198 365 205" stroke="#1c1917" stroke-width="4.5" stroke-linecap="round" fill="none"/>

    <!-- Eyes matching reference gaze -->
    <ellipse cx="255" cy="225" rx="13" ry="9" fill="#ffffff"/>
    <circle cx="256" cy="225" r="5.5" fill="#1e293b"/>
    <circle cx="258" cy="223" r="1.8" fill="#ffffff"/>
    <ellipse cx="345" cy="225" rx="13" ry="9" fill="#ffffff"/>
    <circle cx="344" cy="225" r="5.5" fill="#1e293b"/>
    <circle cx="346" cy="223" r="1.8" fill="#ffffff"/>

    <!-- Sculpted Nose -->
    <path d="M 300 215 L 293 265 L 307 265" stroke="#9a3412" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>

    <!-- Expression / Lips -->
    <path d="M 276 304 Q 300 312 324 304" stroke="#7f1d1d" stroke-width="3.5" stroke-linecap="round" fill="none"/>

    <!-- Custom Prop Overlays -->
    ${extraPropsSvg}

    <!-- Lighting & Texture Atmosphere -->
    ${theme.lightingOverlay}

    <!-- Era Stamp Watermark -->
    <rect x="20" y="20" width="130" height="28" rx="6" fill="#000000" opacity="0.6"/>
    <text x="30" y="38" fill="#f59e0b" font-family="monospace" font-size="11" font-weight="bold">${era.displayYear}</text>
    <text x="85" y="38" fill="#e2e8f0" font-family="monospace" font-size="11">${era.id.slice(0, 7)}</text>
  </svg>`;

  return `data:image/svg+xml;base64,${btoa(svgContent)}`;
}
