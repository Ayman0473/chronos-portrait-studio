import test from 'node:test';
import assert from 'node:assert/strict';
import { generatePortraitFilename } from './exportImage.ts';

test('generatePortraitFilename creates valid formatted filenames for PNG', () => {
  const filename = generatePortraitFilename({
    eraId: 'renaissance-florence',
    eraYear: '1505 CE',
    subjectName: 'Elena Vance',
    format: 'png',
    resolution: '1024'
  });

  assert.ok(filename.startsWith('chronos_renaissance_florence_1505_ce_elena_vance_'));
  assert.ok(filename.endsWith('.png'));
});

test('generatePortraitFilename creates valid formatted filenames for JPEG with 2K resolution', () => {
  const filename = generatePortraitFilename({
    eraId: 'ancient-egypt',
    eraYear: '1350 BCE',
    format: 'jpeg',
    resolution: '2048'
  });

  assert.ok(filename.startsWith('chronos_ancient_egypt_1350_bce_2k_'));
  assert.ok(filename.endsWith('.jpg'));
});

test('generatePortraitFilename handles minimal options', () => {
  const filename = generatePortraitFilename({
    format: 'png'
  });

  assert.ok(filename.startsWith('chronos_'));
  assert.ok(filename.endsWith('.png'));
});
