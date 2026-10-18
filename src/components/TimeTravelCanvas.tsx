import React, { useState } from 'react';
import { Sparkles, Download, Maximize2, RefreshCw, FileText, SplitSquareVertical, SlidersHorizontal } from 'lucide-react';
import { HistoricalEra } from '../types/chronos.ts';
import { sound } from '../utils/audio.ts';

interface TimeTravelCanvasProps {
  originalImage: string | null;
  generatedImage: string | null;
  isGenerating: boolean;
  era: HistoricalEra;
  lore: string;
  onGenerate: () => void;
  onOpenPassport: () => void;
  canGenerate: boolean;
  modelUsed?: string;
}

export const TimeTravelCanvas: React.FC<TimeTravelCanvasProps> = ({
  originalImage,
  generatedImage,
  isGenerating,
  era,
  lore,
  onGenerate,
  onOpenPassport,
  canGenerate,
  modelUsed = 'gemini-nano-banana-2.1'
}) => {
  const [sliderPos, setSliderPos] = useState(50);
  const [isDraggingSlider, setIsDraggingSlider] = useState(false);
  const [showSplit, setShowSplit] = useState(true);

  const handleSliderMove = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percentage = Math.round((x / rect.width) * 100);
    setSliderPos(percentage);
  };

  const handleDownload = () => {
    if (!generatedImage) return;
    sound.playSuccess();
    const link = document.createElement('a');
    link.href = generatedImage;
    link.download = `chronos_${era.id}_${Date.now()}.png`;
    link.click();
  };

  return (
    <div className="bg-[#0f121a]/90 rounded-2xl border border-amber-900/40 p-5 shadow-2xl relative overflow-hidden">
      {/* Canvas Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-3 mb-4">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-amber-200 font-heading flex items-center gap-2">
            3. Temporal Observation Rift
            {generatedImage && (
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                SYNTHESIS COMPLETE ({modelUsed})
              </span>
            )}
          </h2>
          <p className="text-xs text-slate-400">
            Destination: <span className="text-amber-300 font-semibold">{era.name} ({era.displayYear})</span> — {era.location}
          </p>
        </div>

        {generatedImage && originalImage && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                sound.playTick();
                setShowSplit(!showSplit);
              }}
              className={`px-2.5 py-1 rounded-lg border text-xs font-mono flex items-center gap-1.5 transition-colors ${
                showSplit
                  ? 'bg-amber-500/20 border-amber-500/40 text-amber-300'
                  : 'bg-slate-900 border-slate-800 text-slate-400'
              }`}
            >
              <SplitSquareVertical className="w-3.5 h-3.5" />
              <span>{showSplit ? 'Split View' : 'Full Result'}</span>
            </button>

            <button
              type="button"
              onClick={onOpenPassport}
              className="px-2.5 py-1 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-300 text-xs font-mono flex items-center gap-1.5 transition-colors"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Temporal Visa</span>
            </button>

            <button
              type="button"
              onClick={handleDownload}
              className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 transition-colors"
              title="Download High-Res Historical Portrait"
            >
              <Download className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Main Visual Display */}
      <div className="relative w-full aspect-square max-w-[580px] mx-auto rounded-2xl overflow-hidden border-2 border-amber-500/30 bg-slate-950 shadow-[0_0_35px_rgba(217,119,6,0.15)] select-none">
        {isGenerating ? (
          /* Loading / Temporal Wormhole animation */
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-[#090b10] to-[#121622]">
            <div className="relative w-24 h-24 mb-6">
              <div className="absolute inset-0 rounded-full border-4 border-amber-500/20 animate-ping" />
              <div className="absolute inset-2 rounded-full border-2 border-t-amber-400 border-r-amber-500 border-b-transparent border-l-transparent animate-spin" />
              <div className="absolute inset-5 rounded-full border-2 border-dashed border-emerald-400 animate-spin-reverse" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-amber-400 animate-pulse" />
              </div>
            </div>

            <h3 className="font-heading text-lg font-bold text-amber-100 tracking-wider">
              Displacing Subject Across Time
            </h3>
            <p className="text-xs text-amber-400 font-mono mt-1">
              Materializing in {era.name} ({era.displayYear})...
            </p>
            <p className="text-xs text-slate-400 max-w-sm mt-3 font-mono-code leading-relaxed">
              Weaving authentic {era.artStyle} and period garments while locking facial biometrics with gemini-nano-banana-2.1.
            </p>
          </div>
        ) : generatedImage ? (
          /* Rendered Result / Split Slider */
          showSplit && originalImage ? (
            <div
              className="relative w-full h-full cursor-ew-resize overflow-hidden"
              onMouseMove={(e) => isDraggingSlider && handleSliderMove(e)}
              onMouseDown={() => setIsDraggingSlider(true)}
              onMouseUp={() => setIsDraggingSlider(false)}
              onTouchMove={handleSliderMove}
              onClick={handleSliderMove}
            >
              {/* Historical Result (Full Background) */}
              <img
                src={generatedImage}
                alt={`Subject in ${era.name}`}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover"
              />

              {/* Original Portrait (Clipped Foreground) */}
              <div
                className="absolute inset-y-0 left-0 overflow-hidden border-r-2 border-amber-400 shadow-[0_0_15px_rgba(251,191,36,0.8)]"
                style={{ width: `${sliderPos}%` }}
              >
                <img
                  src={originalImage}
                  alt="Original portrait"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover max-w-none"
                  style={{ width: '100%', height: '100%', minWidth: '100%' }}
                />
                <div className="absolute top-3 left-3 px-2 py-0.5 rounded bg-black/75 backdrop-blur-sm text-[10px] font-mono text-slate-300 border border-slate-700">
                  ORIGINAL 2026
                </div>
              </div>

              {/* Slider Handle */}
              <div
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-amber-500 border-2 border-slate-950 text-slate-950 flex items-center justify-center shadow-xl pointer-events-none"
                style={{ left: `${sliderPos}%` }}
              >
                <SlidersHorizontal className="w-4 h-4" />
              </div>

              <div className="absolute top-3 right-3 px-2 py-0.5 rounded bg-black/75 backdrop-blur-sm text-[10px] font-mono text-amber-300 border border-amber-500/30">
                {era.displayYear}
              </div>
            </div>
          ) : (
            <div className="relative w-full h-full group">
              <img
                src={generatedImage}
                alt={`Subject in ${era.name}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 right-3 px-2 py-0.5 rounded bg-black/75 backdrop-blur-sm text-[10px] font-mono text-amber-300 border border-amber-500/30">
                {era.name} ({era.displayYear})
              </div>
            </div>
          )
        ) : (
          /* Empty / Standby State */
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-[#090b10] to-[#0f121a]">
            {originalImage ? (
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 rounded-2xl overflow-hidden border border-amber-500/40 mb-3 shadow-[0_0_15px_rgba(217,119,6,0.2)]">
                  <img
                    src={originalImage}
                    alt="Ready subject"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-heading text-base font-semibold text-amber-100">
                  Timeline Calibrated for {era.name}
                </h3>
                <p className="text-xs text-slate-400 max-w-xs mt-1">
                  Ready to transport subject into {era.displayYear} with authentic {era.artStyle}.
                </p>
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={onGenerate}
                    className="py-3 px-6 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-sm tracking-wide shadow-[0_0_25px_rgba(217,119,6,0.35)] transition-all flex items-center gap-2 transform active:scale-95"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Initiate Temporal Jump ({modelUsed})</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center">
                <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-3">
                  <Sparkles className="w-7 h-7" />
                </div>
                <h3 className="font-heading text-base font-semibold text-slate-200">
                  Temporal Rift Awaiting Anchor
                </h3>
                <p className="text-xs text-slate-500 max-w-xs mt-1">
                  Upload a photo or select a voyager preset above to ignite the temporal displacement engine.
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Primary Trigger when result exists to re-synthesize */}
      {generatedImage && (
        <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-slate-800">
          <div className="text-xs text-slate-400 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>Temporal likeness anchored into {era.name} archive.</span>
          </div>

          <button
            type="button"
            onClick={onGenerate}
            disabled={isGenerating || !canGenerate}
            className="w-full sm:w-auto py-2 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 border border-amber-500/40 text-amber-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isGenerating ? 'animate-spin' : ''}`} />
            <span>Re-synthesize Era ({modelUsed})</span>
          </button>
        </div>
      )}

      {/* Historical Lore Card */}
      {lore && (
        <div className="mt-4 p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/80 text-xs">
          <div className="text-[11px] font-mono text-amber-400/90 uppercase tracking-wider mb-1 flex items-center gap-1.5">
            <Sparkles className="w-3 h-3 text-amber-400" /> Archival Record & Lore
          </div>
          <p className="text-slate-300 leading-relaxed italic font-serif">
            "{lore}"
          </p>
        </div>
      )}
    </div>
  );
};
