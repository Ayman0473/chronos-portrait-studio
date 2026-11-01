import React, { useState } from 'react';
import { Wand2, Sparkles, Send, History, ArrowRight } from 'lucide-react';
import { sound } from '../utils/audio.ts';

interface PromptEditorProps {
  onEditImage: (instruction: string) => void;
  isEditing: boolean;
  canEdit: boolean;
  history: string[];
}

const QUICK_MODIFIERS = [
  'Add an ornate brass pocket watch with chain',
  'Change lighting to candlelit interior sfumato',
  'Add a leather falconry gauntlet with a perched hawk',
  'Add heavy rain and glistening cobblestones',
  'Add an antique brass astrolabe in hands',
  'Add a vintage sepia tint and authentic daguerreotype plate scratches',
  'Add an imperial signet ring and gold jewelry',
  'Change weather to a misty dawn sunrise'
];

export const PromptEditor: React.FC<PromptEditorProps> = ({
  onEditImage,
  isEditing,
  canEdit,
  history
}) => {
  const [instruction, setInstruction] = useState('');

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!instruction.trim() || isEditing || !canEdit) return;
    sound.playTick();
    onEditImage(instruction.trim());
    setInstruction('');
  };

  const handleQuickAdd = (mod: string) => {
    sound.playTick();
    setInstruction(mod);
  };

  return (
    <div className="bg-[#0f121a]/90 rounded-2xl border border-slate-800 p-5 shadow-xl relative overflow-hidden">
      <div className="flex items-center justify-between border-b border-slate-800/80 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
            <Wand2 className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-amber-200 font-heading">
              4. Refine Historical Image with Text Prompts
            </h2>
            <p className="text-xs text-slate-400">
              Iteratively edit props, atmosphere, and styling with prompt-guided synthesis
            </p>
          </div>
        </div>

        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
          Temporal Diffusion Engine
        </span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={instruction}
            onChange={(e) => setInstruction(e.target.value)}
            disabled={!canEdit || isEditing}
            placeholder={
              canEdit
                ? 'e.g. "Add a brass telescope and sunset lighting"'
                : 'Synthesize a time travel portrait first to edit it with prompts...'
            }
            className="flex-1 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-100 placeholder:text-slate-500 text-xs focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 disabled:opacity-50 disabled:cursor-not-allowed"
          />
          <button
            type="submit"
            disabled={!canEdit || isEditing || !instruction.trim()}
            className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors disabled:opacity-40 disabled:cursor-not-allowed shadow-md shrink-0"
          >
            {isEditing ? (
              <span className="flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 animate-spin" /> Editing...
              </span>
            ) : (
              <>
                <span>Apply Edit</span>
                <Send className="w-3 h-3" />
              </>
            )}
          </button>
        </div>

        {/* Quick prompt modification chips */}
        <div>
          <div className="text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-1.5">
            Suggested Historical Modifications:
          </div>
          <div className="flex flex-wrap gap-1.5">
            {QUICK_MODIFIERS.map((mod) => (
              <button
                key={mod}
                type="button"
                disabled={!canEdit || isEditing}
                onClick={() => handleQuickAdd(mod)}
                className="text-[10px] font-mono px-2 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-amber-300 transition-colors disabled:opacity-40"
              >
                + {mod}
              </button>
            ))}
          </div>
        </div>

        {/* Edit History Trail */}
        {history.length > 0 && (
          <div className="mt-3 pt-3 border-t border-slate-800/80">
            <div className="text-[10px] font-mono text-slate-400 flex items-center gap-1 mb-1.5">
              <History className="w-3 h-3" /> Applied Timeline Modifiers ({history.length}):
            </div>
            <div className="space-y-1">
              {history.map((h, i) => (
                <div key={i} className="text-[11px] font-mono text-slate-400 flex items-center gap-1.5 bg-slate-950/40 px-2 py-1 rounded">
                  <ArrowRight className="w-3 h-3 text-amber-500 shrink-0" />
                  <span className="truncate">{h}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </form>
    </div>
  );
};
