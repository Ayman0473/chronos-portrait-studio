import React, { useRef, useState, useEffect } from 'react';
import { Upload, Camera, Sparkles, User, RefreshCw, CheckCircle2, AlertCircle, X } from 'lucide-react';
import { SAMPLE_PORTRAITS, SamplePortrait } from '../data/samplePortraits.ts';
import { sound } from '../utils/audio.ts';

interface TravelerUploadProps {
  selectedImage: string | null;
  onImageSelected: (dataUri: string, sampleInfo?: SamplePortrait) => void;
  isAnalyzing: boolean;
  onAnalyze: () => void;
  hasAnalysis: boolean;
}

export const TravelerUpload: React.FC<TravelerUploadProps> = ({
  selectedImage,
  onImageSelected,
  isAnalyzing,
  onAnalyze,
  hasAnalysis
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [activeSampleId, setActiveSampleId] = useState<string>('traveler-alex');
  const [cameraActive, setCameraActive] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
      }
    };
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    setUploadError(null);
    if (!file.type.startsWith('image/')) {
      setUploadError('Please select a valid image file (PNG, JPEG, or WebP).');
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      if (typeof event.target?.result === 'string') {
        sound.playTick();
        setActiveSampleId('');
        onImageSelected(event.target.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleSelectSample = (sample: SamplePortrait) => {
    setUploadError(null);
    sound.playTick();
    setActiveSampleId(sample.id);
    onImageSelected(sample.imageDataUri, sample);
  };

  const startCamera = async () => {
    setUploadError(null);
    try {
      setCameraActive(true);
      const stream = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 640, facingMode: 'user' } });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error('Camera access denied or unavailable', err);
      setCameraActive(false);
      setUploadError('Could not access camera. Please use file upload or select a preset traveler.');
    }
  };

  const captureCamera = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = 400;
      canvas.height = 400;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0, 400, 400);
        const dataUri = canvas.toDataURL('image/jpeg', 0.9);
        stopCamera();
        setActiveSampleId('');
        sound.playTick();
        onImageSelected(dataUri);
      }
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setCameraActive(false);
  };

  return (
    <div className="bg-[#0f121a]/90 rounded-2xl border border-slate-800 p-5 shadow-xl relative overflow-hidden">
      {/* Decorative background brass line */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />

      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <User className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-amber-200 font-heading">
              1. Step Into Temporal Pod
            </h2>
            <p className="text-xs text-slate-400">Provide a human portrait to anchor timeline coordinates</p>
          </div>
        </div>

        {hasAnalysis && (
          <span className="flex items-center gap-1 text-[11px] font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-800/40 px-2 py-0.5 rounded-full">
            <CheckCircle2 className="w-3 h-3" /> Biometrics Analyzed
          </span>
        )}
      </div>

      {uploadError && (
        <div className="mb-4 p-2.5 rounded-xl bg-red-950/60 border border-red-800/70 text-red-200 text-xs flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
            <span>{uploadError}</span>
          </div>
          <button
            type="button"
            onClick={() => setUploadError(null)}
            className="p-0.5 hover:bg-red-900 rounded"
            aria-label="Dismiss upload error"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        {/* Left: Image Preview & Uploader */}
        <div className="md:col-span-5 flex flex-col items-center justify-center">
          {cameraActive ? (
            <div className="relative w-full aspect-square max-w-[260px] rounded-xl overflow-hidden border-2 border-amber-500 bg-black flex flex-col items-center justify-center">
              <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
              <div className="absolute bottom-2 flex items-center gap-2">
                <button
                  type="button"
                  onClick={captureCamera}
                  className="px-3 py-1.5 rounded-lg bg-amber-500 text-slate-950 font-semibold text-xs flex items-center gap-1.5 shadow-lg"
                >
                  <Camera className="w-3.5 h-3.5" /> Capture
                </button>
                <button
                  type="button"
                  onClick={stopCamera}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 text-xs"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : selectedImage ? (
            <div className="relative group w-full aspect-square max-w-[240px] rounded-2xl overflow-hidden border border-amber-500/40 bg-slate-950/60 shadow-[0_0_20px_rgba(217,119,6,0.15)]">
              <img
                src={selectedImage}
                alt="Selected traveler portrait"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center p-3">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-3 py-1 rounded-lg bg-amber-500 text-slate-950 text-xs font-semibold flex items-center gap-1 shadow-lg"
                >
                  <RefreshCw className="w-3 h-3" /> Change Photo
                </button>
              </div>
              <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/60 backdrop-blur-sm text-[10px] font-mono text-amber-300 border border-amber-500/20">
                SUBJECT ANCHOR
              </div>
            </div>
          ) : (
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`w-full aspect-square max-w-[240px] rounded-2xl border-2 border-dashed flex flex-col items-center justify-center p-4 text-center cursor-pointer transition-all ${
                isDragging
                  ? 'border-amber-400 bg-amber-500/10'
                  : 'border-slate-700 hover:border-amber-500/50 bg-slate-900/40'
              }`}
            >
              <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-400 mb-2">
                <Upload className="w-5 h-5" />
              </div>
              <p className="text-xs font-medium text-slate-300">Drop your photo here</p>
              <p className="text-[11px] text-slate-500 mt-1">or browse file / selfie</p>
            </div>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
          />

          <div className="flex items-center gap-2 mt-3 w-full max-w-[240px]">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex-1 py-1.5 px-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs text-slate-300 font-medium transition-colors flex items-center justify-center gap-1.5"
            >
              <Upload className="w-3.5 h-3.5 text-amber-400" /> Upload File
            </button>
            <button
              type="button"
              onClick={startCamera}
              className="py-1.5 px-3 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs text-slate-300 font-medium transition-colors flex items-center justify-center gap-1.5"
              title="Take webcam portrait"
            >
              <Camera className="w-3.5 h-3.5 text-amber-400" /> Camera
            </button>
          </div>
        </div>

        {/* Right: Presets & Analysis Trigger */}
        <div className="md:col-span-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                Or Select Historical Voyager Preset:
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {SAMPLE_PORTRAITS.map((sample) => {
                const isSelected = activeSampleId === sample.id;
                return (
                  <button
                    key={sample.id}
                    type="button"
                    onClick={() => handleSelectSample(sample)}
                    className={`p-2 rounded-xl text-left border transition-all flex flex-col items-center text-center ${
                      isSelected
                        ? 'bg-amber-500/15 border-amber-500/60 shadow-[0_0_12px_rgba(217,119,6,0.2)]'
                        : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="w-14 h-14 rounded-full overflow-hidden border border-amber-500/30 mb-1.5 bg-slate-950">
                      <img
                        src={sample.imageDataUri}
                        alt={sample.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="text-[11px] font-semibold text-slate-200 truncate w-full">
                      {sample.name}
                    </div>
                    <div className="text-[9px] text-amber-400 font-mono truncate w-full">
                      {sample.persona}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-3 p-2.5 rounded-lg bg-slate-950/60 border border-slate-800/80 text-[11px] text-slate-400 flex items-start gap-2">
              <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>
                Tip: Clear, front-facing lighting with natural facial expression yields the most authentic time-travel realism when synthesizing period garments.
              </span>
            </div>
          </div>

          {/* Biometric Analysis Button */}
          <div className="mt-4 pt-3 border-t border-slate-800/80">
            <button
              type="button"
              onClick={onAnalyze}
              disabled={!selectedImage || isAnalyzing}
              className={`w-full py-2.5 px-4 rounded-xl font-medium text-xs tracking-wide transition-all flex items-center justify-center gap-2 ${
                !selectedImage
                  ? 'bg-slate-800/50 text-slate-500 cursor-not-allowed border border-slate-800'
                  : isAnalyzing
                  ? 'bg-amber-600/30 text-amber-300 border border-amber-500/40 cursor-wait'
                  : 'bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-slate-950 font-semibold shadow-[0_0_20px_rgba(217,119,6,0.3)]'
              }`}
            >
              {isAnalyzing ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-amber-300" />
                  <span>Decoding Facial Geometry...</span>
                </>
              ) : hasAnalysis ? (
                <>
                  <Sparkles className="w-4 h-4 text-slate-950" />
                  <span>Re-analyze Facial Traits</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-slate-950" />
                  <span>Analyze Facial Traits & Era Affinity</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
