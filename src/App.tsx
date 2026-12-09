import React, { useState, useEffect } from 'react';
import { Header } from './components/Header.tsx';
import { TravelerUpload } from './components/TravelerUpload.tsx';
import { AnalysisPanel } from './components/AnalysisPanel.tsx';
import { EraSelector } from './components/EraSelector.tsx';
import { TimeTravelCanvas } from './components/TimeTravelCanvas.tsx';
import { PromptEditor } from './components/PromptEditor.tsx';
import { PassportModal } from './components/PassportModal.tsx';
import { TimelineGallery } from './components/TimelineGallery.tsx';
import { GuideModal } from './components/GuideModal.tsx';
import { TemporalDistanceTimeline } from './components/TemporalDistanceTimeline.tsx';
import { TemporalDriftMeter } from './components/TemporalDriftMeter.tsx';
import { SettingsModal } from './components/SettingsModal.tsx';
import { HISTORICAL_ERAS } from './data/eras.ts';
import { SAMPLE_PORTRAITS, SamplePortrait } from './data/samplePortraits.ts';
import { HistoricalEra, FaceAnalysis, TimeTravelRecord } from './types/chronos.ts';
import { sound } from './utils/audio.ts';
import {
  isAutoSaveEnabled,
  setAutoSaveEnabled,
  saveTemporalState,
  loadTemporalState,
  clearTemporalState
} from './utils/storage.ts';
import { AlertCircle, X, Sparkles } from 'lucide-react';

export default function App() {
  const defaultSample = SAMPLE_PORTRAITS[0];
  const [selectedImage, setSelectedImage] = useState<string | null>(defaultSample.imageDataUri);
  const [selectedEra, setSelectedEra] = useState<HistoricalEra>(HISTORICAL_ERAS[3]); // Renaissance Florence
  const [styleMode, setStyleMode] = useState<'photorealistic' | 'period_authentic_art' | 'cinematic_film'>('photorealistic');
  const [customPrompt, setCustomPrompt] = useState<string>('');

  const [analysis, setAnalysis] = useState<FaceAnalysis | null>({
    facialStructure: 'High cheekbones, well-defined oval jawline, balanced almond eyes, and subtle natural warmth.',
    expression: 'Confident and contemplative, direct forward gaze with intellectual poise.',
    hairStyleAndTone: 'Deep brunette with dark espresso undertones, natural gentle texture.',
    complexionAndLighting: 'Golden undertones, warm diffused ambient directional rim lighting.',
    perceivedEraVibe: 'Renaissance Quattrocento & Imperial Mediterranean Antiquity',
    recommendedEras: [
      {
        eraId: 'renaissance-florence',
        compatibilityScore: 97,
        recommendedRole: 'Medici Court Polymath & Artisan',
        wardrobeSuggestion: 'Crimson silk velvet doublet with slashed sleeves and pleated linen camicia',
        rationale: 'Facial bone structure echoes classical Florentine portraiture aesthetics.'
      },
      {
        eraId: 'ancient-egypt',
        compatibilityScore: 94,
        recommendedRole: 'Royal Scribe & Astronomical Cartographer',
        wardrobeSuggestion: 'Pleated sheer linen kalasiris with broad gold and lapis collar',
        rationale: 'Almond eye shape and graceful posture blend seamlessly into Amarna era aesthetics.'
      },
      {
        eraId: 'roaring-twenties',
        compatibilityScore: 89,
        recommendedRole: 'Parisian Salon Dramatist',
        wardrobeSuggestion: 'Art Deco geometric beadwork, pearl collar, and soft-focus silver lighting',
        rationale: 'Expressive eyes and refined jawline suit high-contrast 1920s portraiture.'
      }
    ],
    temporalLore: {
      originTimelineEstimate: '2026 Modern Prime Epoch',
      anomalousAura: 'Resonant Chrono-anchor Grade Alpha',
      chronometerResonance: '432.8 THz Harmonic'
    }
  });

  // Pre-seeded authentic historical initial state
  const [generatedImage, setGeneratedImage] = useState<string | null>(
    // Stylized historical artwork for Renaissance Florence for Elena Vance
    `data:image/svg+xml;base64,${btoa(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="600" height="600">
      <defs>
        <radialGradient id="vignette" cx="50%" cy="50%" r="70%">
          <stop offset="40%" stop-color="#2a1810"/>
          <stop offset="90%" stop-color="#0e0704"/>
          <stop offset="100%" stop-color="#050201"/>
        </radialGradient>
        <linearGradient id="velvet" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#7f1d1d"/>
          <stop offset="60%" stop-color="#450a0a"/>
          <stop offset="100%" stop-color="#1c0505"/>
        </linearGradient>
        <linearGradient id="goldCollar" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#d97706"/>
          <stop offset="50%" stop-color="#fef08a"/>
          <stop offset="100%" stop-color="#b45309"/>
        </linearGradient>
      </defs>
      <rect width="600" height="600" fill="url(#vignette)"/>
      <!-- Renaissance window & Florence hills -->
      <rect x="360" y="80" width="180" height="260" rx="8" fill="#1c2538"/>
      <path d="M 360 260 Q 420 210 470 240 Q 520 220 540 260 L 540 340 L 360 340 Z" fill="#0f172a" opacity="0.8"/>
      <circle cx="480" cy="140" r="28" fill="#fef08a" opacity="0.3"/>
      <!-- Window stone frame -->
      <path d="M 355 75 L 545 75 L 545 345 L 355 345 Z" fill="none" stroke="#78350f" stroke-width="6"/>
      <!-- Renaissance Velvet Robes -->
      <path d="M 120 600 C 120 440 200 400 300 400 C 400 400 480 440 480 600 Z" fill="url(#velvet)"/>
      <path d="M 230 400 L 300 490 L 370 400 Z" fill="#f8fafc"/>
      <path d="M 270 410 L 300 520 L 330 410 Z" fill="url(#goldCollar)"/>
      <!-- Gold Chain -->
      <path d="M 210 420 Q 300 480 390 420" fill="none" stroke="url(#goldCollar)" stroke-width="8"/>
      <!-- Neck -->
      <rect x="260" y="310" width="80" height="110" fill="#ea580c" rx="15" opacity="0.9"/>
      <!-- Face -->
      <ellipse cx="300" cy="250" rx="95" ry="120" fill="#ea580c"/>
      <!-- Sfumato facial highlights -->
      <ellipse cx="285" cy="235" rx="75" ry="95" fill="#fdba74" opacity="0.85"/>
      <!-- Hair Renaissance braided netting -->
      <path d="M 195 240 C 190 120 410 120 405 240 C 405 180 375 140 300 140 C 225 140 195 180 195 240 Z" fill="#292524"/>
      <circle cx="300" cy="170" r="10" fill="url(#goldCollar)"/>
      <!-- Eyebrows -->
      <path d="M 235 210 Q 265 202 280 210" stroke="#1c1917" stroke-width="4.5" stroke-linecap="round" fill="none"/>
      <path d="M 320 210 Q 335 202 365 210" stroke="#1c1917" stroke-width="4.5" stroke-linecap="round" fill="none"/>
      <!-- Eyes Renaissance gaze -->
      <ellipse cx="255" cy="230" rx="13" ry="9" fill="#ffffff"/>
      <circle cx="256" cy="230" r="6" fill="#1e293b"/>
      <ellipse cx="345" cy="230" rx="13" ry="9" fill="#ffffff"/>
      <circle cx="344" cy="230" r="6" fill="#1e293b"/>
      <!-- Sfumato shadow nose -->
      <path d="M 300 220 L 293 270 L 308 270" stroke="#9a3412" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <!-- Renaissance subtle Mona Lisa smile -->
      <path d="M 275 310 Q 300 318 325 310" stroke="#7f1d1d" stroke-width="4" stroke-linecap="round" fill="none"/>
      <!-- Craquelure antique oil glaze -->
      <circle cx="300" cy="300" r="280" fill="none" stroke="#d97706" stroke-width="1" stroke-opacity="0.15" stroke-dasharray="15 20"/>
    </svg>`)}`
  );

  const [lore, setLore] = useState<string>(
    'Archived in Florence, 1505 CE. The subject stands inside an artisan workshop overlooking the Arno river, garbed in tailored Florentine velvet doublet with hand-embroidered gold trim. Facial biometrics seamlessly preserved with Renaissance chiaroscuro lighting.'
  );

  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [editHistory, setEditHistory] = useState<string[]>(['Initial timeline synthesis in Florence']);

  const initialEgyptSvg = `data:image/svg+xml;base64,${btoa(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="600" height="600">
    <defs>
      <radialGradient id="egyptBg" cx="50%" cy="50%" r="70%">
        <stop offset="30%" stop-color="#78350f"/>
        <stop offset="70%" stop-color="#291807"/>
        <stop offset="100%" stop-color="#0c0702"/>
      </radialGradient>
      <linearGradient id="lapisCollar" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#d97706"/>
        <stop offset="25%" stop-color="#1d4ed8"/>
        <stop offset="50%" stop-color="#fbbf24"/>
        <stop offset="75%" stop-color="#0284c7"/>
        <stop offset="100%" stop-color="#d97706"/>
      </linearGradient>
      <linearGradient id="sheerLinen" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#fefce8" stop-opacity="0.95"/>
        <stop offset="100%" stop-color="#fde047" stop-opacity="0.7"/>
      </linearGradient>
    </defs>
    <rect width="600" height="600" fill="url(#egyptBg)"/>
    <rect x="60" y="40" width="100" height="520" fill="#451a03" opacity="0.6"/>
    <circle cx="110" cy="110" r="16" fill="#d97706" opacity="0.4"/>
    <circle cx="110" cy="170" r="12" fill="#d97706" opacity="0.4"/>
    <circle cx="480" cy="160" r="70" fill="#f59e0b" opacity="0.25"/>
    <path d="M 140 600 C 140 430 210 390 300 390 C 390 390 460 430 460 600 Z" fill="url(#sheerLinen)"/>
    <path d="M 190 380 Q 300 480 410 380 C 430 430 400 490 300 500 C 200 490 170 430 190 380 Z" fill="url(#lapisCollar)"/>
    <rect x="260" y="300" width="80" height="110" fill="#ea580c" rx="15"/>
    <ellipse cx="300" cy="245" rx="90" ry="115" fill="#ea580c"/>
    <ellipse cx="290" cy="235" rx="72" ry="92" fill="#fdba74" opacity="0.9"/>
    <path d="M 190 230 C 180 110 420 110 410 230 C 420 340 395 380 385 410 C 370 350 395 240 300 240 C 205 240 230 350 215 410 C 205 380 180 340 190 230 Z" fill="#1c1917"/>
    <rect x="210" y="165" width="180" height="12" rx="4" fill="#fbbf24"/>
    <circle cx="300" cy="160" r="7" fill="#dc2626"/>
    <path d="M 230 220 Q 255 208 280 220 L 290 216" stroke="#09090b" stroke-width="5" stroke-linecap="round" fill="none"/>
    <path d="M 320 220 Q 345 208 370 220 L 380 216" stroke="#09090b" stroke-width="5" stroke-linecap="round" fill="none"/>
    <ellipse cx="258" cy="226" rx="14" ry="8" fill="#ffffff"/>
    <circle cx="260" cy="226" r="6" fill="#18181b"/>
    <ellipse cx="342" cy="226" rx="14" ry="8" fill="#ffffff"/>
    <circle cx="340" cy="226" r="6" fill="#18181b"/>
    <path d="M 300 220 L 295 265 L 306 265" stroke="#9a3412" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <path d="M 280 302 Q 300 310 320 302" stroke="#991b1b" stroke-width="3.5" stroke-linecap="round" fill="none"/>
    <circle cx="300" cy="300" r="275" fill="none" stroke="#f59e0b" stroke-width="1.5" stroke-opacity="0.2" stroke-dasharray="8 12"/>
  </svg>`)}`;

  const [records, setRecords] = useState<TimeTravelRecord[]>([
    {
      id: 'rec-init-florence',
      timestamp: Date.now() - 3600000,
      originalImage: defaultSample.imageDataUri,
      generatedImage: generatedImage!,
      era: HISTORICAL_ERAS[3],
      lore: 'Archived in Florence, 1505 CE. The subject stands inside an artisan workshop overlooking the Arno river, garbed in tailored Florentine velvet doublet with hand-embroidered gold trim.',
      editCount: 0,
      editHistory: ['Initial timeline synthesis in Florence']
    },
    {
      id: 'rec-init-egypt',
      timestamp: Date.now() - 7200000,
      originalImage: defaultSample.imageDataUri,
      generatedImage: initialEgyptSvg,
      era: HISTORICAL_ERAS[0],
      lore: 'Archived in Thebes, 1350 BCE. Subject attired as royal court scribe beside carved limestone pillars at sunset, adorned in pleated linen kalasiris and lapis collar.',
      editCount: 0,
      editHistory: ['Initial timeline synthesis in Thebes']
    }
  ]);
  const [activeRecordId, setActiveRecordId] = useState<string | null>('rec-init-florence');

  // Format internal neural engine names to user-friendly titles
  const sanitizeModelName = (name: string): string => {
    if (!name) return 'Chronos Neural Engine';
    if (/procedural/i.test(name)) return 'Chronos Procedural Engine';
    if (/nano-banana-3|banana|nano/i.test(name)) return 'Chronos Diffusion v3';
    if (/lite-image|flash-lite-image/i.test(name)) return 'Chronos Diffusion Lite';
    if (/hydrogen/i.test(name)) return 'Chronos Biometrics v4';
    if (/argon/i.test(name)) return 'Chronos Biometrics Pro';
    if (/flash-lite|3\.8-flash|flash/i.test(name)) return 'Chronos Biometrics Engine';
    return name.replace(/gemini[-_]?/gi, 'Chronos ');
  };

  const [analysisModelUsed, setAnalysisModelUsed] = useState<string>('Chronos Biometrics Engine');
  const [generationModelUsed, setGenerationModelUsed] = useState<string>('Chronos Diffusion Engine');
  const [isPassportOpen, setIsPassportOpen] = useState<boolean>(false);
  const [isGuideOpen, setIsGuideOpen] = useState<boolean>(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  const [autoSaveEnabled, setAutoSaveEnabledState] = useState<boolean>(isAutoSaveEnabled);
  const [lastSavedTime, setLastSavedTime] = useState<number | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Restore state from localStorage on initial mount if auto-save is enabled
  useEffect(() => {
    const saved = loadTemporalState();
    if (saved) {
      setAutoSaveEnabledState(saved.autoSaveEnabled);
      if (saved.autoSaveEnabled) {
        if (saved.selectedImage) setSelectedImage(saved.selectedImage);
        if (saved.eraId) {
          const matchedEra = HISTORICAL_ERAS.find((e) => e.id === saved.eraId);
          if (matchedEra) setSelectedEra(matchedEra);
        }
        if (typeof saved.customPrompt === 'string') setCustomPrompt(saved.customPrompt);
        if (saved.styleMode) setStyleMode(saved.styleMode);
        if (saved.analysis) setAnalysis(saved.analysis);
        if (saved.lastSavedTimestamp) setLastSavedTime(saved.lastSavedTimestamp);
      }
    }
  }, []);

  // Debounced auto-save effect
  useEffect(() => {
    if (!autoSaveEnabled) return;

    const timer = setTimeout(() => {
      saveTemporalState({
        selectedImage,
        eraId: selectedEra.id,
        customPrompt,
        styleMode,
        analysis,
        autoSaveEnabled,
        lastSavedTimestamp: Date.now()
      });
      setLastSavedTime(Date.now());
    }, 400);

    return () => clearTimeout(timer);
  }, [selectedImage, selectedEra, customPrompt, styleMode, analysis, autoSaveEnabled]);

  const handleToggleAutoSave = (enabled: boolean) => {
    setAutoSaveEnabledState(enabled);
    setAutoSaveEnabled(enabled);
    if (enabled) {
      saveTemporalState({
        selectedImage,
        eraId: selectedEra.id,
        customPrompt,
        styleMode,
        analysis,
        autoSaveEnabled: true,
        lastSavedTimestamp: Date.now()
      });
      setLastSavedTime(Date.now());
    }
  };

  const handleClearSavedState = () => {
    clearTemporalState();
    setLastSavedTime(null);
    setCustomPrompt('');
    setSelectedEra(HISTORICAL_ERAS[3]);
  };

  const handleManualSave = () => {
    saveTemporalState({
      selectedImage,
      eraId: selectedEra.id,
      customPrompt,
      styleMode,
      analysis,
      autoSaveEnabled,
      lastSavedTimestamp: Date.now()
    });
    setLastSavedTime(Date.now());
  };

  // Handle image selection
  const handleImageSelected = (dataUri: string, sampleInfo?: SamplePortrait) => {
    setSelectedImage(dataUri);
    setGeneratedImage(null);
    setErrorMessage(null);
  };

  // Analyze face biometrics
  const handleAnalyzePortrait = async () => {
    if (!selectedImage) return;
    setIsAnalyzing(true);
    setErrorMessage(null);
    sound.playWarp();

    try {
      const response = await fetch('/api/analyze-portrait', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageUri: selectedImage }),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Failed to analyze portrait');
      }

      setAnalysis(data.analysis);
      if (data.modelUsed) {
        setAnalysisModelUsed(sanitizeModelName(data.modelUsed));
      }
      sound.playSuccess();

      // If recommended era found, switch to top recommendation
      if (data.analysis.recommendedEras?.length > 0) {
        const topEraId = data.analysis.recommendedEras[0].eraId;
        const matchingEra = HISTORICAL_ERAS.find((e) => e.id === topEraId);
        if (matchingEra) {
          setSelectedEra(matchingEra);
        }
      }
    } catch (err: any) {
      console.error('Analysis error:', err);
      setErrorMessage(err.message || 'Analysis error occurred');
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Generate historical portrait using neural diffusion synthesis
  const handleGenerateTravel = async () => {
    if (!selectedImage) {
      setErrorMessage('Please select or upload a portrait first.');
      return;
    }

    setIsGenerating(true);
    setErrorMessage(null);
    sound.playWarp();

    const facialTraitsSummary = analysis
      ? `${analysis.facialStructure}, ${analysis.expression}, ${analysis.hairStyleAndTone}`
      : undefined;

    try {
      const response = await fetch('/api/generate-travel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageUri: selectedImage,
          eraId: selectedEra.id,
          customPrompt: customPrompt.trim(),
          styleMode,
          facialTraitsSummary,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Synthesis error occurred');
      }

      setGeneratedImage(data.generatedImageUrl);
      setLore(data.lore);
      if (data.modelUsed) {
        setGenerationModelUsed(sanitizeModelName(data.modelUsed));
      }
      sound.playSuccess();

      // Save to history records
      // Save to history records
      const initialHistory = [`Displaced to ${selectedEra.name} (${selectedEra.displayYear})`];
      const newRecord: TimeTravelRecord = {
        id: `rec-${Date.now()}`,
        timestamp: Date.now(),
        originalImage: selectedImage,
        generatedImage: data.generatedImageUrl,
        era: selectedEra,
        customPrompt,
        lore: data.lore,
        analysis: analysis || undefined,
        editCount: 0,
        editHistory: initialHistory
      };

      setRecords((prev) => [newRecord, ...prev]);
      setActiveRecordId(newRecord.id);
      setEditHistory(initialHistory);
    } catch (err: any) {
      console.error('Synthesis error:', err);
      setErrorMessage(err.message || 'Failed to synthesize historical portrait');
    } finally {
      setIsGenerating(false);
    }
  };

  // Edit historical image with text prompts using neural diffusion
  const handleEditImage = async (instruction: string) => {
    if (!generatedImage) return;

    setIsEditing(true);
    setErrorMessage(null);
    sound.playWarp();

    try {
      const response = await fetch('/api/edit-travel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageUri: generatedImage,
          editInstruction: instruction,
          currentLore: lore,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Failed to edit historical image');
      }

      setGeneratedImage(data.editedImageUrl);
      if (data.lore) {
        setLore(data.lore);
      }
      if (data.modelUsed) {
        setGenerationModelUsed(sanitizeModelName(data.modelUsed));
      }
      sound.playSuccess();

      const newHistory = [...editHistory, instruction];
      setEditHistory(newHistory);

      // Update active record in session history
      if (activeRecordId) {
        setRecords((prev) =>
          prev.map((r) =>
            r.id === activeRecordId
              ? {
                  ...r,
                  generatedImage: data.editedImageUrl,
                  lore: data.lore || r.lore,
                  editCount: (r.editCount || 0) + 1,
                  editHistory: newHistory
                }
              : r
          )
        );
      }
    } catch (err: any) {
      console.error('Edit error:', err);
      setErrorMessage(err.message || 'Failed to modify image');
    } finally {
      setIsEditing(false);
    }
  };

  const handleSelectRecord = (record: TimeTravelRecord) => {
    setErrorMessage(null);
    setSelectedEra(record.era);
    sound.updateEraRift(record.era);
    setGeneratedImage(record.generatedImage);
    setLore(record.lore);
    setSelectedImage(record.originalImage);
    setActiveRecordId(record.id);
    setEditHistory(record.editHistory || [`Displaced to ${record.era.name} (${record.era.displayYear})`]);
  };

  const handleRecalibrateStability = () => {
    sound.playSuccess();
    const stabilizedEntry = `Stabilized quantum anchor in ${selectedEra.name}`;
    if (activeRecordId) {
      setRecords((prev) =>
        prev.map((r) =>
          r.id === activeRecordId
            ? {
                ...r,
                editCount: 0,
                editHistory: [stabilizedEntry]
              }
            : r
        )
      );
    }
    setEditHistory([stabilizedEntry]);
  };

  const handleDeleteRecord = (recordId: string) => {
    setRecords((prev) => prev.filter((r) => r.id !== recordId));
    if (activeRecordId === recordId) {
      const remaining = records.filter((r) => r.id !== recordId);
      if (remaining.length > 0) {
        handleSelectRecord(remaining[0]);
      } else {
        setActiveRecordId(null);
        setGeneratedImage(null);
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#08090d] text-slate-100 flex flex-col font-sans">
      {/* Header */}
      <Header
        currentYear={selectedEra.year}
        onOpenHelp={() => setIsGuideOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
        activeTravelCount={records.length}
        autoSaveEnabled={autoSaveEnabled}
      />

      {/* Error notification banner */}
      {errorMessage && (
        <div className="max-w-7xl mx-auto px-4 mt-3 w-full">
          <div className="p-3 rounded-xl bg-red-950/80 border border-red-800/80 text-red-200 text-xs flex items-center justify-between shadow-lg">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
              <span>{errorMessage}</span>
            </div>
            <button
              type="button"
              onClick={() => setErrorMessage(null)}
              className="p-1 hover:bg-red-900 rounded"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Main Workspace */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 lg:px-8 py-6 space-y-6">
        {/* Hero Intro Banner */}
        <div className="relative rounded-3xl overflow-hidden p-6 lg:p-8 border border-amber-900/40 bg-gradient-to-r from-amber-950/30 via-[#0f121a] to-slate-900 shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
          <div className="relative max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 font-mono text-xs">
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI-Powered Chronological Translocation Studio</span>
            </div>
            <h2 className="font-heading text-2xl lg:text-3xl font-bold text-amber-100 tracking-wide">
              Step Into Any Epoch of Human History.
            </h2>
            <p className="text-slate-300 text-xs lg:text-sm leading-relaxed">
              Upload any human portrait. Powered by <strong className="text-amber-300">multimodal neural biometrics</strong> for facial architecture & era affinity analysis, and <strong className="text-amber-300">photorealistic temporal diffusion</strong> for historical synthesis and iterative text prompt modification.
            </p>
          </div>
        </div>

        {/* 1. Step 1: Traveler Upload & Selection */}
        <TravelerUpload
          selectedImage={selectedImage}
          onImageSelected={handleImageSelected}
          isAnalyzing={isAnalyzing}
          onAnalyze={handleAnalyzePortrait}
          hasAnalysis={analysis !== null}
        />

        {/* Biometric Analysis Dossier (if analyzed) */}
        {analysis && (
          <AnalysisPanel
            analysis={analysis}
            modelUsed={analysisModelUsed}
            onSelectEra={(eraId) => {
              const matched = HISTORICAL_ERAS.find((e) => e.id === eraId);
              if (matched) {
                setSelectedEra(matched);
                sound.updateEraRift(matched);
              }
            }}
            selectedEraId={selectedEra.id}
          />
        )}

        {/* 2. Step 2: Era Selection & Timeline Calibrator */}
        <EraSelector
          selectedEra={selectedEra}
          onSelectEra={setSelectedEra}
          styleMode={styleMode}
          onStyleModeChange={setStyleMode}
          customPrompt={customPrompt}
          onCustomPromptChange={setCustomPrompt}
        />

        {/* Chronological Distance & Flight Vector Timeline */}
        <TemporalDistanceTimeline
          selectedEra={selectedEra}
          currentYear={2026}
          onSelectWaypointEra={setSelectedEra}
        />

        {/* 3. Step 3: Temporal Observation Rift (Before/After Split Slider) */}
        <TimeTravelCanvas
          originalImage={selectedImage}
          generatedImage={generatedImage}
          isGenerating={isGenerating}
          era={selectedEra}
          lore={lore}
          onGenerate={handleGenerateTravel}
          onOpenPassport={() => setIsPassportOpen(true)}
          canGenerate={selectedImage !== null}
          modelUsed={generationModelUsed}
        />

        {/* Dynamic Temporal Stability & Drift Meter (Recharts Circular Progress) */}
        {generatedImage && (
          <TemporalDriftMeter
            editCount={records.find((r) => r.id === activeRecordId)?.editCount ?? Math.max(0, editHistory.length - 1)}
            editHistory={records.find((r) => r.id === activeRecordId)?.editHistory ?? editHistory}
            eraName={selectedEra.name}
            portraitLabel={
              records.find((r) => r.id === activeRecordId)
                ? `${selectedEra.name} (${selectedEra.displayYear})`
                : `${selectedEra.name}`
            }
            onRecalibrate={handleRecalibrateStability}
          />
        )}

        {/* 4. Step 4: Text Prompt Editor with Neural Diffusion */}
        {generatedImage && (
          <PromptEditor
            onEditImage={handleEditImage}
            isEditing={isEditing}
            canEdit={generatedImage !== null}
            history={editHistory}
          />
        )}

        {/* Hall of Lifetimes Archive Gallery */}
        <TimelineGallery
          records={records}
          activeRecordId={activeRecordId}
          onSelectRecord={handleSelectRecord}
          onDeleteRecord={handleDeleteRecord}
        />
      </main>

      {/* Footer */}
      <footer className="mt-12 border-t border-slate-900 bg-[#06070a] px-6 py-6 text-center text-xs text-slate-500 font-mono">
        <p>
          Chronos Historical Time Travel Studio • High-Fidelity Facial Biometrics & Historical Portrait Synthesis
        </p>
        <p className="mt-1 text-[11px] text-slate-600">
          Continuous Timeline Preservation Engine • Quantum Coordinates 2026 AD
        </p>
      </footer>

      {/* Passport / Visa Modal */}
      {generatedImage && (
        <PassportModal
          isOpen={isPassportOpen}
          onClose={() => setIsPassportOpen(false)}
          travelerImage={generatedImage}
          era={selectedEra}
          lore={lore}
          analysis={analysis || undefined}
        />
      )}

      {/* Guide Modal */}
      <GuideModal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
      />

      {/* Settings Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        autoSaveEnabled={autoSaveEnabled}
        onToggleAutoSave={handleToggleAutoSave}
        onClearSavedState={handleClearSavedState}
        onManualSave={handleManualSave}
        lastSavedTime={lastSavedTime}
        selectedEra={selectedEra}
      />
    </div>
  );
}
