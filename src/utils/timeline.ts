import type { HistoricalEra, PromptBuildOptions } from '../types/chronos.ts';

export interface TemporalDisplacement {
  yearsDelta: number;
  centuriesDelta: number;
  direction: 'past' | 'present' | 'future';
  paradoxRisk: 'STABLE' | 'MODERATE_FLUX' | 'HIGH_ANOMALY' | 'COSMIC_NEXUS';
  paradoxScore: number; // 0 to 100
  loreNote: string;
}

export function formatHistoricalYear(year: number): string {
  if (year < 0) {
    return `${Math.abs(year)} BCE`;
  }
  if (year === 0) {
    return '1 BCE';
  }
  return `${year} CE`;
}

export function calculateTemporalDisplacement(targetYear: number, referenceYear = 2026): TemporalDisplacement {
  const delta = Math.abs(referenceYear - targetYear);
  const centuries = Math.round((delta / 100) * 10) / 10;
  const direction = targetYear < referenceYear ? 'past' : targetYear > referenceYear ? 'future' : 'present';

  let paradoxScore = Math.min(100, Math.round((delta / 3500) * 100));
  let paradoxRisk: TemporalDisplacement['paradoxRisk'] = 'STABLE';
  let loreNote = 'Temporal continuum remains fully coherent.';

  if (delta > 3000) {
    paradoxRisk = 'COSMIC_NEXUS';
    loreNote = 'Deep antiquity rift. Extreme chronological displacement; subtle echo ripples detected.';
  } else if (delta > 1000) {
    paradoxRisk = 'HIGH_ANOMALY';
    loreNote = 'Millennium boundary crossed. Quantum observation stabilization actively engaged.';
  } else if (delta > 200) {
    paradoxRisk = 'MODERATE_FLUX';
    loreNote = 'Pre-industrial chronological horizon. Minor localized timeline resonance.';
  } else {
    paradoxRisk = 'STABLE';
    loreNote = 'Near-modern timeline window. Negligible paradox resistance.';
  }

  return {
    yearsDelta: delta,
    centuriesDelta: centuries,
    direction,
    paradoxRisk,
    paradoxScore,
    loreNote
  };
}

export function validateImageDataUri(dataUri: string): { isValid: boolean; mimeType?: string; base64Data?: string; error?: string } {
  if (!dataUri || typeof dataUri !== 'string') {
    return { isValid: false, error: 'Empty or non-string image data.' };
  }

  const match = dataUri.match(/^data:(image\/[a-zA-Z0-9.+_-]+);base64,(.+)$/);
  if (!match) {
    return { isValid: false, error: 'Invalid data URI format. Must be data:image/<type>;base64,<data>' };
  }

  const mimeType = match[1];
  const base64Data = match[2];

  if (base64Data.length < 50) {
    return { isValid: false, error: 'Base64 data is too short to be a valid image.' };
  }

  return { isValid: true, mimeType, base64Data };
}

export function buildTimeTravelPrompt(options: PromptBuildOptions): string {
  const { era, customPrompt, facialTraitsSummary, styleMode = 'photorealistic' } = options;

  const styleDescriptor = styleMode === 'period_authentic_art' 
    ? `Created using authentic period medium: ${era.photoMedium}. Paint strokes or antique surface patina faithfully represented.`
    : styleMode === 'cinematic_film'
    ? `Cinematic film still, 35mm anamorphic depth of field, authentic period grading: ${era.photoMedium}.`
    : `Photorealistic historical candid photograph as if a photographer were physically present in ${era.displayYear}. Natural skin texture, authentic natural light, period medium: ${era.photoMedium}.`;

  const facePreservation = facialTraitsSummary 
    ? `CRITICAL IDENTITY PRESERVATION: Maintain the exact same person from the reference image. Preserve their facial bone structure, eye shape, nose shape, lip shape, natural skin tone, facial expression, and distinctive facial proportions (${facialTraitsSummary}). Only change their hairstyle to suit the era if appropriate, their clothing, and the environment.`
    : `CRITICAL IDENTITY PRESERVATION: Seamlessly transplant the EXACT same human face and person from the reference portrait into this historical setting. Their facial structure, facial features, age, expression, and likeness must match the original reference image precisely.`;

  const baseModifiers = era.samplePromptModifier;
  const userAdditions = customPrompt && customPrompt.trim().length > 0 
    ? `Additional specific historical traveler details: ${customPrompt.trim()}.` 
    : '';

  return [
    `A masterwork historical time-travel portrait depicting the exact subject from the provided reference photo seamlessly living in ${era.name} (${era.displayYear}), located in ${era.location}.`,
    facePreservation,
    `Authentic historical setting and wardrobe: The subject is ${baseModifiers}.`,
    `Key historical environmental elements present: ${era.keyElements.join(', ')}.`,
    userAdditions,
    styleDescriptor,
    `High resolution, authentic historical realism, historical documentary quality, no modern artifacts or anachronisms.`
  ].filter(Boolean).join(' ');
}

export function buildImageEditPrompt(baseLore: string, userInstruction: string): string {
  return `Modify this historical time-travel portrait based on this instruction: "${userInstruction.trim()}". Maintain the subject's face, identity, and the overall historical aesthetic while accurately applying the requested modification.`;
}
