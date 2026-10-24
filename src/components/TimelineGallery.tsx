import React, { useState, useEffect } from 'react';
import {
  History,
  Download,
  Eye,
  Sparkles,
  Trash2,
  Columns2,
  LayoutGrid,
  CheckSquare,
  Square,
  SlidersHorizontal,
  Layers,
  ArrowRightLeft,
  Info
} from 'lucide-react';
import { TimeTravelRecord } from '../types/chronos.ts';
import { sound } from '../utils/audio.ts';
import { downloadHistoricalPortrait, ExportFormat } from '../utils/exportImage.ts';
import { TimelineComparisonCard } from './TimelineComparisonCard.tsx';

interface TimelineGalleryProps {
  records: TimeTravelRecord[];
  activeRecordId: string | null;
  onSelectRecord: (record: TimeTravelRecord) => void;
  onDeleteRecord: (recordId: string) => void;
}

export const TimelineGallery: React.FC<TimelineGalleryProps> = ({
  records,
  activeRecordId,
  onSelectRecord,
  onDeleteRecord
}) => {
  // View mode: standard compact grid or side-by-side comparative mode
  const [viewMode, setViewMode] = useState<'grid' | 'side-by-side'>('grid');
  // Default sub-layout for comparison cards: dual columns or slider wipe
  const [comparisonLayout, setComparisonLayout] = useState<'dual' | 'slider'>('dual');
  // Multi-selection state for comparison
  const [selectedRecordIds, setSelectedRecordIds] = useState<Set<string>>(
    () => new Set(records.map((r) => r.id))
  );

  const handleQuickDownload = async (rec: TimeTravelRecord, format: ExportFormat = 'png') => {
    sound.playTick();
    const res = await downloadHistoricalPortrait(rec.generatedImage, {
      format,
      eraId: rec.era.id,
      eraName: rec.era.name,
      eraYear: rec.era.displayYear,
      resolution: '1024',
      quality: 0.95
    });
    if (res.success) {
      sound.playSuccess();
    }
  };

  // Sync selectedRecordIds when records change (e.g. newly synthesized record added)
  useEffect(() => {
    setSelectedRecordIds((prev) => {
      const next = new Set(prev);
      // Auto-include any new record
      records.forEach((r) => {
        if (!prev.has(r.id)) {
          next.add(r.id);
        }
      });
      // Remove any deleted records
      Array.from(next).forEach((id) => {
        if (!records.some((r) => r.id === id)) {
          next.delete(id);
        }
      });
      return next;
    });
  }, [records]);

  if (records.length === 0) return null;

  const toggleSelect = (id: string) => {
    sound.playTick();
    setSelectedRecordIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const selectAll = () => {
    sound.playTick();
    setSelectedRecordIds(new Set(records.map((r) => r.id)));
  };

  const deselectAll = () => {
    sound.playTick();
    setSelectedRecordIds(new Set());
  };

  const selectedCount = selectedRecordIds.size;
  const isAllSelected = selectedCount === records.length && records.length > 0;

  // Filter records currently selected for side-by-side comparison
  const recordsToCompare = records.filter((r) => selectedRecordIds.has(r.id));

  return (
    <div className="bg-[#0f121a]/95 rounded-2xl border border-slate-800 p-5 shadow-2xl relative overflow-hidden">
      {/* Header bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between border-b border-slate-800/80 pb-4 mb-5 gap-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
            <History className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-amber-200 font-heading">
                Hall of Lifetimes — Archived Chronological Jumps
              </h2>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-slate-800 text-amber-300 border border-slate-700">
                {records.length} timeline{records.length > 1 ? 's' : ''}
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Synchronized portraits across civilization with original-to-historical comparative analysis
            </p>
          </div>
        </div>

        {/* View Toggle & Selection Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Side-by-Side vs Grid View Switch */}
          <div className="flex items-center bg-slate-950/90 p-1 rounded-xl border border-slate-800 shadow-inner">
            <button
              type="button"
              onClick={() => {
                sound.playTick();
                setViewMode('grid');
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono flex items-center gap-1.5 transition-all ${
                viewMode === 'grid'
                  ? 'bg-amber-500 text-slate-950 font-semibold shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Grid View</span>
            </button>

            <button
              type="button"
              onClick={() => {
                sound.playTick();
                setViewMode('side-by-side');
                // If no records selected, auto-select all
                if (selectedRecordIds.size === 0) {
                  setSelectedRecordIds(new Set(records.map((r) => r.id)));
                }
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono flex items-center gap-1.5 transition-all ${
                viewMode === 'side-by-side'
                  ? 'bg-amber-500 text-slate-950 font-semibold shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Columns2 className="w-3.5 h-3.5" />
              <span>Side-by-Side</span>
              {selectedCount > 0 && (
                <span
                  className={`ml-1 px-1.5 py-0.2 rounded text-[10px] ${
                    viewMode === 'side-by-side'
                      ? 'bg-slate-950/40 text-amber-950 font-bold'
                      : 'bg-amber-500/20 text-amber-300'
                  }`}
                >
                  {selectedCount}
                </span>
              )}
            </button>
          </div>

          {/* Quick Select Buttons */}
          <div className="flex items-center gap-1 bg-slate-950/70 p-1 rounded-xl border border-slate-800/80 text-xs font-mono">
            <button
              type="button"
              onClick={isAllSelected ? deselectAll : selectAll}
              className="px-2.5 py-1 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors flex items-center gap-1"
              title={isAllSelected ? 'Deselect all records' : 'Select all records for comparison'}
            >
              {isAllSelected ? (
                <>
                  <CheckSquare className="w-3.5 h-3.5 text-amber-400" />
                  <span className="text-[11px]">Deselect All</span>
                </>
              ) : (
                <>
                  <Square className="w-3.5 h-3.5 text-slate-400" />
                  <span className="text-[11px]">Select All ({records.length})</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Side-by-Side Comparison Mode */}
      {viewMode === 'side-by-side' ? (
        <div className="space-y-4">
          {/* Subheader Toolbar for Side-by-Side Comparison */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80 text-xs font-mono">
            <div className="flex items-center gap-2">
              <span className="text-amber-300 font-semibold flex items-center gap-1.5">
                <ArrowRightLeft className="w-3.5 h-3.5 text-amber-400" />
                Comparing: {selectedCount} of {records.length} Timeline{records.length > 1 ? 's' : ''}
              </span>
              <span className="text-slate-500 hidden sm:inline">•</span>
              <span className="text-slate-400 text-[11px] hidden sm:inline">
                Original 2026 Source vs Historical Chrono-Echo
              </span>
            </div>

            {/* Global card mode preference: Dual or Slider */}
            <div className="flex items-center gap-2">
              <span className="text-[11px] text-slate-500">Global View Style:</span>
              <div className="flex items-center bg-slate-900 rounded-lg p-0.5 border border-slate-800 text-[11px]">
                <button
                  type="button"
                  onClick={() => {
                    sound.playTick();
                    setComparisonLayout('dual');
                  }}
                  className={`px-2 py-0.5 rounded transition-all ${
                    comparisonLayout === 'dual'
                      ? 'bg-amber-500/20 text-amber-300 font-semibold'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Dual Columns
                </button>
                <button
                  type="button"
                  onClick={() => {
                    sound.playTick();
                    setComparisonLayout('slider');
                  }}
                  className={`px-2 py-0.5 rounded transition-all ${
                    comparisonLayout === 'slider'
                      ? 'bg-amber-500/20 text-amber-300 font-semibold'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Split Wipe Slider
                </button>
              </div>
            </div>
          </div>

          {/* Quick Record Filter Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-thin">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider shrink-0 mr-1">
              Filter by Jump:
            </span>
            {records.map((r) => {
              const isSelected = selectedRecordIds.has(r.id);
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => toggleSelect(r.id)}
                  className={`px-2.5 py-1 rounded-full text-xs font-mono shrink-0 transition-all flex items-center gap-1.5 border ${
                    isSelected
                      ? 'bg-amber-500/15 border-amber-500/50 text-amber-300 shadow-sm'
                      : 'bg-slate-900/60 border-slate-800 text-slate-500 hover:border-slate-700 hover:text-slate-300'
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      isSelected ? 'bg-amber-400' : 'bg-slate-700'
                    }`}
                  />
                  <span>{r.era.name}</span>
                  <span className="text-[10px] opacity-75">({r.era.displayYear})</span>
                </button>
              );
            })}
          </div>

          {/* Comparison Cards List */}
          {recordsToCompare.length > 0 ? (
            <div className="space-y-4">
              {recordsToCompare.map((record) => (
                <TimelineComparisonCard
                  key={record.id}
                  record={record}
                  isActive={activeRecordId === record.id}
                  isSelected={selectedRecordIds.has(record.id)}
                  onToggleSelect={() => toggleSelect(record.id)}
                  onSelectRecord={onSelectRecord}
                  onDeleteRecord={onDeleteRecord}
                  layoutMode={comparisonLayout}
                />
              ))}
            </div>
          ) : (
            /* Empty state when 0 records selected in Side-by-Side */
            <div className="p-8 rounded-2xl border border-slate-800 bg-slate-950/40 text-center space-y-3">
              <div className="w-10 h-10 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mx-auto">
                <Info className="w-5 h-5" />
              </div>
              <h3 className="font-heading text-sm font-semibold text-slate-200">
                No Records Selected for Side-by-Side Comparison
              </h3>
              <p className="text-xs text-slate-400 max-w-md mx-auto">
                Select one or more archived timelines above to inspect original modern biometrics side-by-side with historical synthesis.
              </p>
              <button
                type="button"
                onClick={selectAll}
                className="px-4 py-2 rounded-xl bg-amber-500 text-slate-950 font-semibold text-xs font-mono hover:bg-amber-400 transition-colors shadow-lg"
              >
                Select All {records.length} Timelines
              </button>
            </div>
          )}
        </div>
      ) : (
        /* Standard Compact Grid View */
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {records.map((rec) => {
            const isActive = activeRecordId === rec.id;
            const isSelected = selectedRecordIds.has(rec.id);

            return (
              <div
                key={rec.id}
                className={`group relative rounded-xl overflow-hidden border transition-all ${
                  isActive
                    ? 'border-amber-500 bg-amber-500/10 shadow-[0_0_15px_rgba(217,119,6,0.25)]'
                    : isSelected
                    ? 'border-slate-700 bg-slate-900/60 hover:border-slate-600'
                    : 'border-slate-800 bg-slate-900/40 hover:border-slate-700'
                }`}
              >
                <div className="aspect-square relative overflow-hidden bg-slate-950">
                  <img
                    src={rec.generatedImage}
                    alt={`Subject in ${rec.era.name}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />

                  {/* Era year badge */}
                  <div className="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-black/70 backdrop-blur-sm text-[9px] font-mono text-amber-300 border border-amber-500/30">
                    {rec.era.displayYear}
                  </div>

                  {/* Selection checkbox button in grid corner */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleSelect(rec.id);
                    }}
                    className={`absolute top-2 right-2 w-6 h-6 rounded-md flex items-center justify-center transition-all ${
                      isSelected
                        ? 'bg-amber-500 text-slate-950 shadow-md'
                        : 'bg-black/60 text-slate-400 border border-slate-700 hover:border-amber-400'
                    }`}
                    title={isSelected ? 'Selected for comparison' : 'Select for comparison'}
                  >
                    <CheckSquare className="w-3.5 h-3.5" />
                  </button>

                  {/* Hover overlay actions */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        sound.playTick();
                        onSelectRecord(rec);
                      }}
                      className="p-2 rounded-lg bg-amber-500 text-slate-950 hover:bg-amber-400 transition-colors shadow-lg"
                      title="View in main canvas"
                    >
                      <Eye className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        sound.playTick();
                        setSelectedRecordIds(new Set([rec.id]));
                        setViewMode('side-by-side');
                      }}
                      className="p-2 rounded-lg bg-cyan-600 text-slate-950 hover:bg-cyan-500 transition-colors shadow-lg"
                      title="Compare side-by-side with original"
                    >
                      <Columns2 className="w-4 h-4 text-white" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleQuickDownload(rec, 'png')}
                      className="p-2 rounded-lg bg-slate-800 text-slate-200 hover:bg-slate-700 hover:text-amber-300 transition-colors shadow-lg"
                      title="Download high-quality portrait (PNG)"
                    >
                      <Download className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onDeleteRecord(rec.id)}
                      className="p-2 rounded-lg bg-red-950/80 text-red-300 hover:bg-red-900 transition-colors shadow-lg"
                      title="Delete record"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="p-2.5 flex items-center justify-between">
                  <div>
                    <div className="font-heading font-semibold text-xs text-slate-200 truncate">
                      {rec.era.name}
                    </div>
                    <div className="text-[10px] text-slate-400 font-mono truncate">
                      {rec.era.location}
                    </div>
                  </div>

                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800/80 text-amber-400 border border-slate-700">
                    Δ {Math.abs(2026 - rec.era.year)}y
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
