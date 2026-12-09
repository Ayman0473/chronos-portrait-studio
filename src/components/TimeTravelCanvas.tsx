import React, { useState, useRef, useEffect } from 'react';
import {
  Sparkles,
  Download,
  Maximize2,
  RefreshCw,
  FileText,
  SplitSquareVertical,
  SlidersHorizontal,
  ChevronDown,
  Check,
  FileImage,
  Layers,
  Sparkle,
  Image as ImageIcon
} from 'lucide-react';
import { HistoricalEra } from '../types/chronos.ts';
import { sound } from '../utils/audio.ts';
import {
  downloadHistoricalPortrait,
  ExportFormat,
  ExportResolution
} from '../utils/exportImage.ts';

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
  subjectName?: string;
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
  modelUsed = 'Chronos Diffusion Engine',
  subjectName
}) => {
  const [sliderPos, setSliderPos] = useState(50);
  const [isDraggingSlider, setIsDraggingSlider] = useState(false);
  const [showSplit, setShowSplit] = useState(true);

  // Download export state
  const [showDownloadMenu, setShowDownloadMenu] = useState(false);
  const [exportFormat, setExportFormat] = useState<ExportFormat>('png');
  const [exportResolution, setExportResolution] = useState<ExportResolution>('1024');
  const [isExporting, setIsExporting] = useState(false);
  const [downloadFeedback, setDownloadFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const downloadMenuRef = useRef<HTMLDivElement>(null);

  // Close download dropdown if clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (downloadMenuRef.current && !downloadMenuRef.current.contains(e.target as Node)) {
        setShowDownloadMenu(false);
      }
    };
    if (showDownloadMenu) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showDownloadMenu]);

  const handleSliderMove = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percentage = Math.round((x / rect.width) * 100);
    setSliderPos(percentage);
  };

  const handleExportDownload = async (targetFormat: ExportFormat = exportFormat, targetRes: ExportResolution = exportResolution) => {
    if (!generatedImage || isExporting) return;
    setIsExporting(true);
    sound.playTick();

    try {
      const result = await downloadHistoricalPortrait(generatedImage, {
        format: targetFormat,
        resolution: targetRes,
        eraId: era.id,
        eraName: era.name,
        eraYear: era.displayYear,
        subjectName,
        quality: 0.95
      });

      if (result.success) {
        sound.playSuccess();
        setDownloadFeedback({
          type: 'success',
          text: `Saved ${result.filename} (${result.sizeKb} KB, ${result.width}x${result.height})`
        });
      } else {
        setDownloadFeedback({
          type: 'error',
          text: result.error || 'Failed to download portrait file'
        });
      }
    } catch (err) {
      setDownloadFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Export failed'
      });
    } finally {
      setIsExporting(false);
      setShowDownloadMenu(false);
      setTimeout(() => {
        setDownloadFeedback(null);
      }, 4500);
    }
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

        {generatedImage && (
          <div className="flex items-center gap-2 relative">
            {originalImage && (
              <button
                type="button"
                onClick={() => {
                  sound.playTick();
                  setShowSplit(!showSplit);
                }}
                className={`px-2.5 py-1.5 rounded-lg border text-xs font-mono flex items-center gap-1.5 transition-colors ${
                  showSplit
                    ? 'bg-amber-500/20 border-amber-500/40 text-amber-300'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                <SplitSquareVertical className="w-3.5 h-3.5" />
                <span>{showSplit ? 'Split View' : 'Full Result'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={onOpenPassport}
              className="px-2.5 py-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-300 text-xs font-mono flex items-center gap-1.5 transition-colors"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Temporal Visa</span>
            </button>

            {/* High-Quality Download Dropdown Menu */}
            <div className="relative" ref={downloadMenuRef}>
              <div className="flex items-center rounded-lg bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-slate-950 font-bold text-xs shadow-[0_0_15px_rgba(217,119,6,0.25)] transition-all">
                <button
                  type="button"
                  onClick={() => handleExportDownload(exportFormat, exportResolution)}
                  disabled={isExporting}
                  className="px-3 py-1.5 flex items-center gap-1.5 transition-opacity disabled:opacity-60"
                  title={`Download high-quality ${exportFormat.toUpperCase()} portrait (${exportResolution === '2048' ? '2K' : 'HD'})`}
                >
                  <Download className={`w-3.5 h-3.5 ${isExporting ? 'animate-bounce' : ''}`} />
                  <span>Download {exportFormat.toUpperCase()}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    sound.playTick();
                    setShowDownloadMenu(!showDownloadMenu);
                  }}
                  className="px-1.5 py-1.5 border-l border-amber-700/50 hover:bg-amber-500 text-slate-950 transition-colors rounded-r-lg"
                  title="Choose export format (JPEG/PNG) and resolution"
                >
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Download Configuration Popover */}
              {showDownloadMenu && (
                <div className="absolute right-0 top-full mt-2 w-72 p-3.5 rounded-xl bg-[#121622] border border-amber-500/40 shadow-2xl z-50 animate-fade-in text-slate-200">
                  <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-slate-800">
                    <span className="text-xs font-semibold text-amber-300 font-heading flex items-center gap-1.5">
                      <ImageIcon className="w-3.5 h-3.5" /> Export Historical Portrait
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">High-Res Device Save</span>
                  </div>

                  {/* Format Selector: PNG vs JPEG */}
                  <div className="space-y-1.5 mb-3">
                    <label className="text-[11px] font-mono text-slate-300 block">Select Format:</label>
                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          sound.playTick();
                          setExportFormat('png');
                        }}
                        className={`p-2 rounded-lg border text-left flex flex-col gap-0.5 transition-all ${
                          exportFormat === 'png'
                            ? 'bg-amber-500/20 border-amber-500/60 text-amber-200 shadow-sm'
                            : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold font-mono">PNG</span>
                          {exportFormat === 'png' && <Check className="w-3 h-3 text-amber-400" />}
                        </div>
                        <span className="text-[10px] text-slate-400 leading-tight">Lossless & pristine</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          sound.playTick();
                          setExportFormat('jpeg');
                        }}
                        className={`p-2 rounded-lg border text-left flex flex-col gap-0.5 transition-all ${
                          exportFormat === 'jpeg'
                            ? 'bg-amber-500/20 border-amber-500/60 text-amber-200 shadow-sm'
                            : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold font-mono">JPEG</span>
                          {exportFormat === 'jpeg' && <Check className="w-3 h-3 text-amber-400" />}
                        </div>
                        <span className="text-[10px] text-slate-400 leading-tight">95% High-Quality</span>
                      </button>
                    </div>
                  </div>

                  {/* Resolution Selector: 1024x1024 vs 2048x2048 */}
                  <div className="space-y-1.5 mb-3.5">
                    <label className="text-[11px] font-mono text-slate-300 block">Resolution Quality:</label>
                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          sound.playTick();
                          setExportResolution('1024');
                        }}
                        className={`px-2 py-1.5 rounded-lg border text-xs font-mono text-center transition-all ${
                          exportResolution === '1024'
                            ? 'bg-cyan-500/20 border-cyan-500/60 text-cyan-200'
                            : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                        }`}
                      >
                        Standard HD (1024²)
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          sound.playTick();
                          setExportResolution('2048');
                        }}
                        className={`px-2 py-1.5 rounded-lg border text-xs font-mono text-center transition-all ${
                          exportResolution === '2048'
                            ? 'bg-cyan-500/20 border-cyan-500/60 text-cyan-200'
                            : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                        }`}
                      >
                        Ultra 2K (2048²)
                      </button>
                    </div>
                  </div>

                  {/* Direct Action Trigger Buttons */}
                  <div className="space-y-1.5 pt-1 border-t border-slate-800/80">
                    <button
                      type="button"
                      onClick={() => handleExportDownload('png', exportResolution)}
                      disabled={isExporting}
                      className="w-full py-2 px-3 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs font-mono flex items-center justify-center gap-1.5 shadow-md transition-all active:scale-[0.98]"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download as PNG (Lossless)</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleExportDownload('jpeg', exportResolution)}
                      disabled={isExporting}
                      className="w-full py-2 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs font-mono flex items-center justify-center gap-1.5 border border-slate-700 transition-all active:scale-[0.98]"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download as JPEG (95% Photo Quality)</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Download Status Toast / Banner */}
      {downloadFeedback && (
        <div
          className={`mb-3 p-2.5 rounded-xl border text-xs font-mono flex items-center justify-between gap-2 animate-fade-in ${
            downloadFeedback.type === 'success'
              ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-200'
              : 'bg-red-950/60 border-red-500/40 text-red-200'
          }`}
        >
          <div className="flex items-center gap-2 truncate">
            {downloadFeedback.type === 'success' ? (
              <Check className="w-4 h-4 text-emerald-400 shrink-0" />
            ) : (
              <span className="w-2 h-2 rounded-full bg-red-400 shrink-0" />
            )}
            <span className="truncate">{downloadFeedback.text}</span>
          </div>
          <button
            type="button"
            onClick={() => setDownloadFeedback(null)}
            className="text-slate-400 hover:text-white px-1 text-[11px]"
          >
            ✕
          </button>
        </div>
      )}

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
              Weaving authentic {era.artStyle} and period garments while locking facial biometrics with the Chronos Temporal Synthesis Engine.
            </p>
          </div>
        ) : generatedImage ? (
          /* Rendered Result / Split Slider */
          showSplit && originalImage ? (
            <div
              className="relative w-full h-full cursor-ew-resize overflow-hidden"
              onMouseMove={(e) => isDraggingSlider && handleSliderMove(e)}
              onMouseDown={(e) => {
                setIsDraggingSlider(true);
                handleSliderMove(e);
              }}
              onMouseUp={() => setIsDraggingSlider(false)}
              onMouseLeave={() => setIsDraggingSlider(false)}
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

              {/* Original Portrait (Clipped Foreground without squashing) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{
                  clipPath: `polygon(0 0, ${sliderPos}% 0, ${sliderPos}% 100%, 0 100%)`
                }}
              >
                <img
                  src={originalImage}
                  alt="Original portrait"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 px-2 py-0.5 rounded bg-black/75 backdrop-blur-sm text-[10px] font-mono text-slate-300 border border-slate-700">
                  ORIGINAL 2026
                </div>
              </div>

              {/* Slider Divider Line */}
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-amber-400 shadow-[0_0_15px_rgba(251,191,36,0.8)] pointer-events-none"
                style={{ left: `${sliderPos}%` }}
              />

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

      {/* Primary Trigger & Export Bar when result exists */}
      {generatedImage && (
        <div className="mt-4 flex flex-col md:flex-row items-center justify-between gap-3 pt-3 border-t border-slate-800">
          <div className="text-xs text-slate-400 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
            <span className="truncate">Temporal likeness anchored into {era.name} archive.</span>
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto justify-end">
            {/* Quick PNG download */}
            <button
              type="button"
              onClick={() => handleExportDownload('png', exportResolution)}
              disabled={isExporting}
              className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-amber-500/50 text-slate-300 hover:text-amber-300 text-xs font-mono flex items-center gap-1.5 transition-all"
              title="Download portrait as high-resolution PNG"
            >
              <Download className="w-3.5 h-3.5 text-amber-400" />
              <span>Save PNG</span>
            </button>

            {/* Quick JPEG download */}
            <button
              type="button"
              onClick={() => handleExportDownload('jpeg', exportResolution)}
              disabled={isExporting}
              className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-amber-500/50 text-slate-300 hover:text-amber-300 text-xs font-mono flex items-center gap-1.5 transition-all"
              title="Download portrait as high-quality 95% JPEG"
            >
              <Download className="w-3.5 h-3.5 text-cyan-400" />
              <span>Save JPEG</span>
            </button>

            <button
              type="button"
              onClick={onGenerate}
              disabled={isGenerating || !canGenerate}
              className="py-1.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-amber-500/40 text-amber-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isGenerating ? 'animate-spin' : ''}`} />
              <span>Re-synthesize ({modelUsed})</span>
            </button>
          </div>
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
