import type { HistoricalEra } from '../types/chronos.ts';

export const HISTORICAL_ERAS: HistoricalEra[] = [
  {
    id: 'ancient-egypt',
    name: 'Ancient Egypt',
    tagline: 'Amarna Kingdom on the banks of the sacred Nile',
    year: -1350,
    displayYear: '1350 BCE',
    location: 'Thebes & Akhetaten, Nile Valley',
    artStyle: 'Egyptian temple fresco & gold leaf illumination',
    photoMedium: 'Warm golden sunlight, papyrus texture, ancient limestone relief patina',
    keyElements: [
      'Pleated linen shendyt/kalasiris',
      'Broad collar necklace of turquoise, lapis lazuli, and beaten gold',
      'Kohl-rimmed eyes and braided headdress or natural hair',
      'Hieroglyphic stone pillars & blooming lotus blossoms in background'
    ],
    suggestedRoles: ['Royal Vizier', 'High Priestess of Isis', 'Master Temple Architect', 'Papyrus Scribe'],
    samplePromptModifier: 'attired in regal pleated Egyptian linen kalasiris with an elaborate gold and lapis lazuli collar, subtle kohl lining, standing beside carved limestone temple columns overlooking the Nile at sunset',
    ambientTone: 'mystical golden amber',
    accentColor: '#d97706',
    description: 'The golden age of Pharaohs, monumental limestone temples, and eternal solar mysteries beside the life-giving Nile.',
    iconName: 'Sun'
  },
  {
    id: 'ancient-rome',
    name: 'Roman Republic',
    tagline: 'The marble heart of the Forum Romanum',
    year: -44,
    displayYear: '44 BCE',
    location: 'Forum Romanum, Rome',
    artStyle: 'Classical Roman marble bust realism & warm Mediterranean naturalism',
    photoMedium: 'Sun-drenched marble colonnade lighting, rich olive tones, linen drape textures',
    keyElements: [
      'Voluminous wool toga with crimson or purple senatorial border',
      'Bronze or gold bulla amulet and signet ring',
      'Classical Roman architectural backdrop of the Curia and Saturn Temple',
      'Warm Roman afternoon light casting crisp marble shadows'
    ],
    suggestedRoles: ['Senatorial Tribune', 'Vestal Scholar', 'Philosopher Orator', 'Legionary Legate'],
    samplePromptModifier: 'draped in an authentic Roman wool toga with tyrian purple stripe, standing in the marble portico of the Roman Forum under bright Mediterranean sunlight, flanked by fluted Corinthian columns',
    ambientTone: 'warm terracotta marble',
    accentColor: '#dc2626',
    description: 'An era of intense political discourse, majestic marble architecture, and philosophical debate in the capital of the ancient world.',
    iconName: 'Landmark'
  },
  {
    id: 'viking-age',
    name: 'Viking Age',
    tagline: 'Misty fjords and crackling longhouse hearths',
    year: 870,
    displayYear: '870 CE',
    location: 'Vestfold, Norway & Hedeby',
    artStyle: 'Raw Norse atmospheric realism, earthy wool and weathered timber textures',
    photoMedium: 'Soft fjord mist, flickering pine-torch firelight, rich wool and leather weaves',
    keyElements: [
      'Heavy homespun woolen tunic with intricate tablet-woven trim',
      'Tortoise brooches, silver ring pins, and sheepskin mantle',
      'Carved wooden dragon-headed ship timber and runic carvings',
      'Subtle braided hair and wind-chapped natural warmth'
    ],
    suggestedRoles: ['Jarl Envoy', 'Rune Singer & Skald', 'Shipwright Navigator', 'Shield Sentinel'],
    samplePromptModifier: 'clothed in heavy homespun Nordic wool tunic lined with soft shearling, adorned with a silver brooch, standing on a wooden pier beside misty fjord waters and Viking longships at dawn',
    ambientTone: 'cool slate and ember',
    accentColor: '#0ea5e9',
    description: 'Harsh northern beauty, sea expeditions across uncharted oceans, and intimate hearthside gatherings inside timber longhouses.',
    iconName: 'Compass'
  },
  {
    id: 'renaissance-florence',
    name: 'Renaissance Florence',
    tagline: 'The vibrant heart of the Italian Quattrocento',
    year: 1505,
    displayYear: '1505 CE',
    location: 'Florence, Republic of Florence',
    artStyle: 'High Renaissance oil on wood panel, Leonardo-esque sfumato glazing',
    photoMedium: 'Dramatic chiaroscuro window lighting, layered oil glazes, rich cracked craquelure lacquer',
    keyElements: [
      'Tailored silk velvet doublet or brocade gown with slashed sleeves',
      'Delicate pleated linen camicia and embroidered collar',
      'Florentine palazzo studio with parchment sketches, armillary sphere, and oil pigments',
      'Soft diffused northern window light gently illuminating facial contours'
    ],
    suggestedRoles: ['Medici Court Polymath', 'Master Portrait Painter', 'Botanical Alchemist', 'Patron of the Arts'],
    samplePromptModifier: 'wearing luxurious dark crimson velvet doublet with white linen ruffled cuffs, standing in an Italian Renaissance painter studio surrounded by easels, globes, and Florence skyline in sfumato lighting',
    ambientTone: 'deep sepia and crimson',
    accentColor: '#b45309',
    description: 'The triumph of humanism, anatomical inquiry, and artistic mastery under the patronage of the Medici in Florence.',
    iconName: 'Palette'
  },
  {
    id: 'feudal-japan',
    name: 'Edo Period Kyoto',
    tagline: 'Cherry blossoms and lantern-lit stone alleys of Gion',
    year: 1650,
    displayYear: '1650 CE',
    location: 'Kyoto, Tokugawa Shogunate',
    artStyle: 'Edo period woodblock ukiyo-e naturalism & Japanese ink wash atmosphere',
    photoMedium: 'Soft paper lantern glow, cedar wood patina, rain-damp flagstones',
    keyElements: [
      'Layered hand-dyed silk kimono with traditional obi sash or haori jacket',
      'Polished cedar and tatami interior with sliding shoji screens',
      'Courtyard garden with mossy stone lantern and rain-kissed bamboo',
      'Graceful natural posture and serene candlelit ambience'
    ],
    suggestedRoles: ['Tea Ceremony Master', 'Edo Scholar', 'Gion Arts Companion', 'Kabuki Dramatist'],
    samplePromptModifier: 'wearing an indigo dyed silk kimono with subtle family crest pattern, holding a wooden fan, inside a traditional Kyoto teahouse overlooking a rainy Zen rock garden with warm paper lanterns',
    ambientTone: 'subtle cedar and indigo',
    accentColor: '#4f46e5',
    description: 'Centuries of unbroken peace, thriving urban culture, refined tea aesthetics, and secluded bamboo courtyards.',
    iconName: 'Sparkles'
  },
  {
    id: 'victorian-london',
    name: 'Victorian London',
    tagline: 'Gaslit cobblestones and Thames river fog',
    year: 1888,
    displayYear: '1888 CE',
    location: 'London, British Empire',
    artStyle: 'Early silver gelatin & wet-collodion plate photograph aesthetic',
    photoMedium: 'Atmospheric charcoal shadows, authentic monochrome or sepia daguerreotype patina, lens vignette',
    keyElements: [
      'Tailored wool frock coat or high-neck silk bustle dress with lace collar',
      'Brass pocket watch chain, leather gloves, and walking cane or parasol',
      'Hansom cabs, wrought-iron streetlamps, and misty cobblestone streets',
      'Moody gas lamp illumination cutting through London fog'
    ],
    suggestedRoles: ['Royal Geographical Society Fellow', 'Fleet Street Investigative Journalist', 'Baker Street Detective', 'Industrial Inventor'],
    samplePromptModifier: 'wearing a Victorian tailored wool frock coat with silk cravat and silver watch chain, standing beneath a glowing wrought-iron gas streetlamp on a wet cobblestone London alley enveloped in Thames fog',
    ambientTone: 'gaslamp amber and charcoal',
    accentColor: '#78716c',
    description: 'The height of the steam age, gothic mystery, intellectual salons, and gaslit streets along the Victorian Thames.',
    iconName: 'Flame'
  },
  {
    id: 'roaring-twenties',
    name: 'Roaring Twenties',
    tagline: 'Art Deco glamour and midnight speakeasy jazz',
    year: 1925,
    displayYear: '1925 CE',
    location: 'Harlem & Montparnasse, Paris',
    artStyle: '1920s vintage monochrome photograph with soft silver grain and glow',
    photoMedium: 'High-contrast studio lighting, nitrate film grain, soft-focus portrait lens',
    keyElements: [
      'Art Deco beaded fringe flapper dress with headpiece OR pinstripe three-piece suit with fedora',
      'Cocktail glass, brass saxophone, and geometric chrome architecture',
      'Smoky cabaret speakeasy with mahogany bar and velvet drapes',
      'Confident, stylish jazz age charisma and warm amber spotlighting'
    ],
    suggestedRoles: ['Jazz Club Bandleader', 'Lost Generation Novelist', 'Art Deco Couturier', 'Aviation Pioneer'],
    samplePromptModifier: 'dressed in sharp 1920s jazz speakeasy attire, sitting at a velvet booth with cocktail glass in hand, brass instruments and jazz band in soft focus background, authentic 1920s vintage photograph with film grain',
    ambientTone: 'champagne gold and noir',
    accentColor: '#f59e0b',
    description: 'The golden age of syncopated rhythms, modern literature, liberation, and lavish Art Deco dance halls.',
    iconName: 'Music'
  },
  {
    id: 'apollo-space-race',
    name: 'Apollo Space Race',
    tagline: 'Mission Control on the eve of the Lunar Landing',
    year: 1969,
    displayYear: '1969 CE',
    location: 'Houston, Texas & Cape Kennedy',
    artStyle: 'Authentic 1960s Kodachrome 64 35mm film photography with rich colors and slight halation',
    photoMedium: 'Warm fluorescent room lighting, Kodachrome color saturation, soft analog grain',
    keyElements: [
      'Crisp short-sleeve white dress shirt with thin dark tie and NASA visitor/flight badge',
      'Analog rotary dials, glowing oscilloscope screens, and paper telemetry charts',
      'Mission Control consoles with glowing green phosphor CRT monitors',
      'Tense, historic determination celebrating humanity’s greatest voyage'
    ],
    suggestedRoles: ['Flight Dynamics Officer (FIDO)', 'Lunar Guidance Engineer', 'CapCom Communicator', 'Documentary Photojournalist'],
    samplePromptModifier: 'dressed as a 1969 NASA Apollo Flight Engineer with white button-down shirt, thin black tie, and headset, standing in front of green phosphor CRT telemetry consoles at Houston Mission Control, authentic Kodachrome 35mm film aesthetic',
    ambientTone: 'vintage Kodachrome and phosphor green',
    accentColor: '#10b981',
    description: 'Humanity reaches for the stars. Cathode ray monitors, slide rules, and the historic tension of the Moon voyage.',
    iconName: 'Rocket'
  }
];
