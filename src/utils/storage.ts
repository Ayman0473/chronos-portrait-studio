import type { FaceAnalysis } from '../types/chronos.ts';

export const STORAGE_KEY = 'chronos_temporal_state_v1';
export const AUTOSAVE_SETTING_KEY = 'chronos_autosave_enabled';

export interface SavedTemporalState {
  selectedImage: string | null;
  eraId: string;
  customPrompt: string;
  styleMode: 'photorealistic' | 'period_authentic_art' | 'cinematic_film';
  analysis?: FaceAnalysis | null;
  autoSaveEnabled: boolean;
  lastSavedTimestamp: number;
}

export function isAutoSaveEnabled(): boolean {
  if (typeof window === 'undefined' || !window.localStorage) {
    return true; // Default to true
  }
  try {
    const val = window.localStorage.getItem(AUTOSAVE_SETTING_KEY);
    return val === null ? true : val === 'true';
  } catch {
    return true;
  }
}

export function setAutoSaveEnabled(enabled: boolean): void {
  if (typeof window === 'undefined' || !window.localStorage) {
    return;
  }
  try {
    window.localStorage.setItem(AUTOSAVE_SETTING_KEY, String(enabled));
  } catch (e) {
    console.warn('Could not persist auto-save setting to localStorage', e);
  }
}

export function saveTemporalState(state: SavedTemporalState): boolean {
  if (typeof window === 'undefined' || !window.localStorage) {
    return false;
  }
  try {
    const payload = JSON.stringify({
      ...state,
      lastSavedTimestamp: Date.now()
    });
    window.localStorage.setItem(STORAGE_KEY, payload);
    return true;
  } catch {
    // If quota exceeded due to large image payload, try saving metadata, era, and prompt without the image
    try {
      const fallbackPayload = JSON.stringify({
        ...state,
        selectedImage: null,
        lastSavedTimestamp: Date.now()
      });
      window.localStorage.setItem(STORAGE_KEY, fallbackPayload);
      return true;
    } catch (fallbackError) {
      console.warn('Could not save temporal state to localStorage', fallbackError);
      return false;
    }
  }
}

export function loadTemporalState(): SavedTemporalState | null {
  if (typeof window === 'undefined' || !window.localStorage) {
    return null;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.eraId === 'string') {
      return parsed as SavedTemporalState;
    }
    return null;
  } catch (e) {
    console.warn('Could not load temporal state from localStorage', e);
    return null;
  }
}

export function clearTemporalState(): boolean {
  if (typeof window === 'undefined' || !window.localStorage) {
    return false;
  }
  try {
    window.localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch (e) {
    console.warn('Could not clear temporal state from localStorage', e);
    return false;
  }
}

export const SOUND_FX_SETTING_KEY = 'chronos_sound_fx_enabled';
export const AMBIENT_RIFT_SETTING_KEY = 'chronos_ambient_rift_enabled';
export const AMBIENT_VOLUME_SETTING_KEY = 'chronos_ambient_volume';

export function isSoundFxEnabled(): boolean {
  if (typeof window === 'undefined' || !window.localStorage) {
    return true;
  }
  try {
    const val = window.localStorage.getItem(SOUND_FX_SETTING_KEY);
    return val === null ? true : val === 'true';
  } catch {
    return true;
  }
}

export function setSoundFxEnabled(enabled: boolean): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(SOUND_FX_SETTING_KEY, String(enabled));
  } catch (e) {
    console.warn('Could not persist sound fx setting', e);
  }
}

export function isAmbientRiftEnabled(): boolean {
  if (typeof window === 'undefined' || !window.localStorage) {
    return false; // Default to false until user turns it on or configures it
  }
  try {
    const val = window.localStorage.getItem(AMBIENT_RIFT_SETTING_KEY);
    return val === null ? false : val === 'true';
  } catch {
    return false;
  }
}

export function setAmbientRiftEnabled(enabled: boolean): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(AMBIENT_RIFT_SETTING_KEY, String(enabled));
  } catch (e) {
    console.warn('Could not persist ambient rift setting', e);
  }
}

export function getAmbientVolume(): number {
  if (typeof window === 'undefined' || !window.localStorage) {
    return 0.35;
  }
  try {
    const val = window.localStorage.getItem(AMBIENT_VOLUME_SETTING_KEY);
    if (val === null) return 0.35;
    const num = parseFloat(val);
    return Number.isFinite(num) ? Math.max(0, Math.min(1, num)) : 0.35;
  } catch {
    return 0.35;
  }
}

export function setAmbientVolume(vol: number): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    const clamped = Math.max(0, Math.min(1, vol));
    window.localStorage.setItem(AMBIENT_VOLUME_SETTING_KEY, String(clamped));
  } catch (e) {
    console.warn('Could not persist ambient volume setting', e);
  }
}
