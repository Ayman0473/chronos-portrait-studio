import React from 'react';
import { X, Sparkles, UserCheck, Compass, Wand2, ShieldCheck, FileText } from 'lucide-react';

interface GuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GuideModal: React.FC<GuideModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-2xl bg-[#0f121a] border border-amber-600/40 rounded-2xl shadow-2xl overflow-hidden text-slate-200">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/60">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <h3 className="font-heading font-bold text-base text-amber-100 tracking-wider">
              HOW CHRONOS TIME TRAVEL WORKS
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

        <div className="p-6 space-y-4 text-xs leading-relaxed max-h-[80vh] overflow-y-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 space-y-1.5">
              <div className="flex items-center gap-2 text-amber-400 font-semibold font-mono text-[11px]">
                <UserCheck className="w-4 h-4" /> 1. Human Portrait Anchoring
              </div>
              <p className="text-slate-400">
                Upload any personal selfie, portrait, or test with our curated voyager archetypes. The facial structure forms your temporal anchor.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 space-y-1.5">
              <div className="flex items-center gap-2 text-emerald-400 font-semibold font-mono text-[11px]">
                <ShieldCheck className="w-4 h-4" /> 2. Biometric Facial Architecture Analysis
              </div>
              <p className="text-slate-400">
                Our multimodal neural biometrics engine performs deep facial architecture breakdown, evaluates key features, and computes affinity compatibility scores across 8 legendary historical epochs.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 space-y-1.5">
              <div className="flex items-center gap-2 text-amber-400 font-semibold font-mono text-[11px]">
                <Compass className="w-4 h-4" /> 3. Epoch Calibration
              </div>
              <p className="text-slate-400">
                Scrub through 3,300+ years of civilization from Ancient Egypt (1350 BCE) to Apollo Space Race (1969 CE). Choose between photorealism, masterwork oil painting, or 35mm film.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 space-y-1.5">
              <div className="flex items-center gap-2 text-indigo-400 font-semibold font-mono text-[11px]">
                <Wand2 className="w-4 h-4" /> 4. Synthesis & Text Editing
              </div>
              <p className="text-slate-400">
                The Chronos Temporal Diffusion Synthesizer weaves your identity seamlessly into the era. Use natural language text prompts to add props, change weather, or adjust wardrobe.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-slate-300 space-y-2">
            <div className="flex items-center gap-2 text-amber-300 font-heading font-semibold text-xs">
              <FileText className="w-4 h-4" /> Verified Historical Plausibility
            </div>
            <p className="text-[11px] text-slate-400 leading-normal">
              Chronos preserves facial bone structure, eye shape, nose contours, and natural expression so you look unmistakably like yourself while wearing authentic period textiles, pigments, and lighting of the time.
            </p>
          </div>
        </div>

        <div className="p-4 border-t border-slate-800 bg-slate-900/60 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-colors"
          >
            Enter Studio
          </button>
        </div>
      </div>
    </div>
  );
};
