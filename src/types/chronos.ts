export interface HistoricalEra {
  id: string;
  name: string;
  tagline: string;
  year: number; // Negative for BCE, positive for CE
  displayYear: string;
  location: string;
  artStyle: string;
  photoMedium: string; // e.g. "Oil on wood sfumato", "Daguerreotype wet-plate", "Vintage Kodachrome 64"
  keyElements: string[];
  suggestedRoles: string[];
  samplePromptModifier: string;
  ambientTone: string;
  accentColor: string;
  description: string;
  iconName: string;
}

export interface FaceAnalysis {
  facialStructure: string;
  expression: string;
  hairStyleAndTone: string;
  complexionAndLighting: string;
  perceivedEraVibe: string;
  recommendedEras: {
    eraId: string;
    compatibilityScore: number;
    recommendedRole: string;
    wardrobeSuggestion: string;
    rationale: string;
  }[];
  temporalLore: {
    originTimelineEstimate: string;
    anomalousAura: string;
    chronometerResonance: string;
  };
}

export interface TimeTravelRecord {
  id: string;
  timestamp: number;
  originalImage: string;
  generatedImage: string;
  era: HistoricalEra;
  customPrompt?: string;
  lore: string;
  analysis?: FaceAnalysis;
  editCount?: number;
  editHistory?: string[];
}

export interface PromptBuildOptions {
  era: HistoricalEra;
  customPrompt?: string;
  facialTraitsSummary?: string;
  styleMode?: 'photorealistic' | 'period_authentic_art' | 'cinematic_film';
}
