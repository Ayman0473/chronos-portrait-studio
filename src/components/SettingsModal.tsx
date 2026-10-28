import React, { useState, useEffect } from 'react';
import {
  X,
  Settings,
  Save,
  Trash2,
  CheckCircle2,
  ShieldCheck,
  Database,
  RefreshCw,
  Volume2,
  VolumeX,
  Volume1,
  Radio,
  Sparkles,
  Play,
  Sliders,
  Music2
} from 'lucide-react';
import { sound } from '../utils/audio.ts';
import type { HistoricalEra } from '../types/chronos.ts';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  autoSaveEnabled: boolean;
  onToggleAutoSave: (enabled: boolean) => void;
  onClearSavedState: () => void;
  onManualSave: () => void;
  lastSavedTime: number | null;
  selectedEra?: HistoricalEra;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  autoSaveEnabled,
  onToggleAutoSave,
  onClearSavedState,
  onManualSave,
  lastSavedTime,
  selectedEra,
}) => {
  const [soundFx, setSoundFx] = useState(sound.enabled);
  const [ambientRift, setAmbientRift] = useState(sound.ambientEnabled);
  const [ambientVol, setAmbientVol] = useState(sound.ambientVolume);
  const [isPlaying, setIsPlaying] = useState(sound.isPlayingAmbient);
  const [isPreviewing, setIsPreviewing] = useState(false);

  useEffect(() => {
    // Sync initial state when modal opens
    setSoundFx(sound.enabled);
    setAmbientRift(sound.ambientEnabled);
    setAmbientVol(sound.ambientVolume);
    setIsPlaying(sound.isPlayingAmbient);

    // Subscribe to any changes from header or external triggers
    return sound.subscribe(() => {
      setSoundFx(sound.enabled);
      setAmbientRift(sound.ambientEnabled);
      setAmbientVol(sound.ambientVolume);
      setIsPlaying(sound.isPlayingAmbient);
    });
  }, [isOpen]);

  if (!isOpen) return null;

  const resonance = sound.getActiveResonanceInfo();

  const handleToggleSoundFx = () => {
    const next = !soundFx;
    setSoundFx(next);
    sound.setSoundEnabled(next);
  };

  const handleToggleAmbient = () => {
    const next = !ambientRift;
    setAmbientRift(next);
    sound.setAmbientEnabled(next, selectedEra);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setAmbientVol(val);
    sound.setAmbientVolume(val);
  };

  const handlePreviewRift = () => {
    setIsPreviewing(true);
    sound.previewRiftSoundscape(3200);
    setTimeout(() => {
      setIsPreviewing(false);
    }, 3200);
  };

  const handleTestWarp = () => {
    sound.playWarp();
  };

  const formatLastSaved = (timestamp: number | null) => {
    if (!timestamp) return 'Never saved';
    const secondsAgo = Math.round((Date.now() - timestamp) / 1000);
    if (secondsAgo < 5) return 'Just now';
    if (secondsAgo < 60) return `${secondsAgo}s ago`;
    const minutesAgo = Math.round(secondsAgo / 60);
    return `${minutesAgo}m ago`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg bg-[#0f121a] border border-amber-600/40 rounded-2xl shadow-[0_0_50px_rgba(217,119,6,0.2)] overflow-hidden text-slate-200 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/60 shrink-0">
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-amber-400" />
            <h3 className="font-heading font-bold text-base text-amber-100 tracking-wider">
              TEMPORAL STUDIO SETTINGS
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Settings Body with Smooth Scrolling */}
        <div className="p-6 space-y-6 overflow-y-auto">
          {/* Section 1: Sound Toggles & Time Rift Ambient Controls */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase text-amber-400 block tracking-wider flex items-center gap-1.5">
                <Radio className="w-3.5 h-3.5" />
                Acoustic & Temporal Rift Soundscapes
              </span>
              {ambientRift && (
                <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Rift Synthesizer Active
                </span>
              )}
            </div>

            {/* Ambient "Time Rift" Soundscape Toggle */}
            <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3.5 transition-all hover:border-slate-700">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                    ambientRift
                      ? 'bg-amber-500/15 text-amber-400 border border-amber-500/40 shadow-[0_0_12px_rgba(217,119,6,0.3)]'
                      : 'bg-slate-900 text-slate-500 border border-slate-800'
                  }`}>
                    <Radio className={`w-4 h-4 ${ambientRift ? 'animate-pulse' : ''}`} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-semibold text-slate-100">
                        Ambient 'Time Rift' Soundscape
                      </h4>
                      {ambientRift && (
                        <span className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-amber-500/20 text-amber-300 border border-amber-500/30">
                          Active Drone
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      Plays continuous procedural atmospheric frequencies that dynamically shift resonance while browsing different historical eras
                    </p>
                  </div>
                </div>

                {/* Ambient Switch Toggle */}
                <button
                  type="button"
                  role="switch"
                  aria-checked={ambientRift}
                  onClick={handleToggleAmbient}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-amber-500/40 ${
                    ambientRift ? 'bg-amber-500' : 'bg-slate-800'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-slate-950 shadow ring-0 transition duration-200 ease-in-out ${
                      ambientRift ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Volume Slider & Status (Visible when Ambient is enabled) */}
              {ambientRift && (
                <div className="pt-3 border-t border-slate-800/80 space-y-3">
                  {/* Volume Slider */}
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-1.5">
                      <span className="flex items-center gap-1.5 text-slate-300">
                        <Sliders className="w-3.5 h-3.5 text-amber-400" />
                        <span>Rift Drone Volume</span>
                      </span>
                      <span className="text-amber-400 font-bold">{Math.round(ambientVol * 100)}%</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Volume1 className="w-3.5 h-3.5 text-slate-500" />
                      <input
                        type="range"
                        min={0.05}
                        max={1.0}
                        step={0.05}
                        value={ambientVol}
                        onChange={handleVolumeChange}
                        aria-label="Ambient Rift Drone Volume"
                        className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
                      />
                      <Volume2 className="w-3.5 h-3.5 text-amber-400" />
                    </div>
                  </div>

                  {/* Resonant Frequency Telemetry Card */}
                  <div className="p-2.5 rounded-lg bg-amber-500/5 border border-amber-500/20 flex items-center justify-between text-xs">
                    <div className="space-y-0.5">
                      <div className="text-[10px] font-mono text-slate-400 flex items-center gap-1.5">
                        <Music2 className="w-3 h-3 text-amber-400" />
                        <span>Active Epoch Resonance:</span>
                        <span className="text-amber-300 font-bold">
                          {selectedEra ? selectedEra.name : resonance.eraName} ({selectedEra ? selectedEra.displayYear : resonance.displayYear})
                        </span>
                      </div>
                      <div className="text-[11px] text-amber-200 font-mono">
                        {resonance.description}
                      </div>
                    </div>

                    {/* Animated Equalizer Waves */}
                    <div className="flex items-end gap-1 h-5 px-1.5">
                      <span className="w-1 bg-amber-400 rounded-full animate-bounce [animation-delay:0.1s] h-3" />
                      <span className="w-1 bg-amber-300 rounded-full animate-bounce [animation-delay:0.3s] h-5" />
                      <span className="w-1 bg-amber-500 rounded-full animate-bounce [animation-delay:0.2s] h-4" />
                      <span className="w-1 bg-amber-400 rounded-full animate-bounce [animation-delay:0.4s] h-2.5" />
                    </div>
                  </div>
                </div>
              )}

              {/* Audition Button */}
              <div className="flex items-center justify-between pt-1 text-[11px] font-mono">
                <span className="text-slate-400 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-amber-400" />
                  Procedural Web Audio synthesis (No downloads)
                </span>
                <button
                  type="button"
                  onClick={handlePreviewRift}
                  disabled={isPreviewing}
                  className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-amber-500/40 text-amber-300 transition-colors flex items-center gap-1.5 disabled:opacity-50"
                >
                  <Play className={`w-3 h-3 text-amber-400 ${isPreviewing ? 'animate-spin' : ''}`} />
                  <span>{isPreviewing ? 'Auditioning...' : 'Audition Rift'}</span>
                </button>
              </div>
            </div>

            {/* Sound FX Toggle (Clicks, Warps, Success) */}
            <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                  soundFx ? 'bg-amber-500/15 text-amber-400 border border-amber-500/30' : 'bg-slate-900 text-slate-500'
                }`}>
                  {soundFx ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-100">
                    Temporal Sound Effects (UI & Warp FX)
                  </h4>
                  <p className="text-[11px] text-slate-400">
                    Haptic audio feedback on timeline scrubbing, era calibration, and warp synthesis
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleTestWarp}
                  disabled={!soundFx}
                  className="hidden sm:inline-flex px-2 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[10px] font-mono text-slate-300 hover:text-amber-300 disabled:opacity-40 transition-colors"
                >
                  Test Warp
                </button>
                <button
                  type="button"
                  role="switch"
                  aria-checked={soundFx}
                  onClick={handleToggleSoundFx}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-amber-500/40 ${
                    soundFx ? 'bg-amber-500' : 'bg-slate-800'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-slate-950 shadow ring-0 transition duration-200 ease-in-out ${
                      soundFx ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Section 2: Auto-Save Toggle Section */}
          <div className="space-y-3">
            <span className="text-[10px] font-mono uppercase text-slate-500 block tracking-wider">
              State Persistence
            </span>

            <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    autoSaveEnabled ? 'bg-amber-500/15 text-amber-400 border border-amber-500/30' : 'bg-slate-900 text-slate-500'
                  }`}>
                    <Save className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-100">
                      Auto-Save Temporal State
                    </h4>
                    <p className="text-[11px] text-slate-400">
                      Persist active portrait, era, prompts, and facial analysis to localStorage
                    </p>
                  </div>
                </div>

                {/* Accessible Switch Toggle */}
                <button
                  type="button"
                  role="switch"
                  aria-checked={autoSaveEnabled}
                  onClick={() => {
                    sound.playTick();
                    onToggleAutoSave(!autoSaveEnabled);
                  }}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-amber-500/40 ${
                    autoSaveEnabled ? 'bg-amber-500' : 'bg-slate-800'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-slate-950 shadow ring-0 transition duration-200 ease-in-out ${
                      autoSaveEnabled ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Status Indicator */}
              <div className="pt-2 border-t border-slate-800/60 flex items-center justify-between text-[11px] font-mono">
                <span className="flex items-center gap-1.5 text-slate-400">
                  <Database className="w-3.5 h-3.5 text-slate-500" />
                  <span>Last Synced:</span>
                  <span className="text-amber-300">{formatLastSaved(lastSavedTime)}</span>
                </span>

                {autoSaveEnabled ? (
                  <span className="flex items-center gap-1 text-emerald-400 font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Auto-Save Active
                  </span>
                ) : (
                  <span className="text-slate-500">Auto-Save Disabled</span>
                )}
              </div>
            </div>
          </div>

          {/* Section 3: Storage Actions */}
          <div className="space-y-2">
            <span className="text-[10px] font-mono uppercase text-slate-500 block tracking-wider">
              Local Storage Actions
            </span>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  sound.playTick();
                  onManualSave();
                }}
                className="py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs text-amber-200 font-medium flex items-center justify-center gap-2 transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5 text-amber-400" />
                <span>Save Now</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  sound.playTick();
                  onClearSavedState();
                }}
                className="py-2.5 px-3 rounded-xl bg-red-950/40 hover:bg-red-950/70 border border-red-900/50 text-xs text-red-300 font-medium flex items-center justify-center gap-2 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5 text-red-400" />
                <span>Reset Storage</span>
              </button>
            </div>
          </div>

          {/* Privacy & Integrity Assurance */}
          <div className="p-3 rounded-xl bg-amber-500/5 border border-amber-500/20 text-xs text-slate-400 flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <p className="text-[11px] leading-relaxed">
              State and audio preferences are stored purely in your local browser sandbox (<code className="text-amber-300 font-mono">localStorage</code>). Soundscapes are procedurally synthesized in real time via Web Audio API without telemetry or remote media servers.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-900/60 flex justify-end shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
