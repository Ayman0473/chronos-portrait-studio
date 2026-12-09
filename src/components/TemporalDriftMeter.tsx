import React, { useMemo } from 'react';
import {
  RadialBarChart,
  RadialBar,
  PolarAngleAxis,
  ResponsiveContainer,
  Tooltip
} from 'recharts';
import {
  Activity,
  ShieldCheck,
  ShieldAlert,
  AlertTriangle,
  RotateCcw,
  Sparkles,
  Info,
  Layers,
  History,
  Zap
} from 'lucide-react';
import { calculateTemporalStability } from '../utils/temporalDrift.ts';
import { sound } from '../utils/audio.ts';

export interface TemporalDriftMeterProps {
  editCount: number;
  editHistory?: string[];
  eraName?: string;
  portraitLabel?: string;
  onRecalibrate?: () => void;
  className?: string;
  compact?: boolean;
}

export const TemporalDriftMeter: React.FC<TemporalDriftMeterProps> = ({
  editCount,
  editHistory = [],
  eraName,
  portraitLabel,
  onRecalibrate,
  className = '',
  compact = false
}) => {
  const stability = useMemo(() => calculateTemporalStability(editCount), [editCount]);

  // Recharts data format for circular progress radial chart
  const chartData = useMemo(() => [
    {
      name: 'Temporal Stability',
      value: stability.stabilityPercent,
      fill: stability.primaryColor
    }
  ], [stability.stabilityPercent, stability.primaryColor]);

  const handleRecalibrateClick = () => {
    sound.playWarp();
    if (onRecalibrate) {
      onRecalibrate();
    }
  };

  // Status icon based on risk level
  const StatusIcon = useMemo(() => {
    switch (stability.riskLevel) {
      case 'optimal':
        return ShieldCheck;
      case 'stable':
        return Activity;
      case 'caution':
        return AlertTriangle;
      case 'warning':
      case 'critical':
        return ShieldAlert;
      default:
        return Activity;
    }
  }, [stability.riskLevel]);

  if (compact) {
    return (
      <div className={`p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between gap-3 ${className}`}>
        <div className="flex items-center gap-2.5">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border"
            style={{
              backgroundColor: `${stability.primaryColor}15`,
              borderColor: `${stability.primaryColor}40`,
              color: stability.primaryColor
            }}
          >
            <StatusIcon className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
              <span>Temporal Stability:</span>
              <span className="font-mono font-bold" style={{ color: stability.primaryColor }}>
                {stability.stabilityPercent}%
              </span>
            </div>
            <p className="text-[10px] text-slate-400">
              {stability.editCount} edit{stability.editCount === 1 ? '' : 's'} · {stability.statusLabel}
            </p>
          </div>
        </div>

        {/* Mini circular gauge */}
        <div className="w-12 h-12 relative flex items-center justify-center shrink-0">
          <ResponsiveContainer width="100%" height="100%" minWidth={48} minHeight={48}>
            <RadialBarChart
              cx="50%"
              cy="50%"
              innerRadius="70%"
              outerRadius="100%"
              barSize={4}
              data={chartData}
              startAngle={90}
              endAngle={-270}
            >
              <PolarAngleAxis
                type="number"
                domain={[0, 100]}
                angleAxisId={0}
                tick={false}
              />
              <RadialBar
                background={{ fill: '#1e293b' }}
                dataKey="value"
                cornerRadius={4}
              />
            </RadialBarChart>
          </ResponsiveContainer>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`bg-[#0f121a]/90 rounded-2xl border border-slate-800 p-5 shadow-xl relative overflow-hidden transition-all duration-300 ${className}`}
      role="region"
      aria-label="Temporal Drift and Stability Meter"
    >
      {/* Background ambient glow corresponding to stability color */}
      <div
        className="absolute -top-12 -right-12 w-64 h-64 rounded-full blur-3xl pointer-events-none opacity-20 transition-all duration-700"
        style={{ backgroundColor: stability.primaryColor }}
      />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-3 mb-5">
        <div className="flex items-center gap-2.5">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center border shadow-sm transition-colors"
            style={{
              backgroundColor: `${stability.primaryColor}15`,
              borderColor: `${stability.primaryColor}40`,
              color: stability.primaryColor
            }}
          >
            <Activity className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-amber-200 font-heading flex items-center gap-2">
              <span>Temporal Drift & Stability Meter</span>
              {portraitLabel && (
                <span className="text-[11px] font-mono font-normal text-slate-400 lowercase">
                  ({portraitLabel})
                </span>
              )}
            </h2>
            <p className="text-xs text-slate-400">
              Continuum coherence dynamically recalculates with each historical edit
            </p>
          </div>
        </div>

        {/* Status indicator unboxed text */}
        <div className="flex items-center gap-2 text-xs font-mono">
          <span
            className="px-2.5 py-1 rounded-lg border flex items-center gap-1.5 font-semibold text-[11px]"
            style={{
              backgroundColor: `${stability.primaryColor}15`,
              borderColor: `${stability.primaryColor}40`,
              color: stability.primaryColor
            }}
          >
            <StatusIcon className="w-3.5 h-3.5" />
            <span>{stability.statusLabel}</span>
          </span>

          {onRecalibrate && editCount > 0 && (
            <button
              type="button"
              onClick={handleRecalibrateClick}
              className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-amber-500/40 text-[11px] text-slate-300 hover:text-amber-200 transition-colors flex items-center gap-1.5 cursor-pointer"
              title="Reset temporal drift and re-anchor quantum baseline"
            >
              <RotateCcw className="w-3 h-3 text-amber-400" />
              <span>Stabilize</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Meter Grid: Circular Recharts Progress Ring + Quantum Telemetry */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        {/* Left Column: Recharts Circular Gauge */}
        <div className="md:col-span-5 flex flex-col items-center justify-center">
          <div className="w-48 h-48 relative flex items-center justify-center">
            {/* Circular Recharts RadialBarChart */}
            <ResponsiveContainer width="100%" height="100%" minWidth={160} minHeight={160}>
              <RadialBarChart
                cx="50%"
                cy="50%"
                innerRadius="72%"
                outerRadius="98%"
                barSize={12}
                data={chartData}
                startAngle={90}
                endAngle={-270}
              >
                <PolarAngleAxis
                  type="number"
                  domain={[0, 100]}
                  angleAxisId={0}
                  tick={false}
                />
                <RadialBar
                  background={{ fill: '#1e293b' }}
                  dataKey="value"
                  cornerRadius={8}
                  animationDuration={900}
                />
                <Tooltip
                  content={({ payload }) => {
                    if (!payload || !payload.length) return null;
                    return (
                      <div className="px-3 py-2 rounded-lg bg-slate-950/95 border border-slate-800 text-xs font-mono shadow-xl text-slate-200">
                        <div className="font-bold text-amber-300 mb-0.5">Quantum Anchor</div>
                        <div>Stability: {stability.stabilityPercent}%</div>
                        <div>Drift Drag: {stability.driftPercent}%</div>
                        <div className="text-[10px] text-slate-400 mt-1">
                          {stability.editCount} iterations applied
                        </div>
                      </div>
                    );
                  }}
                />
              </RadialBarChart>
            </ResponsiveContainer>

            {/* Centered Numeric Telemetry */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none text-center">
              <span
                className="text-3xl font-extrabold font-mono tracking-tight transition-colors duration-500"
                style={{ color: stability.primaryColor }}
              >
                {stability.stabilityPercent}%
              </span>
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-semibold mt-0.5">
                Stability
              </span>
              <span className="text-[9px] font-mono text-slate-500 mt-1 flex items-center gap-1">
                <span
                  className="w-1.5 h-1.5 rounded-full animate-pulse"
                  style={{ backgroundColor: stability.primaryColor }}
                />
                {stability.driftPercent}% Drift
              </span>
            </div>
          </div>

          {/* Sub-label under ring */}
          <div className="text-center mt-1">
            <span className="text-[11px] font-mono text-slate-400">
              {stability.editCount === 0
                ? 'Original Unaltered Synthesis'
                : `${stability.editCount} modification${stability.editCount === 1 ? '' : 's'} performed`}
            </span>
          </div>
        </div>

        {/* Right Column: Detailed Telemetry Cards & Lore Explanation */}
        <div className="md:col-span-7 space-y-3.5">
          {/* Status Narrative Callout */}
          <div
            className="p-3.5 rounded-xl border transition-all text-xs"
            style={{
              backgroundColor: `${stability.primaryColor}0a`,
              borderColor: `${stability.primaryColor}30`
            }}
          >
            <div className="flex items-start gap-2.5">
              <StatusIcon
                className="w-4 h-4 shrink-0 mt-0.5"
                style={{ color: stability.primaryColor }}
              />
              <div className="space-y-1">
                <div className="font-semibold text-slate-100 flex items-center gap-2">
                  <span>{stability.statusLabel}</span>
                  {eraName && (
                    <span className="text-[10px] font-mono text-slate-400 font-normal">
                      · Anchor: {eraName}
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-slate-300 leading-relaxed">
                  {stability.statusDescription}
                </p>
              </div>
            </div>
          </div>

          {/* Chronometric Telemetry Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800">
              <span className="text-[10px] font-mono uppercase text-slate-500 block mb-0.5 flex items-center gap-1">
                <Layers className="w-3 h-3 text-amber-400" /> Iterations
              </span>
              <div className="text-sm font-bold font-mono text-slate-100">
                {stability.editCount} <span className="text-[10px] text-slate-500 font-normal">edits</span>
              </div>
              <div className="text-[10px] text-slate-400 mt-0.5">
                {stability.editCount === 0 ? 'Pristine state' : `${stability.editCount} prompt waves`}
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800">
              <span className="text-[10px] font-mono uppercase text-slate-500 block mb-0.5 flex items-center gap-1">
                <Zap className="w-3 h-3 text-cyan-400" /> Flux Drag
              </span>
              <div className="text-sm font-bold font-mono text-cyan-300">
                {stability.fluxDragGhz} <span className="text-[10px] text-slate-500 font-normal">GHz</span>
              </div>
              <div className="text-[10px] text-slate-400 mt-0.5">
                Quantum friction
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800 col-span-2 sm:col-span-1">
              <span className="text-[10px] font-mono uppercase text-slate-500 block mb-0.5 flex items-center gap-1">
                <AlertTriangle className="w-3 h-3 text-orange-400" /> Paradox Risk
              </span>
              <div className="text-sm font-bold font-mono text-amber-300">
                {stability.paradoxProbabilityPercent}%
              </div>
              <div className="text-[10px] text-slate-400 mt-0.5">
                Decoherence factor
              </div>
            </div>
          </div>

          {/* Applied Modification History Trail */}
          {editHistory.length > 0 && (
            <div className="p-3 rounded-xl bg-slate-950/50 border border-slate-800/80">
              <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mb-2">
                <span className="flex items-center gap-1.5 uppercase tracking-wider text-slate-300">
                  <History className="w-3 h-3 text-amber-400" />
                  Chronological Alteration Chain ({editHistory.length})
                </span>
                <span className="text-slate-500">
                  {stability.editCount === 0 ? '0 prompt edits' : `${stability.editCount} cumulative drift points`}
                </span>
              </div>
              <div className="space-y-1 max-h-24 overflow-y-auto pr-1">
                {editHistory.map((item, idx) => (
                  <div
                    key={idx}
                    className="text-[10px] font-mono flex items-center gap-2 bg-slate-900/60 px-2 py-1 rounded text-slate-300"
                  >
                    <span className="text-slate-500 shrink-0 font-bold">
                      #{idx}
                    </span>
                    <span className="truncate flex-1">{item}</span>
                    <span className="text-[9px] shrink-0 text-amber-400/80">
                      {idx === 0 ? '100% anchor' : `-${Math.round(100 - calculateTemporalStability(idx).stabilityPercent)}%`}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Temporal Principle Guidance */}
          <div className="flex items-start gap-2 text-[11px] text-slate-400 pt-1">
            <Info className="w-3.5 h-3.5 text-slate-500 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              According to chronodynamic conservation laws, each localized modification to a historical portrait
              generates quantum entropy. Beyond 5 edits, temporal drift increases exponentially.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
