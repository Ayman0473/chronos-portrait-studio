import React from 'react';
import { Compass, Clock, Users, ShieldAlert, Sparkles, MapPin, ArrowRight, Activity } from 'lucide-react';
import type { HistoricalEra } from '../types/chronos.ts';
import { HISTORICAL_ERAS } from '../data/eras.ts';
import { calculateTemporalDisplacement, formatHistoricalYear } from '../utils/timeline.ts';
import { sound } from '../utils/audio.ts';

interface TemporalDistanceTimelineProps {
  selectedEra: HistoricalEra;
  currentYear?: number;
  onSelectWaypointEra?: (era: HistoricalEra) => void;
}

export const TemporalDistanceTimeline: React.FC<TemporalDistanceTimelineProps> = ({
  selectedEra,
  currentYear = 2026,
  onSelectWaypointEra,
}) => {
  const displacement = calculateTemporalDisplacement(selectedEra.year, currentYear);
  const approxGenerations = Math.max(1, Math.round(displacement.yearsDelta / 30));

  // Determine timeline percentage positions between -1400 (antiquity limit) and 2026 (present)
  const minTimelineYear = -1400;
  const maxTimelineYear = 2026;
  const totalYearSpan = maxTimelineYear - minTimelineYear;

  const getPositionPercent = (year: number) => {
    const clamped = Math.max(minTimelineYear, Math.min(maxTimelineYear, year));
    return Math.round(((clamped - minTimelineYear) / totalYearSpan) * 100);
  };

  const selectedPercent = getPositionPercent(selectedEra.year);
  const presentPercent = getPositionPercent(currentYear);

  // Historical context highlights per era
  const historicalContextNotes: Record<string, {
    worldState: string;
    contemporaries: string;
    atmosphereNote: string;
  }> = {
    'ancient-egypt': {
      worldState: 'Tutankhamun and Akhenaten rule from golden palaces along the Nile. The Great Pyramids are already ancient monuments 1,200 years old.',
      contemporaries: 'Mycenaean Greece rising; Shang Dynasty casting bronze vessels in the Yellow River valley.',
      atmosphereNote: 'Papyrus reeds whisper along the Nile at dusk. Temple incense of myrrh and kyphi burns under unbroken starlight.'
    },
    'ancient-rome': {
      worldState: 'Julius Caesar enters the Senate on the Ides of March. The Roman Republic transforms into an Empire governing 50 million citizens.',
      contemporaries: 'Cleopatra VII rules Ptolemaic Egypt; the Silk Road begins connecting Han Dynasty Chang\'an to Rome.',
      atmosphereNote: 'Lively political debate in the Forum Romanum amid marble porticos, fresh terracotta wine amphorae, and evening torchlight.'
    },
    'viking-age': {
      worldState: 'Harald Fairhair unites the Norwegian kingdoms. Clinker-built dragon longships cross open Arctic seas to Iceland and Britain.',
      contemporaries: 'House of Wisdom flourishing in Abbasid Baghdad; Tang Dynasty literature reaching its zenith.',
      atmosphereNote: 'Pine-torch firelight reflecting off polished silver brooches inside timber longhouses, with fjord mist rolling over the shore.'
    },
    'renaissance-florence': {
      worldState: 'Leonardo da Vinci is painting the Mona Lisa, Michelangelo is sculpting David, and humanism sparks a revolution in anatomy and optics.',
      contemporaries: 'Copernicus studying celestial orbits; Ottoman Empire flourishing under Bayezid II; Ming Dynasty completing the Forbidden City.',
      atmosphereNote: 'Scent of crushed linseed oil, walnut pigment, and parchment inside Florentine bottegas overlooking the sunlit Arno River.'
    },
    'feudal-japan': {
      worldState: 'The Tokugawa Shogunate establishes two and a half centuries of unbroken peace (Pax Tokugawa). The merchant and kabuki arts explode in Kyoto and Edo.',
      contemporaries: 'Mughal Empire building the Taj Mahal in Agra; Rembrandt painting The Night Watch in Amsterdam.',
      atmosphereNote: 'Rain gently tapping on bamboo gutters in Kyoto\'s Gion district as warm washi-paper lanterns illuminate mossy stone pathways.'
    },
    'victorian-london': {
      worldState: 'The Industrial Revolution is at its peak. Steam locomotives, underwater telegraph cables, and gaslit streets connect a global empire.',
      contemporaries: 'Eiffel Tower under construction in Paris; Nikola Tesla pioneering alternating current electricity in New York.',
      atmosphereNote: 'Yellow Thames fog cloaking wrought-iron streetlamps, muffled horse-drawn cab hooves echoing on wet cobblestones.'
    },
    'roaring-twenties': {
      worldState: 'Post-WWI liberation, Art Deco architectural triumphs, the Harlem Renaissance, and the rise of commercial radio and aviation.',
      contemporaries: 'Albert Einstein receiving the Nobel Prize; F. Scott Fitzgerald writing in Paris cafes; Duke Ellington performing in Harlem.',
      atmosphereNote: 'Syncopated brass jazz trumpet echoing through velvet speakeasies as champagne flutes clink in amber incandescent spotlighting.'
    },
    'apollo-space-race': {
      worldState: 'Humanity prepares to walk on another celestial body for the first time in history. Saturn V rockets rise from Cape Kennedy.',
      contemporaries: 'The birth of the early internet (ARPANET); Concorde supersonic airliner making its maiden voyage; Woodstock music festival.',
      atmosphereNote: 'Glowing green phosphor CRT telemetry monitors and analog rotary switches humming in air-conditioned Houston Mission Control.'
    }
  };

  const context = historicalContextNotes[selectedEra.id] || historicalContextNotes['renaissance-florence'];

  return (
    <div className="bg-[#0f121a]/90 rounded-2xl border border-slate-800 p-5 shadow-xl relative overflow-hidden">
      {/* Background radial glow */}
      <div
        className="absolute top-0 right-1/4 w-80 h-32 rounded-full blur-3xl pointer-events-none opacity-20"
        style={{ backgroundColor: selectedEra.accentColor }}
      />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800/80 pb-3 mb-5">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <Clock className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-amber-200 font-heading">
              Temporal Flight Path & Chronological Distance
            </h2>
            <p className="text-xs text-slate-400">
              Measuring the space-time displacement between your origin and target destination
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-full bg-slate-900 border border-slate-700 text-[11px] font-mono text-amber-300 flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            <span>Time-Slip Vector Active</span>
          </span>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {/* Total Distance */}
        <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
          <span className="text-[10px] font-mono uppercase text-slate-500 block mb-1 flex items-center gap-1">
            <Clock className="w-3 h-3 text-amber-400" /> Chronological Delta
          </span>
          <div className="text-lg font-bold font-mono text-amber-200">
            {displacement.yearsDelta.toLocaleString()} <span className="text-xs font-normal text-slate-400">yrs</span>
          </div>
          <div className="text-[10px] text-slate-500 mt-0.5">
            {displacement.centuriesDelta} centuries {displacement.direction}
          </div>
        </div>

        {/* Human Generations */}
        <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
          <span className="text-[10px] font-mono uppercase text-slate-500 block mb-1 flex items-center gap-1">
            <Users className="w-3 h-3 text-indigo-400" /> Ancestral Horizon
          </span>
          <div className="text-lg font-bold font-mono text-indigo-200">
            ~{approxGenerations} <span className="text-xs font-normal text-slate-400">generations</span>
          </div>
          <div className="text-[10px] text-slate-500 mt-0.5">
            Avg. 30 years per lineage leap
          </div>
        </div>

        {/* Destination Target */}
        <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
          <span className="text-[10px] font-mono uppercase text-slate-500 block mb-1 flex items-center gap-1">
            <MapPin className="w-3 h-3 text-emerald-400" /> Target Epoch
          </span>
          <div className="text-sm font-bold text-slate-100 truncate">
            {selectedEra.displayYear}
          </div>
          <div className="text-[10px] text-emerald-400/90 font-mono truncate mt-0.5">
            {selectedEra.name}
          </div>
        </div>

        {/* Paradox Resistance */}
        <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
          <span className="text-[10px] font-mono uppercase text-slate-500 block mb-1 flex items-center gap-1">
            <ShieldAlert className="w-3 h-3 text-amber-400" /> Quantum Flux
          </span>
          <div className="text-sm font-bold font-mono text-amber-300">
            {displacement.paradoxRisk}
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5 truncate">
            Flux score: {displacement.paradoxScore}%
          </div>
        </div>
      </div>

      {/* Visual Chronological Axis Track */}
      <div className="p-4 rounded-xl bg-slate-950/90 border border-slate-800/80 mb-5">
        <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 mb-2">
          <span className="flex items-center gap-1 text-amber-400 font-semibold">
            <span>◀ Target: {selectedEra.displayYear}</span>
          </span>
          <span className="text-slate-500">
            Temporal Displacement Flight Vector ({displacement.yearsDelta.toLocaleString()} Years)
          </span>
          <span className="flex items-center gap-1 text-emerald-400 font-semibold">
            <span>Origin: {currentYear} CE ▶</span>
          </span>
        </div>

        {/* The Graphic Axis */}
        <div className="relative py-7 px-2">
          {/* Base Track */}
          <div className="h-2 w-full bg-slate-900 rounded-full border border-slate-800 overflow-hidden relative">
            {/* Active Displacement Beam */}
            <div
              className="h-full bg-gradient-to-r from-amber-500 via-amber-400 to-emerald-400 rounded-full shadow-[0_0_15px_rgba(217,119,6,0.5)] transition-all duration-700"
              style={{
                left: `${Math.min(selectedPercent, presentPercent)}%`,
                width: `${Math.abs(presentPercent - selectedPercent)}%`,
                position: 'absolute',
              }}
            />
          </div>

          {/* Century Tick Marks */}
          <div className="absolute top-1/2 -translate-y-1/2 w-full flex justify-between px-1 pointer-events-none">
            {[-1000, -500, 0, 500, 1000, 1500, 2000].map((tick) => (
              <div key={tick} className="flex flex-col items-center">
                <div className="w-0.5 h-3 bg-slate-700" />
                <span className="text-[8px] font-mono text-slate-600 mt-3">
                  {formatHistoricalYear(tick).replace(' BCE', 'B').replace(' CE', '')}
                </span>
              </div>
            ))}
          </div>

          {/* Interactive Historical Era Waypoints along flight path */}
          {HISTORICAL_ERAS.map((era) => {
            const pct = getPositionPercent(era.year);
            const isTarget = era.id === selectedEra.id;
            return (
              <button
                key={era.id}
                type="button"
                onClick={() => {
                  sound.playTick();
                  sound.updateEraRift(era);
                  if (onSelectWaypointEra) onSelectWaypointEra(era);
                }}
                onMouseEnter={() => {
                  if (sound.ambientEnabled && era.id !== selectedEra.id) {
                    sound.updateEraRift(era, { previewOnly: true });
                  }
                }}
                title={`${era.name} (${era.displayYear}) - Click to set as target`}
                className={`absolute top-1/2 -translate-y-1/2 -translate-x-1/2 rounded-full transition-all group z-10 ${
                  isTarget
                    ? 'w-6 h-6 bg-amber-500 border-2 border-slate-950 shadow-[0_0_20px_rgba(245,158,11,0.9)] scale-110'
                    : 'w-3.5 h-3.5 bg-slate-800 hover:bg-amber-400 border border-slate-600 hover:scale-125'
                }`}
                style={{ left: `${pct}%` }}
              >
                {/* Tooltip on hover */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden group-hover:flex flex-col items-center pointer-events-none z-30 whitespace-nowrap">
                  <div className="px-2 py-1 rounded bg-black/90 border border-amber-500/40 text-[10px] font-mono text-amber-200 shadow-xl">
                    <span className="font-bold">{era.displayYear}</span> • {era.name}
                  </div>
                  <div className="w-1.5 h-1.5 bg-amber-500/40 rotate-45 -mt-0.5" />
                </div>
              </button>
            );
          })}

          {/* Origin Present Pin (2026 CE) */}
          <div
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-emerald-500 border-2 border-slate-950 shadow-[0_0_15px_rgba(16,185,129,0.8)] z-20 flex items-center justify-center"
            style={{ left: `${presentPercent}%` }}
            title="Origin: 2026 CE (Present)"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center justify-between gap-2 mt-2 pt-2 border-t border-slate-800/60 text-[10px] font-mono text-slate-500">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-amber-400">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> Selected Target ({selectedEra.displayYear})
            </span>
            <span className="flex items-center gap-1.5 text-emerald-400">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Present Day (2026 CE)
            </span>
          </div>
          <span className="text-slate-600">Click any waypoint dot to shift destination</span>
        </div>
      </div>

      {/* Historical Epoch Context Dossier */}
      <div className="p-4 rounded-xl bg-gradient-to-br from-slate-950/90 to-amber-950/20 border border-amber-900/30 space-y-3">
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <h3 className="font-heading text-xs font-semibold uppercase tracking-wider text-amber-200">
              Chronological Reality at {selectedEra.displayYear}
            </h3>
          </div>
          <span className="text-[10px] font-mono text-slate-400">
            {displacement.loreNote}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs leading-relaxed">
          <div className="space-y-1">
            <span className="text-[10px] font-mono text-amber-400/90 uppercase tracking-wider block">
              State of Human Civilization
            </span>
            <p className="text-slate-300">
              {context.worldState}
            </p>
          </div>

          <div className="space-y-1">
            <span className="text-[10px] font-mono text-indigo-400/90 uppercase tracking-wider block">
              Global Contemporaries & Horizons
            </span>
            <p className="text-slate-300">
              {context.contemporaries}
            </p>
          </div>
        </div>

        <div className="pt-2 border-t border-slate-800/60 flex items-start gap-2 text-[11px] text-slate-400 italic font-serif">
          <Compass className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
          <span>"{context.atmosphereNote}"</span>
        </div>
      </div>
    </div>
  );
};
