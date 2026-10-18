import React from 'react';
import { X, Printer, Award, Shield, Compass, Calendar, MapPin } from 'lucide-react';
import { HistoricalEra, FaceAnalysis } from '../types/chronos.ts';

interface PassportModalProps {
  isOpen: boolean;
  onClose: () => void;
  travelerImage: string;
  era: HistoricalEra;
  lore: string;
  analysis?: FaceAnalysis;
}

export const PassportModal: React.FC<PassportModalProps> = ({
  isOpen,
  onClose,
  travelerImage,
  era,
  lore,
  analysis
}) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const role = analysis?.recommendedEras.find(r => r.eraId === era.id)?.recommendedRole || era.suggestedRoles[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-2xl bg-[#12141d] border-2 border-amber-600/50 rounded-2xl shadow-[0_0_50px_rgba(217,119,6,0.25)] overflow-hidden text-slate-200">
        {/* Top bar */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-amber-900/40 bg-gradient-to-r from-amber-950/40 via-slate-900 to-amber-950/40">
          <div className="flex items-center gap-2">
            <Compass className="w-5 h-5 text-amber-400" />
            <span className="font-heading font-bold text-sm text-amber-200 tracking-wider">
              TEMPORAL REGISTRY OF HISTORICAL VOYAGERS
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-amber-300 border border-amber-500/30 text-xs font-mono flex items-center gap-1.5"
            >
              <Printer className="w-3.5 h-3.5" /> Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Passport / Visa Document Body */}
        <div className="p-6 md:p-8 space-y-6 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-950/20 via-slate-950 to-[#0c0e14]">
          {/* Header Seal */}
          <div className="text-center space-y-1 border-b border-amber-900/30 pb-4">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full border-2 border-amber-500/50 bg-amber-500/10 text-amber-400 mb-1">
              <Shield className="w-6 h-6" />
            </div>
            <h3 className="font-heading text-lg font-bold text-amber-100 tracking-widest uppercase">
              Chronological Passage Certification
            </h3>
            <p className="text-[11px] font-mono text-slate-400">
              Department of Timeline Integrity • Quantum Epoch Observation Clearance
            </p>
          </div>

          {/* Dossier Card */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            {/* Portrait with stamp */}
            <div className="md:col-span-5 flex flex-col items-center">
              <div className="relative w-44 h-44 rounded-xl overflow-hidden border-2 border-amber-500/60 shadow-[0_0_20px_rgba(217,119,6,0.3)] bg-slate-950">
                <img
                  src={travelerImage}
                  alt="Certified Traveler"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                {/* Circular wax seal overlay */}
                <div className="absolute -bottom-2 -right-2 w-14 h-14 rounded-full border-2 border-amber-400/80 bg-amber-600/30 backdrop-blur-sm flex flex-col items-center justify-center text-[8px] font-mono font-bold text-amber-200 transform -rotate-12 shadow-lg">
                  <span>VALID</span>
                  <span className="text-[7px] text-amber-400">EPOCH</span>
                </div>
              </div>
              <div className="mt-2 text-center">
                <span className="text-[10px] font-mono text-amber-400 tracking-wider">
                  VISA ID: #CHR-{(Math.abs(era.year) * 73).toString(16).toUpperCase()}
                </span>
              </div>
            </div>

            {/* Dossier Specs */}
            <div className="md:col-span-7 space-y-3 font-mono text-xs">
              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
                <div className="flex justify-between items-center border-b border-slate-800 pb-1.5">
                  <span className="text-slate-500 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-amber-400" /> Historical Epoch:
                  </span>
                  <span className="font-bold text-amber-200">{era.name} ({era.displayYear})</span>
                </div>

                <div className="flex justify-between items-center border-b border-slate-800 pb-1.5">
                  <span className="text-slate-500 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-amber-400" /> Destination:
                  </span>
                  <span className="text-slate-300">{era.location}</span>
                </div>

                <div className="flex justify-between items-center border-b border-slate-800 pb-1.5">
                  <span className="text-slate-500 flex items-center gap-1">
                    <Award className="w-3.5 h-3.5 text-amber-400" /> Assigned Identity:
                  </span>
                  <span className="text-amber-300 font-semibold">{role}</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-slate-500">Medium Captured:</span>
                  <span className="text-slate-400 text-[11px] truncate max-w-[180px]">{era.artStyle}</span>
                </div>
              </div>

              {/* Lore excerpt */}
              <div className="p-3 rounded-xl bg-amber-950/15 border border-amber-900/30 text-[11px] text-amber-100/90 italic font-serif leading-relaxed">
                "{lore}"
              </div>
            </div>
          </div>

          {/* Footer Clearance */}
          <div className="pt-3 border-t border-amber-900/30 flex items-center justify-between text-[10px] font-mono text-slate-500">
            <span>Continuum Harmonic: Verified 0.00 Paradox Risk</span>
            <span>Synthesized via Gemini Multimodal Studio</span>
          </div>
        </div>
      </div>
    </div>
  );
};
