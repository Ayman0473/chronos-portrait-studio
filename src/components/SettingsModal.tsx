import React from 'react';
import { X, Settings, Save, Trash2, CheckCircle2, ShieldCheck, Database, RefreshCw } from 'lucide-react';
import { sound } from '../utils/audio.ts';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  autoSaveEnabled: boolean;
  onToggleAutoSave: (enabled: boolean) => void;
  onClearSavedState: () => void;
  onManualSave: () => void;
  lastSavedTime: number | null;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  autoSaveEnabled,
  onToggleAutoSave,
  onClearSavedState,
  onManualSave,
  lastSavedTime,
}) => {
  if (!isOpen) return null;

  const formatLastSaved = (timestamp: number | null) => {
    if (!timestamp) return 'Never saved';
    const secondsAgo = Math.round((Date.now() - timestamp) / 1000);
    if (secondsAgo < 5) return 'Just now';
    if (secondsAgo < 60) return `${secondsAgo}s ago`;
    const minutesAgo = Math.round(secondsAgo / 60);
    return `${minutesAgo}m ago`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg bg-[#0f121a] border border-amber-600/40 rounded-2xl shadow-[0_0_50px_rgba(217,119,6,0.2)] overflow-hidden text-slate-200">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/60">
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-amber-400" />
            <h3 className="font-heading font-bold text-base text-amber-100 tracking-wider">
              TEMPORAL STUDIO SETTINGS
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Settings Body */}
        <div className="p-6 space-y-6">
          {/* Auto-Save Toggle Section */}
          <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                  autoSaveEnabled ? 'bg-amber-500/15 text-amber-400 border border-amber-500/30' : 'bg-slate-900 text-slate-500'
                }`}>
                  <Save className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-100">
                    Auto-Save Temporal State
                  </h4>
                  <p className="text-[11px] text-slate-400">
                    Persist active portrait, era, prompts, and facial analysis to localStorage
                  </p>
                </div>
              </div>

              {/* Accessible Switch Toggle */}
              <button
                type="button"
                role="switch"
                aria-checked={autoSaveEnabled}
                onClick={() => {
                  sound.playTick();
                  onToggleAutoSave(!autoSaveEnabled);
                }}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-amber-500/40 ${
                  autoSaveEnabled ? 'bg-amber-500' : 'bg-slate-800'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-slate-950 shadow ring-0 transition duration-200 ease-in-out ${
                    autoSaveEnabled ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Status Indicator */}
            <div className="pt-2 border-t border-slate-800/60 flex items-center justify-between text-[11px] font-mono">
              <span className="flex items-center gap-1.5 text-slate-400">
                <Database className="w-3.5 h-3.5 text-slate-500" />
                <span>Last Synced:</span>
                <span className="text-amber-300">{formatLastSaved(lastSavedTime)}</span>
              </span>

              {autoSaveEnabled ? (
                <span className="flex items-center gap-1 text-emerald-400 font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Auto-Save Active
                </span>
              ) : (
                <span className="text-slate-500">Auto-Save Disabled</span>
              )}
            </div>
          </div>

          {/* Storage Actions */}
          <div className="space-y-2">
            <span className="text-[10px] font-mono uppercase text-slate-500 block tracking-wider">
              Local Storage Actions
            </span>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  sound.playTick();
                  onManualSave();
                }}
                className="py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs text-amber-200 font-medium flex items-center justify-center gap-2 transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5 text-amber-400" />
                <span>Save Now</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  sound.playTick();
                  onClearSavedState();
                }}
                className="py-2.5 px-3 rounded-xl bg-red-950/40 hover:bg-red-950/70 border border-red-900/50 text-xs text-red-300 font-medium flex items-center justify-center gap-2 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5 text-red-400" />
                <span>Reset Storage</span>
              </button>
            </div>
          </div>

          {/* Privacy & Integrity Assurance */}
          <div className="p-3 rounded-xl bg-amber-500/5 border border-amber-500/20 text-xs text-slate-400 flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <p className="text-[11px] leading-relaxed">
              State is stored purely in your local browser sandbox (<code className="text-amber-300 font-mono">localStorage</code>). No personal photos or session data are shared or sent to external servers without your direct action.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-900/60 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
