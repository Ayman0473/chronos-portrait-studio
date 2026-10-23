import test from 'node:test';
import assert from 'node:assert/strict';
import {
  saveTemporalState,
  loadTemporalState,
  clearTemporalState,
  isAutoSaveEnabled,
  setAutoSaveEnabled,
  STORAGE_KEY
} from './storage.ts';

// Mock localStorage for Node test runner
const mockStorage: Record<string, string> = {};
(globalThis as any).window = {
  localStorage: {
    getItem: (key: string) => mockStorage[key] || null,
    setItem: (key: string, value: string) => { mockStorage[key] = value; },
    removeItem: (key: string) => { delete mockStorage[key]; }
  }
};

test('auto-save setting toggles correctly', () => {
  setAutoSaveEnabled(false);
  assert.equal(isAutoSaveEnabled(), false);

  setAutoSaveEnabled(true);
  assert.equal(isAutoSaveEnabled(), true);
});

test('saveTemporalState persists and loadTemporalState retrieves state', () => {
  const sampleState = {
    selectedImage: 'data:image/png;base64,sample',
    eraId: 'ancient-egypt',
    customPrompt: 'Pharaoh royal robe',
    styleMode: 'photorealistic' as const,
    autoSaveEnabled: true,
    lastSavedTimestamp: Date.now()
  };

  const saved = saveTemporalState(sampleState);
  assert.equal(saved, true);

  const loaded = loadTemporalState();
  assert.ok(loaded);
  assert.equal(loaded.eraId, 'ancient-egypt');
  assert.equal(loaded.customPrompt, 'Pharaoh royal robe');
  assert.equal(loaded.selectedImage, 'data:image/png;base64,sample');
});

test('clearTemporalState deletes stored record', () => {
  clearTemporalState();
  const loaded = loadTemporalState();
  assert.equal(loaded, null);
});
