import React from 'react';
import { Compass, Sparkles, MapPin, Camera, AlertTriangle } from 'lucide-react';
import { HistoricalEra } from '../types/chronos.ts';
import { HISTORICAL_ERAS } from '../data/eras.ts';
import { calculateTemporalDisplacement } from '../utils/timeline.ts';
import { sound } from '../utils/audio.ts';

interface EraSelectorProps {
  selectedEra: HistoricalEra;
  onSelectEra: (era: HistoricalEra) => void;
  styleMode: 'photorealistic' | 'period_authentic_art' | 'cinematic_film';
  onStyleModeChange: (mode: 'photorealistic' | 'period_authentic_art' | 'cinematic_film') => void;
  customPrompt: string;
  onCustomPromptChange: (prompt: string) => void;
}

export const EraSelector: React.FC<EraSelectorProps> = ({
  selectedEra,
  onSelectEra,
  styleMode,
  onStyleModeChange,
  customPrompt,
  onCustomPromptChange
}) => {
  const displacement = calculateTemporalDisplacement(selectedEra.year, 2026);
  const [ambientActive, setAmbientActive] = React.useState(sound.ambientEnabled);

  React.useEffect(() => {
    return sound.subscribe(() => {
      setAmbientActive(sound.ambientEnabled);
    });
  }, []);

  const handleEraClick = (era: HistoricalEra) => {
    sound.playTick();
    sound.updateEraRift(era);
    onSelectEra(era);
  };

  const handleEraHover = (era: HistoricalEra) => {
    if (sound.ambientEnabled && era.id !== selectedEra.id) {
      sound.updateEraRift(era, { previewOnly: true });
    }
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const index = parseInt(e.target.value, 10);
    const targetEra = HISTORICAL_ERAS[index];
    if (targetEra) {
      sound.playTick();
      sound.updateEraRift(targetEra);
      onSelectEra(targetEra);
    }
  };

  const currentIndex = HISTORICAL_ERAS.findIndex((e) => e.id === selectedEra.id);

  return (
    <div className="bg-[#0f121a]/90 rounded-2xl border border-slate-800 p-5 shadow-xl relative overflow-hidden">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <Compass className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-amber-200 font-heading">
              2. Calibrate Timeline Coordinates
            </h2>
            <p className="text-xs text-slate-400">Select target epoch across 3,300+ years of documented civilization</p>
          </div>
        </div>

        {/* Temporal Metric Badge & Active Rift Acoustic Telemetry */}
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
          {ambientActive && (
            <div className="px-2.5 py-1 rounded-lg bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 flex items-center gap-1.5 animate-pulse">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-[10px]">Rift Drone: {selectedEra.name}</span>
            </div>
          )}

          <div className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-slate-300 flex items-center gap-1.5">
            <span className="text-slate-500">Distance:</span>
            <span className="text-amber-300 font-bold">{displacement.yearsDelta.toLocaleString()} yrs</span>
          </div>
          <div className="px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-300 flex items-center gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden sm:inline">Flux:</span>
            <span className="font-semibold">{displacement.paradoxRisk}</span>
          </div>
        </div>
      </div>

      {/* Chronometer Timeline Scrubber */}
      <div className="mb-6 px-2">
        <div className="flex justify-between items-center mb-1 text-[11px] font-mono text-slate-400">
          <span>Antiquity (-1350 BCE)</span>
          <span className="text-amber-400 font-semibold">{selectedEra.displayYear} — {selectedEra.name}</span>
          <span>Space Age (1969 CE)</span>
        </div>
        <div className="relative py-2">
          <input
            type="range"
            min={0}
            max={HISTORICAL_ERAS.length - 1}
            value={currentIndex !== -1 ? currentIndex : 0}
            onChange={handleSliderChange}
            aria-label="Timeline Year Scrubber"
            className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500 transition-all focus:outline-none focus:ring-2 focus:ring-amber-500/40"
          />
          <div className="flex justify-between px-1 mt-1">
            {HISTORICAL_ERAS.map((e, idx) => (
              <span
                key={e.id}
                onClick={() => handleEraClick(e)}
                onMouseEnter={() => handleEraHover(e)}
                className={`text-[9px] font-mono cursor-pointer transition-colors ${
                  idx === currentIndex ? 'text-amber-300 font-bold' : 'text-slate-600 hover:text-slate-400'
                }`}
              >
                {e.displayYear.replace(' BCE', 'B').replace(' CE', '')}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Era Grid Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
        {HISTORICAL_ERAS.map((era) => {
          const isSelected = era.id === selectedEra.id;
          return (
            <button
              key={era.id}
              type="button"
              onClick={() => handleEraClick(era)}
              onMouseEnter={() => handleEraHover(era)}
              className={`p-3 rounded-xl border text-left transition-all flex flex-col justify-between relative overflow-hidden group ${
                isSelected
                  ? 'bg-amber-500/15 border-amber-500/80 shadow-[0_0_15px_rgba(217,119,6,0.25)]'
                  : 'bg-slate-900/50 border-slate-800 hover:border-slate-700 hover:bg-slate-900/80'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-mono font-bold text-amber-400 bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20">
                    {era.displayYear}
                  </span>
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: era.accentColor }} />
                </div>
                <h3 className="font-heading font-semibold text-xs text-slate-100 group-hover:text-amber-200 transition-colors">
                  {era.name}
                </h3>
                <p className="text-[11px] text-slate-400 line-clamp-1 mt-0.5 flex items-center gap-1">
                  <MapPin className="w-2.5 h-2.5 shrink-0 text-slate-500" />
                  <span>{era.location}</span>
                </p>
              </div>

              <div className="mt-2 pt-2 border-t border-slate-800/80 text-[10px] text-slate-400 line-clamp-2">
                {era.photoMedium}
              </div>
            </button>
          );
        })}
      </div>

      {/* Era Detail & Prompt Customizer */}
      <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-4">
        {/* Style Medium Options */}
        <div>
          <label className="text-[11px] font-mono text-amber-400 uppercase tracking-wider block mb-2 flex items-center gap-1.5">
            <Camera className="w-3.5 h-3.5" /> Photographic / Artistic Medium Mode
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {[
              { id: 'photorealistic', label: 'Photorealistic Realism', desc: 'As if shot candidly with period-accurate light & medium' },
              { id: 'period_authentic_art', label: 'Period Masterwork Art', desc: 'Oil paint glazes, sfumato, or antique woodblock patina' },
              { id: 'cinematic_film', label: 'Cinematic 35mm Still', desc: 'Dramatic anamorphic cinematic framing with color grading' },
            ].map((mode) => (
              <button
                key={mode.id}
                type="button"
                onClick={() => {
                  sound.playTick();
                  onStyleModeChange(mode.id as any);
                }}
                className={`p-2.5 rounded-lg border text-left transition-all ${
                  styleMode === mode.id
                    ? 'bg-amber-500/15 border-amber-500/70 text-amber-100 shadow-[0_0_10px_rgba(217,119,6,0.15)]'
                    : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <div className="text-xs font-semibold text-slate-200">{mode.label}</div>
                <div className="text-[10px] text-slate-400 mt-0.5">{mode.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Custom Prompt / Accessories */}
        <div>
          <label className="text-[11px] font-mono text-amber-400 uppercase tracking-wider block mb-1.5 flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> Optional Custom Historical Wardrobe / Props / Setting
            </span>
            <span className="text-[10px] text-slate-500 lowercase font-normal">Optional details</span>
          </label>
          <input
            type="text"
            value={customPrompt}
            onChange={(e) => onCustomPromptChange(e.target.value)}
            placeholder={`e.g. ${selectedEra.samplePromptModifier.slice(0, 75)}...`}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 text-slate-200 placeholder:text-slate-600 text-xs focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
          />

          {/* Quick accessory suggestion chips */}
          <div className="flex flex-wrap items-center gap-1.5 mt-2">
            <span className="text-[10px] font-mono text-slate-500">Quick additions:</span>
            {selectedEra.suggestedRoles.map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => {
                  sound.playTick();
                  onCustomPromptChange(`Appearing in the role of a ${role}, holding period instruments and wearing authentic insignia`);
                }}
                className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-amber-300 transition-colors"
              >
                + As {role}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
