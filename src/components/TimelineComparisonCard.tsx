import React, { useState, useRef, useCallback, useEffect } from 'react';
import {
  Download,
  Eye,
  Trash2,
  Sparkles,
  User,
  SlidersHorizontal,
  Columns2,
  Calendar,
  MapPin,
  Check,
  Clock,
  ArrowRight,
  Activity
} from 'lucide-react';
import { TimeTravelRecord } from '../types/chronos.ts';
import { sound } from '../utils/audio.ts';
import { downloadHistoricalPortrait, ExportFormat } from '../utils/exportImage.ts';
import { calculateTemporalStability } from '../utils/temporalDrift.ts';

interface TimelineComparisonCardProps {
  record: TimeTravelRecord;
  isActive: boolean;
  isSelected: boolean;
  onToggleSelect: () => void;
  onSelectRecord: (record: TimeTravelRecord) => void;
  onDeleteRecord: (recordId: string) => void;
  layoutMode?: 'dual' | 'slider';
}

export const TimelineComparisonCard: React.FC<TimelineComparisonCardProps> = ({
  record,
  isActive,
  isSelected,
  onToggleSelect,
  onSelectRecord,
  onDeleteRecord,
  layoutMode: initialLayoutMode = 'dual'
}) => {
  const [cardMode, setCardMode] = useState<'dual' | 'slider'>(initialLayoutMode);
  const [sliderPosition, setSliderPosition] = useState<number>(50); // percentage 0 - 100
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [showExportMenu, setShowExportMenu] = useState<boolean>(false);
  const sliderContainerRef = useRef<HTMLDivElement>(null);
  const exportMenuRef = useRef<HTMLDivElement>(null);
  const stability = calculateTemporalStability(record.editCount || 0);

  useEffect(() => {
    setCardMode(initialLayoutMode);
  }, [initialLayoutMode]);

  useEffect(() => {
    if (!showExportMenu) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (exportMenuRef.current && !exportMenuRef.current.contains(e.target as Node)) {
        setShowExportMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showExportMenu]);

  const handleDownload = async (format: ExportFormat) => {
    setIsExporting(true);
    sound.playTick();
    try {
      const res = await downloadHistoricalPortrait(record.generatedImage, {
        format,
        eraId: record.era.id,
        eraName: record.era.name,
        eraYear: record.era.displayYear,
        resolution: '1024',
        quality: 0.95
      });
      if (res.success) {
        sound.playSuccess();
      }
    } finally {
      setIsExporting(false);
      setShowExportMenu(false);
    }
  };

  // Calculate chronological distance
  const currentYear = 2026;
  const distanceYears = Math.abs(currentYear - record.era.year);
  const direction = record.era.year < currentYear ? 'past' : 'future';

  // Handle pointer drag for split slider
  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging && e.buttons !== 1) return;
    if (!sliderContainerRef.current) return;

    const rect = sliderContainerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const percentage = Math.round((x / rect.width) * 100);
    setSliderPosition(percentage);
  }, [isDragging]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    handlePointerMove(e);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(false);
    try {
      (e.target as HTMLElement).releasePointerCapture?.(e.pointerId);
    } catch {
      // ignore
    }
  };

  return (
    <div
      className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
        isActive
          ? 'border-amber-500/80 bg-slate-900/90 shadow-[0_0_25px_rgba(217,119,6,0.18)]'
          : isSelected
          ? 'border-slate-700 bg-slate-900/60 shadow-lg'
          : 'border-slate-800/80 bg-[#0d1017]/80 opacity-75 hover:opacity-100'
      }`}
    >
      {/* Card Header */}
      <div className="px-4 py-3 border-b border-slate-800/80 flex flex-wrap items-center justify-between gap-2 bg-slate-950/40">
        <div className="flex items-center gap-3">
          {/* Checkbox selector */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              sound.playTick();
              onToggleSelect();
            }}
            className={`w-6 h-6 rounded-md flex items-center justify-center border transition-all ${
              isSelected
                ? 'bg-amber-500 border-amber-400 text-slate-950 font-bold'
                : 'border-slate-700 bg-slate-800/60 text-transparent hover:border-slate-500'
            }`}
            title={isSelected ? 'Remove from comparison' : 'Include in comparison'}
            aria-label="Toggle comparison selection"
          >
            <Check className="w-3.5 h-3.5 stroke-[3]" />
          </button>

          <div>
            <div className="flex items-center gap-2">
              <span className="font-heading font-semibold text-sm text-slate-100">
                {record.era.name}
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-amber-500/15 border border-amber-500/30 text-amber-300">
                {record.era.displayYear}
              </span>
              {isActive && (
                <span className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  ACTIVE CANVAS
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-400 font-mono mt-0.5">
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3 text-slate-500" />
                {record.era.location}
              </span>
              <span className="text-slate-600">•</span>
              <span className="flex items-center gap-1 text-cyan-400/90">
                <Clock className="w-3 h-3" />
                Δ {distanceYears.toLocaleString()} yrs {direction === 'past' ? 'BCE/Past' : 'Future'}
              </span>
              <span className="text-slate-600">•</span>
              <span
                className="flex items-center gap-1 font-semibold"
                style={{ color: stability.primaryColor }}
                title={`${stability.statusLabel} (${stability.editCount} edits)`}
              >
                <Activity className="w-3 h-3" />
                <span>{stability.stabilityPercent}% Stability</span>
                {stability.editCount > 0 && (
                  <span className="text-slate-500 font-normal">({stability.editCount} edit{stability.editCount === 1 ? '' : 's'})</span>
                )}
              </span>
            </div>
          </div>
        </div>

        {/* Card actions & layout toggle */}
        <div className="flex items-center gap-2">
          {/* View mode toggle: Dual Pane vs Split Wipe */}
          <div className="flex items-center bg-slate-950/80 p-0.5 rounded-lg border border-slate-800 text-[11px] font-mono">
            <button
              type="button"
              onClick={() => {
                sound.playTick();
                setCardMode('dual');
              }}
              className={`px-2 py-1 rounded flex items-center gap-1 transition-all ${
                cardMode === 'dual'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Dual Columns (Side-by-Side)"
            >
              <Columns2 className="w-3 h-3" />
              <span className="hidden sm:inline">Dual</span>
            </button>
            <button
              type="button"
              onClick={() => {
                sound.playTick();
                setCardMode('slider');
              }}
              className={`px-2 py-1 rounded flex items-center gap-1 transition-all ${
                cardMode === 'slider'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Interactive Split Slider Wipe"
            >
              <SlidersHorizontal className="w-3 h-3" />
              <span className="hidden sm:inline">Slider</span>
            </button>
          </div>

          {/* Quick buttons */}
          <button
            type="button"
            onClick={() => {
              sound.playTick();
              onSelectRecord(record);
            }}
            className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20 hover:bg-amber-500 hover:text-slate-950 transition-colors"
            title="Load this timeline into main canvas"
          >
            <Eye className="w-3.5 h-3.5" />
          </button>

          {/* High-Quality Download Menu */}
          <div className="relative" ref={exportMenuRef}>
            <button
              type="button"
              onClick={() => {
                sound.playTick();
                setShowExportMenu(!showExportMenu);
              }}
              disabled={isExporting}
              className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-amber-300 transition-colors flex items-center gap-1"
              title="Download portrait as high-quality PNG or JPEG"
            >
              <Download className={`w-3.5 h-3.5 ${isExporting ? 'animate-bounce text-amber-400' : ''}`} />
            </button>

            {showExportMenu && (
              <div className="absolute right-0 top-full mt-1.5 w-48 p-2 rounded-xl bg-slate-950 border border-amber-500/30 shadow-2xl z-50 animate-fade-in text-xs font-mono">
                <div className="text-[10px] uppercase text-slate-400 font-bold px-2 py-1 border-b border-slate-800 mb-1">
                  Export Portrait
                </div>
                <button
                  type="button"
                  onClick={() => handleDownload('png')}
                  className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-amber-500/20 text-slate-200 hover:text-amber-300 flex items-center justify-between transition-colors"
                >
                  <span>Lossless PNG</span>
                  <span className="text-[9px] text-amber-400/80 bg-amber-950/50 px-1 rounded">HD</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDownload('jpeg')}
                  className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-amber-500/20 text-slate-200 hover:text-amber-300 flex items-center justify-between transition-colors"
                >
                  <span>95% Quality JPEG</span>
                  <span className="text-[9px] text-cyan-400/80 bg-cyan-950/50 px-1 rounded">JPG</span>
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => onDeleteRecord(record.id)}
            className="p-1.5 rounded-lg bg-red-950/40 text-red-400 border border-red-900/40 hover:bg-red-900/60 transition-colors"
            title="Delete this jump record"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Comparison Viewport */}
      <div className="p-4">
        {cardMode === 'dual' ? (
          /* Dual Columns (Side-by-Side) */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
            {/* Left: Original Portrait */}
            <div className="flex flex-col space-y-2">
              <div className="flex items-center justify-between text-xs font-mono text-slate-400 px-1">
                <span className="flex items-center gap-1.5 text-slate-300 font-semibold">
                  <User className="w-3.5 h-3.5 text-cyan-400" />
                  Original Modern Anchor
                </span>
                <span className="text-[10px] text-cyan-400/80 bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-800/40">
                  2026 Prime Epoch
                </span>
              </div>

              <div className="relative aspect-square rounded-xl overflow-hidden bg-slate-950 border border-slate-800/90 shadow-inner group">
                <img
                  src={record.originalImage}
                  alt="Original modern portrait"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 pointer-events-none" />
                <div className="absolute bottom-2 left-2 px-2 py-1 rounded bg-black/75 backdrop-blur-md text-[10px] font-mono text-slate-300 border border-slate-700">
                  Biometric Reference
                </div>
              </div>
            </div>

            {/* Right: Historical Synthesized Portrait */}
            <div className="flex flex-col space-y-2">
              <div className="flex items-center justify-between text-xs font-mono text-slate-400 px-1">
                <span className="flex items-center gap-1.5 text-amber-200 font-semibold">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  Historical Synthesized Portrait
                </span>
                <span className="text-[10px] text-amber-300 bg-amber-950/40 px-2 py-0.5 rounded border border-amber-800/40">
                  {record.era.displayYear}
                </span>
              </div>

              <div className="relative aspect-square rounded-xl overflow-hidden bg-slate-950 border border-amber-500/40 shadow-inner group">
                <img
                  src={record.generatedImage}
                  alt={`Synthesized portrait in ${record.era.name}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 pointer-events-none" />
                <div className="absolute bottom-2 left-2 px-2 py-1 rounded bg-black/75 backdrop-blur-md text-[10px] font-mono text-amber-300 border border-amber-500/40 truncate max-w-[85%]">
                  {record.era.photoMedium || record.era.artStyle}
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Interactive Split Slider Wipe */
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-mono px-1">
              <span className="text-cyan-400 flex items-center gap-1 font-semibold">
                <User className="w-3.5 h-3.5" /> Modern (Left)
              </span>
              <span className="text-slate-400 text-[11px]">
                Drag or hover slider to compare facial preservation
              </span>
              <span className="text-amber-300 flex items-center gap-1 font-semibold">
                Historical (Right) <Sparkles className="w-3.5 h-3.5" />
              </span>
            </div>

            <div
              ref={sliderContainerRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              className="relative w-full aspect-[16/10] sm:aspect-[2/1] rounded-xl overflow-hidden bg-slate-950 border border-slate-800 select-none cursor-ew-resize touch-none shadow-2xl"
            >
              {/* Background Layer: Historical Image */}
              <img
                src={record.generatedImage}
                alt="Historical synthesized version"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover"
              />

              {/* Foreground Layer: Original Image clipped */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{
                  clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)`
                }}
              >
                <img
                  src={record.originalImage}
                  alt="Original modern anchor portrait"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>

              {/* Slider Divider Bar & Handle */}
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.8)] z-10"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-slate-950 border-2 border-amber-400 text-amber-300 shadow-[0_0_15px_rgba(251,191,36,0.5)] flex items-center justify-center font-mono text-[10px] font-bold">
                  ↔
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute top-3 left-3 px-2 py-0.5 rounded bg-black/75 backdrop-blur-md text-[10px] font-mono text-cyan-300 border border-cyan-500/40 pointer-events-none">
                ORIGINAL (2026)
              </div>
              <div className="absolute top-3 right-3 px-2 py-0.5 rounded bg-black/75 backdrop-blur-md text-[10px] font-mono text-amber-300 border border-amber-500/40 pointer-events-none">
                {record.era.name.toUpperCase()} ({record.era.displayYear})
              </div>
            </div>

            {/* Accessible range slider control */}
            <div className="flex items-center gap-3 px-2">
              <span className="text-[10px] font-mono text-slate-500">Wipe Ratio:</span>
              <input
                type="range"
                min="0"
                max="100"
                value={sliderPosition}
                onChange={(e) => setSliderPosition(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
                aria-label="Image comparison split position"
              />
              <span className="text-[10px] font-mono text-amber-400 w-10 text-right">
                {sliderPosition}%
              </span>
            </div>
          </div>
        )}

        {/* Lore & Biometric Summary */}
        <div className="mt-4 pt-3 border-t border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs">
          <p className="text-slate-400 text-[11px] leading-relaxed line-clamp-2 max-w-2xl">
            {record.lore}
          </p>
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800/80 text-slate-300 border border-slate-700">
              Style: {record.era.artStyle.split('&')[0]}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
