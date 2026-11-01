import React from 'react';
import { Eye, ShieldCheck, Award, Sparkles, Shirt, ChevronRight, Zap } from 'lucide-react';
import { FaceAnalysis } from '../types/chronos.ts';
import { HISTORICAL_ERAS } from '../data/eras.ts';
import { sound } from '../utils/audio.ts';

interface AnalysisPanelProps {
  analysis: FaceAnalysis;
  onSelectEra: (eraId: string) => void;
  selectedEraId: string;
  modelUsed?: string;
}

export const AnalysisPanel: React.FC<AnalysisPanelProps> = ({
  analysis,
  onSelectEra,
  selectedEraId,
  modelUsed = 'Chronos Biometrics Engine'
}) => {
  const handlePickEra = (eraId: string) => {
    sound.playTick();
    onSelectEra(eraId);
  };

  return (
    <div className="bg-[#0f121a]/90 rounded-2xl border border-amber-900/40 p-5 shadow-xl relative overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800/80 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <Eye className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-amber-200 font-heading">
              Temporal Facial & Era Affinity Dossier
            </h2>
            <p className="text-xs text-slate-400">Biometric facial mapping and chronological blend compatibility</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-950/40 border border-emerald-600/40 text-[11px] font-mono text-emerald-300">
          <Zap className="w-3 h-3 text-emerald-400" />
          <span>{modelUsed}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Facial Traits & Lore */}
        <div className="lg:col-span-5 space-y-3">
          <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800">
            <div className="text-[11px] font-mono text-amber-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" /> Biometric Identity Signatures
            </div>
            <div className="space-y-2 text-xs text-slate-300">
              <div>
                <span className="text-slate-500 block text-[10px] uppercase font-mono">Facial Architecture</span>
                <p className="text-slate-200 font-medium">{analysis.facialStructure}</p>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-1 border-t border-slate-800/60">
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase font-mono">Expression</span>
                  <p className="text-slate-300">{analysis.expression}</p>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase font-mono">Hair & Tone</span>
                  <p className="text-slate-300">{analysis.hairStyleAndTone}</p>
                </div>
              </div>
              {analysis.complexionAndLighting && (
                <div className="pt-1 border-t border-slate-800/60">
                  <span className="text-slate-500 block text-[10px] uppercase font-mono">Lighting & Complexion</span>
                  <p className="text-slate-300">{analysis.complexionAndLighting}</p>
                </div>
              )}
            </div>
          </div>

          {/* Temporal Lore */}
          <div className="p-3 rounded-xl bg-gradient-to-br from-amber-950/20 to-slate-900/60 border border-amber-900/30 text-xs">
            <div className="text-[10px] font-mono text-amber-400/90 uppercase tracking-wider mb-1.5 flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> Quantum Chrono Resonance
            </div>
            <div className="space-y-1 text-[11px] font-mono">
              <div className="flex justify-between text-slate-400">
                <span>Origin Anchor:</span>
                <span className="text-amber-200">{analysis.temporalLore.originTimelineEstimate}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Aura Field:</span>
                <span className="text-emerald-300">{analysis.temporalLore.anomalousAura}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Resonance Frequency:</span>
                <span className="text-indigo-300">{analysis.temporalLore.chronometerResonance}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Recommended Eras & Compatibility */}
        <div className="lg:col-span-7">
          <div className="text-[11px] font-mono text-amber-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5" /> High-Affinity Historical Destinations
          </div>

          <div className="space-y-2.5">
            {analysis.recommendedEras.map((rec) => {
              const era = HISTORICAL_ERAS.find((e) => e.id === rec.eraId);
              const isSelected = selectedEraId === rec.eraId;
              const eraName = era ? era.name : rec.eraId;
              const displayYear = era ? era.displayYear : '';

              return (
                <div
                  key={rec.eraId}
                  onClick={() => handlePickEra(rec.eraId)}
                  className={`p-3 rounded-xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-amber-500/15 border-amber-500/70 shadow-[0_0_15px_rgba(217,119,6,0.2)]'
                      : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900/40'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className="font-heading font-semibold text-xs text-amber-100">
                        {eraName}
                      </span>
                      <span className="text-[11px] font-mono text-amber-400/90 font-medium px-1.5 py-0.2 rounded bg-amber-500/10 border border-amber-500/20">
                        {displayYear}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1.5">
                        <div className="w-16 h-1.5 rounded-full bg-slate-800 overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-amber-500 to-emerald-400 rounded-full"
                            style={{ width: `${Math.min(100, rec.compatibilityScore)}%` }}
                          />
                        </div>
                        <span className="font-mono text-xs font-bold text-amber-300">
                          {rec.compatibilityScore}%
                        </span>
                      </div>
                      <ChevronRight className={`w-4 h-4 transition-transform ${isSelected ? 'rotate-90 text-amber-400' : 'text-slate-600'}`} />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-[11px] text-slate-300 mt-2">
                    <div className="flex items-start gap-1.5">
                      <Award className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="text-slate-500 text-[10px] uppercase font-mono block">Recommended Role</span>
                        <span className="text-amber-200 font-medium">{rec.recommendedRole}</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <Shirt className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="text-slate-500 text-[10px] uppercase font-mono block">Authentic Wardrobe</span>
                        <span className="text-slate-300 line-clamp-1">{rec.wardrobeSuggestion}</span>
                      </div>
                    </div>
                  </div>

                  {rec.rationale && (
                    <p className="text-[11px] text-slate-400 mt-2 pt-1.5 border-t border-slate-800/60 italic">
                      "{rec.rationale}"
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
