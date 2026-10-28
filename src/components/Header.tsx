import React, { useState, useEffect } from 'react';
import { Compass, Volume2, VolumeX, Sparkles, HelpCircle, ShieldCheck, Settings, Save } from 'lucide-react';
import { sound } from '../utils/audio.ts';

interface HeaderProps {
  currentYear: number;
  onOpenHelp: () => void;
  onOpenSettings: () => void;
  activeTravelCount: number;
  autoSaveEnabled: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  currentYear,
  onOpenHelp,
  onOpenSettings,
  activeTravelCount,
  autoSaveEnabled
}) => {
  const [audioActive, setAudioActive] = useState(sound.enabled);
  const [ambientActive, setAmbientActive] = useState(sound.ambientEnabled);

  useEffect(() => {
    return sound.subscribe(() => {
      setAudioActive(sound.enabled);
      setAmbientActive(sound.ambientEnabled);
    });
  }, []);

  const toggleAudio = () => {
    sound.setSoundEnabled(!sound.enabled);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#08090d]/90 backdrop-blur-md border-b border-amber-950/40 px-4 lg:px-8 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-amber-600/30 to-amber-900/40 border border-amber-500/40 shadow-[0_0_15px_rgba(217,119,6,0.25)]">
            <Compass className="w-6 h-6 text-amber-400 animate-spin-slow" />
            <div className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-heading text-lg lg:text-xl font-bold tracking-wider text-amber-100 flex items-center gap-1.5">
                CHRONOS
                <span className="text-xs font-mono font-medium tracking-normal px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30">
                  TEMPORAL STUDIO
                </span>
              </h1>
            </div>
            <p className="text-xs text-slate-400 font-mono-code flex items-center gap-1.5">
              <span>Coordinates:</span>
              <span className="text-amber-300 font-semibold">{currentYear < 0 ? `${Math.abs(currentYear)} BCE` : `${currentYear} CE`}</span>
              <span className="text-slate-600">|</span>
              <span className="text-emerald-400 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" /> Continuum Anchored
              </span>
            </p>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 lg:gap-3">
          {activeTravelCount > 0 && (
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs text-amber-300 font-mono">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>{activeTravelCount} Jump{activeTravelCount > 1 ? 's' : ''} Archived</span>
            </div>
          )}

          {/* Auto-Save Indicator Badge */}
          {autoSaveEnabled && (
            <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-950/40 border border-emerald-800/40 text-[11px] font-mono text-emerald-400">
              <Save className="w-3 h-3" />
              <span>Auto-Save</span>
            </div>
          )}

          {/* Sound Toggle */}
          <button
            type="button"
            onClick={toggleAudio}
            aria-label={audioActive ? 'Disable atmospheric audio' : 'Enable atmospheric audio'}
            className={`p-2 rounded-lg border transition-all text-xs flex items-center gap-1.5 relative ${
              audioActive
                ? 'bg-amber-500/20 border-amber-500/40 text-amber-300'
                : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            {audioActive ? <Volume2 className="w-4 h-4 text-amber-400" /> : <VolumeX className="w-4 h-4" />}
            <span className="hidden md:inline font-mono">{audioActive ? 'Sound On' : 'Muted'}</span>
            {ambientActive && (
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 absolute top-1 right-1 animate-pulse" title="Ambient Time Rift Active" />
            )}
          </button>

          {/* Settings modal button */}
          <button
            type="button"
            onClick={() => {
              sound.playTick();
              onOpenSettings();
            }}
            aria-label="Open Studio Settings"
            className="p-2 rounded-lg bg-slate-900/60 border border-slate-800 text-slate-300 hover:text-amber-300 hover:border-amber-500/40 transition-all flex items-center gap-1.5 text-xs font-mono relative"
          >
            <Settings className="w-4 h-4" />
            <span className="hidden sm:inline">Settings</span>
            {autoSaveEnabled && (
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 absolute top-1 right-1" />
            )}
          </button>

          {/* Help modal */}
          <button
            type="button"
            onClick={onOpenHelp}
            aria-label="How Chronos Works"
            className="p-2 rounded-lg bg-slate-900/60 border border-slate-800 text-slate-300 hover:text-amber-300 hover:border-amber-500/40 transition-all flex items-center gap-1.5 text-xs font-mono"
          >
            <HelpCircle className="w-4 h-4" />
            <span className="hidden sm:inline">Temporal Guide</span>
          </button>
        </div>
      </div>
    </header>
  );
};
