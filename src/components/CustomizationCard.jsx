import React, { useRef } from 'react';
import { Sliders, Image as ImageIcon, Upload, X, ShieldAlert, CheckCircle2 } from 'lucide-react';

const ERROR_LEVELS = [
  { id: 'L', name: 'Low (7%)', desc: 'Best for crisp scans with zero obstruction' },
  { id: 'M', name: 'Medium (15%)', desc: 'Standard balance (Recommended)' },
  { id: 'Q', name: 'Quartile (25%)', desc: 'Higher resilience for industrial use' },
  { id: 'H', name: 'High (30%)', desc: 'Required for custom logos & graphics' },
];

export default function CustomizationCard({
  size,
  onChangeSize,
  margin,
  onChangeMargin,
  errorCorrectionLevel,
  onChangeErrorCorrectionLevel,
  logoUrl,
  onChangeLogoUrl,
}) {
  const fileInputRef = useRef(null);

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        alert('Please select an image file (PNG, JPG, SVG, WebP)');
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result;
        if (typeof result === 'string') {
          onChangeLogoUrl(result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveLogo = () => {
    onChangeLogoUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <label className="text-sm font-semibold text-slate-800 flex items-center gap-1.5">
          <Sliders className="w-4 h-4 text-indigo-600" />
          Settings & Branding
        </label>
      </div>

      {/* Grid for Size and Error Correction */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Size Preset & Slider */}
        <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-700">QR Resolution</span>
            <span className="text-xs font-mono font-semibold text-indigo-600">{size}x{size}px</span>
          </div>

          <div className="flex items-center space-x-1.5 bg-white p-1 rounded-lg border border-slate-200">
            {[
              { label: 'Small', val: 256 },
              { label: 'Medium', val: 512 },
              { label: 'Large', val: 1024 },
            ].map((s) => (
              <button
                key={s.label}
                type="button"
                onClick={() => onChangeSize(s.val)}
                className={`flex-1 py-1 text-xs font-medium rounded transition-all tap-target ${
                  size === s.val
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          <input
            type="range"
            min={200}
            max={1024}
            step={32}
            value={size}
            onChange={(e) => onChangeSize(Number(e.target.value))}
            className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            aria-label="Resolution slider"
          />
        </div>

        {/* Error Correction Level */}
        <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-700">Error Correction</span>
            {logoUrl && (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-700 bg-indigo-100/80 px-1.5 py-0.5 rounded">
                Auto-Locked to H
              </span>
            )}
          </div>

          <select
            value={logoUrl ? 'H' : errorCorrectionLevel}
            disabled={!!logoUrl}
            onChange={(e) => onChangeErrorCorrectionLevel(e.target.value)}
            className="w-full px-3 py-2 text-xs sm:text-sm font-medium bg-white border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 disabled:bg-slate-100 disabled:text-slate-500 disabled:cursor-not-allowed"
          >
            {ERROR_LEVELS.map((lvl) => (
              <option key={lvl.id} value={lvl.id}>
                {lvl.name}
              </option>
            ))}
          </select>

          <p className="text-[11px] text-slate-500 leading-tight">
            {logoUrl
              ? 'Automatically set to High (30%) to ensure clean scans with your logo.'
              : ERROR_LEVELS.find((l) => l.id === errorCorrectionLevel)?.desc}
          </p>
        </div>
      </div>

      {/* Margin / Quiet Zone Control */}
      <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-slate-700">Quiet Zone (Margin)</span>
          <span className="text-xs font-mono font-semibold text-slate-600">{margin} blocks</span>
        </div>
        <input
          type="range"
          min={0}
          max={6}
          step={1}
          value={margin}
          onChange={(e) => onChangeMargin(Number(e.target.value))}
          className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
          aria-label="Margin slider"
        />
        <div className="flex justify-between text-[10px] text-slate-400 mt-1">
          <span>None (0)</span>
          <span>Standard (2)</span>
          <span>Wide (6)</span>
        </div>
      </div>

      {/* Center Logo Upload */}
      <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1.5">
            <ImageIcon className="w-4 h-4 text-indigo-600" />
            <span className="text-xs font-semibold text-slate-800">Center Logo (Optional)</span>
          </div>
          {logoUrl && (
            <span className="flex items-center gap-1 text-[11px] font-medium text-emerald-600">
              <CheckCircle2 className="w-3.5 h-3.5" /> Logo Attached
            </span>
          )}
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/png, image/jpeg, image/svg+xml, image/webp"
          onChange={handleFileUpload}
          className="hidden"
          id="logo-file-input"
        />

        {!logoUrl ? (
          <label
            htmlFor="logo-file-input"
            className="flex flex-col items-center justify-center p-4 border-2 border-dashed border-slate-300 hover:border-indigo-500 rounded-xl bg-white hover:bg-indigo-50/20 cursor-pointer transition-colors group tap-target"
          >
            <div className="w-8 h-8 rounded-full bg-slate-100 group-hover:bg-indigo-100 flex items-center justify-center text-slate-500 group-hover:text-indigo-600 transition-colors mb-2">
              <Upload className="w-4 h-4" />
            </div>
            <p className="text-xs font-semibold text-slate-700 group-hover:text-indigo-700">
              Click or drag to upload logo
            </p>
            <p className="text-[11px] text-slate-400 mt-0.5">
              PNG, JPG, SVG or WebP (square recommended)
            </p>
          </label>
        ) : (
          <div className="flex items-center justify-between bg-white p-3 rounded-xl border border-slate-200 shadow-xs">
            <div className="flex items-center space-x-3">
              <div className="relative w-12 h-12 rounded-lg bg-slate-100 border border-slate-200 p-1 flex items-center justify-center overflow-hidden">
                <img
                  src={logoUrl}
                  alt="Uploaded Logo Preview"
                  className="w-full h-full object-contain rounded"
                />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-800">Logo Active</p>
                <p className="text-[11px] text-slate-500">Auto-centered with high scannability</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <label
                htmlFor="logo-file-input"
                className="px-2.5 py-1.5 text-xs font-medium text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-lg cursor-pointer transition-colors border border-indigo-200"
              >
                Change
              </label>
              <button
                type="button"
                onClick={handleRemoveLogo}
                className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                title="Remove logo"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
