import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatHistoricalYear,
  calculateTemporalDisplacement,
  validateImageDataUri,
  buildTimeTravelPrompt,
  buildImageEditPrompt
} from './timeline.ts';
import { HISTORICAL_ERAS } from '../data/eras.ts';

test('formatHistoricalYear formats BCE and CE correctly', () => {
  assert.equal(formatHistoricalYear(-1350), '1350 BCE');
  assert.equal(formatHistoricalYear(-44), '44 BCE');
  assert.equal(formatHistoricalYear(0), '1 BCE');
  assert.equal(formatHistoricalYear(1505), '1505 CE');
  assert.equal(formatHistoricalYear(1969), '1969 CE');
});

test('calculateTemporalDisplacement computes distance and paradox levels', () => {
  const ancientEgypt = calculateTemporalDisplacement(-1350, 2026);
  assert.equal(ancientEgypt.yearsDelta, 3376);
  assert.equal(ancientEgypt.direction, 'past');
  assert.equal(ancientEgypt.paradoxRisk, 'COSMIC_NEXUS');

  const spaceAge = calculateTemporalDisplacement(1969, 2026);
  assert.equal(spaceAge.yearsDelta, 57);
  assert.equal(spaceAge.direction, 'past');
  assert.equal(spaceAge.paradoxRisk, 'STABLE');

  const renaissance = calculateTemporalDisplacement(1505, 2026);
  assert.equal(renaissance.yearsDelta, 521);
  assert.equal(renaissance.paradoxRisk, 'MODERATE_FLUX');
});

test('validateImageDataUri validates base64 strings correctly', () => {
  const invalid = validateImageDataUri('not-an-image');
  assert.equal(invalid.isValid, false);

  const empty = validateImageDataUri('');
  assert.equal(empty.isValid, false);

  const sampleBase64 = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
  const valid = validateImageDataUri(sampleBase64);
  assert.equal(valid.isValid, true);
  assert.equal(valid.mimeType, 'image/png');
  assert.ok(valid.base64Data && valid.base64Data.length > 20);
});

test('buildTimeTravelPrompt creates identity preserving prompt', () => {
  const era = HISTORICAL_ERAS[0]; // Ancient Egypt
  const prompt = buildTimeTravelPrompt({
    era,
    customPrompt: 'Holding a bronze papyrus stylus',
    facialTraitsSummary: 'High cheekbones, dark brown eyes, confident smile',
    styleMode: 'photorealistic'
  });

  assert.ok(prompt.includes('Ancient Egypt'));
  assert.ok(prompt.includes('CRITICAL IDENTITY PRESERVATION'));
  assert.ok(prompt.includes('High cheekbones, dark brown eyes'));
  assert.ok(prompt.includes('Holding a bronze papyrus stylus'));
  assert.ok(prompt.includes('1350 BCE'));
});

test('buildImageEditPrompt creates concise modifier prompt', () => {
  const editPrompt = buildImageEditPrompt('Historical portrait in Victorian London', 'Add a pet raven perched on the shoulder');
  assert.ok(editPrompt.includes('Add a pet raven perched on the shoulder'));
  assert.ok(editPrompt.includes('Maintain the subject\'s face, identity'));
});
