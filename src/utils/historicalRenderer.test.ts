import test from 'node:test';
import assert from 'node:assert/strict';
import { generateProceduralHistoricalPortrait } from './historicalRenderer.ts';
import { HISTORICAL_ERAS } from '../data/eras.ts';

test('generateProceduralHistoricalPortrait generates valid base64 data URI', () => {
  const era = HISTORICAL_ERAS[0]; // Ancient Egypt
  const dataUri = generateProceduralHistoricalPortrait({
    era,
    customPrompt: 'Holding papyrus scroll',
    styleMode: 'photorealistic'
  });

  assert.ok(dataUri.startsWith('data:image/svg+xml;base64,'));
  assert.ok(dataUri.length > 500);
});

test('generateProceduralHistoricalPortrait adds custom prop overlays', () => {
  const era = HISTORICAL_ERAS[5]; // Victorian London
  const dataUriWithWatch = generateProceduralHistoricalPortrait({
    era,
    customPrompt: 'Add an ornate brass pocket watch with chain',
    styleMode: 'photorealistic'
  });

  // Decode base64 to ensure prop SVG tags exist
  const base64Part = dataUriWithWatch.replace('data:image/svg+xml;base64,', '');
  const decodedSvg = Buffer.from(base64Part, 'base64').toString('utf-8');

  assert.ok(decodedSvg.includes('Pocket Watch with gold chain'));
  assert.ok(decodedSvg.includes(era.displayYear));
});
