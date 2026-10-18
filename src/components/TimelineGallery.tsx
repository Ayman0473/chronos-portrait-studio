import React from 'react';
import { History, Download, Eye, Sparkles, Trash2 } from 'lucide-react';
import { TimeTravelRecord } from '../types/chronos.ts';
import { sound } from '../utils/audio.ts';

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
  if (records.length === 0) return null;

  return (
    <div className="bg-[#0f121a]/90 rounded-2xl border border-slate-800 p-5 shadow-xl relative overflow-hidden">
      <div className="flex items-center justify-between border-b border-slate-800/80 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <History className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-amber-200 font-heading">
              Hall of Lifetimes — Archived Chronological Jumps
            </h2>
            <p className="text-xs text-slate-400">
              Your synchronized portraits across human civilization ({records.length} timeline{records.length > 1 ? 's' : ''})
            </p>
          </div>
        </div>

        <span className="text-xs font-mono text-amber-400/90 flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5" /> Multi-Era Continuum
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {records.map((rec) => {
          const isActive = activeRecordId === rec.id;
          return (
            <div
              key={rec.id}
              className={`group relative rounded-xl overflow-hidden border transition-all ${
                isActive
                  ? 'border-amber-500 bg-amber-500/10 shadow-[0_0_15px_rgba(217,119,6,0.25)]'
                  : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
              }`}
            >
              <div className="aspect-square relative overflow-hidden bg-slate-950">
                <img
                  src={rec.generatedImage}
                  alt={`Subject in ${rec.era.name}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-black/70 backdrop-blur-sm text-[9px] font-mono text-amber-300 border border-amber-500/30">
                  {rec.era.displayYear}
                </div>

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

                  <a
                    href={rec.generatedImage}
                    download={`chronos_${rec.era.id}.png`}
                    className="p-2 rounded-lg bg-slate-800 text-slate-200 hover:bg-slate-700 transition-colors shadow-lg"
                    title="Download portrait"
                  >
                    <Download className="w-4 h-4" />
                  </a>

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

              <div className="p-2.5">
                <div className="font-heading font-semibold text-xs text-slate-200 truncate">
                  {rec.era.name}
                </div>
                <div className="text-[10px] text-slate-400 font-mono truncate">
                  {rec.era.location}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
