import React from 'react';
import { Palette, ArrowLeftRight, Check, AlertCircle } from 'lucide-react';

const PRESET_PALETTES = [
  { name: 'Classic Dark', fg: '#0f172a', bg: '#ffffff' },
  { name: 'Pure Ink', fg: '#000000', bg: '#ffffff' },
  { name: 'Indigo Dream', fg: '#4338ca', bg: '#ffffff' },
  { name: 'Ocean Teal', fg: '#0f766e', bg: '#ffffff' },
  { name: 'Deep Emerald', fg: '#065f46', bg: '#f0fdf4' },
  { name: 'Sunset Amber', fg: '#b45309', bg: '#fffbeb' },
  { name: 'Rose Velvet', fg: '#9f1239', bg: '#fff1f2' },
  { name: 'Dark Mode', fg: '#f8fafc', bg: '#0f172a' },
];

/**
 * Calculates relative luminance for basic contrast warning
 */
function getLuminance(hex) {
  const c = hex.replace('#', '');
  if (c.length !== 6) return 0.5;
  const r = parseInt(c.substr(0, 2), 16) / 255;
  const g = parseInt(c.substr(2, 2), 16) / 255;
  const b = parseInt(c.substr(4, 2), 16) / 255;

  const a = [r, g, b].map((v) => {
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
}

function getContrastRatio(hex1, hex2) {
  const lum1 = getLuminance(hex1);
  const lum2 = getLuminance(hex2);
  const brightest = Math.max(lum1, lum2);
  const darkest = Math.min(lum1, lum2);
  return (brightest + 0.05) / (darkest + 0.05);
}

export default function ColorPicker({ fgColor, bgColor, onChangeFg, onChangeBg }) {
  const contrastRatio = getContrastRatio(fgColor, bgColor);
  const isLowContrast = contrastRatio < 2.5;

  const handleSwap = () => {
    const temp = fgColor;
    onChangeFg(bgColor);
    onChangeBg(temp);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <label className="text-sm font-semibold text-slate-800 flex items-center gap-1.5">
          <Palette className="w-4 h-4 text-indigo-600" />
          Color Customization
        </label>
        <button
          type="button"
          onClick={handleSwap}
          className="text-xs text-slate-500 hover:text-indigo-600 flex items-center gap-1 font-medium px-2 py-1 rounded-md hover:bg-slate-100 transition-colors tap-target"
          title="Swap Foreground and Background colors"
        >
          <ArrowLeftRight className="w-3.5 h-3.5" />
          <span>Swap Colors</span>
        </button>
      </div>

      {/* Primary Pickers Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Foreground Color */}
        <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-slate-600">Foreground (Pattern)</span>
            <span className="text-xs font-mono font-medium text-slate-500 uppercase">{fgColor}</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="relative w-10 h-10 rounded-lg overflow-hidden border border-slate-300 shadow-inner flex-shrink-0">
              <input
                type="color"
                value={fgColor}
                onChange={(e) => onChangeFg(e.target.value)}
                className="absolute -top-2 -left-2 w-14 h-14 cursor-pointer border-0 bg-transparent p-0"
                aria-label="Foreground color picker"
              />
            </div>
            <input
              type="text"
              value={fgColor}
              onChange={(e) => {
                let val = e.target.value;
                if (!val.startsWith('#')) val = '#' + val;
                if (/^#[0-9A-Fa-f]{0,6}$/.test(val)) onChangeFg(val);
              }}
              className="flex-1 px-3 py-2 text-sm font-mono bg-white border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              maxLength={7}
              placeholder="#000000"
            />
          </div>
        </div>

        {/* Background Color */}
        <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-slate-600">Background</span>
            <span className="text-xs font-mono font-medium text-slate-500 uppercase">{bgColor}</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="relative w-10 h-10 rounded-lg overflow-hidden border border-slate-300 shadow-inner flex-shrink-0">
              <input
                type="color"
                value={bgColor}
                onChange={(e) => onChangeBg(e.target.value)}
                className="absolute -top-2 -left-2 w-14 h-14 cursor-pointer border-0 bg-transparent p-0"
                aria-label="Background color picker"
              />
            </div>
            <input
              type="text"
              value={bgColor}
              onChange={(e) => {
                let val = e.target.value;
                if (!val.startsWith('#')) val = '#' + val;
                if (/^#[0-9A-Fa-f]{0,6}$/.test(val)) onChangeBg(val);
              }}
              className="flex-1 px-3 py-2 text-sm font-mono bg-white border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              maxLength={7}
              placeholder="#FFFFFF"
            />
          </div>
        </div>
      </div>

      {/* Contrast Warning if needed */}
      {isLowContrast && (
        <div className="flex items-center gap-2 p-2.5 bg-amber-50 border border-amber-200 rounded-lg text-amber-800 text-xs">
          <AlertCircle className="w-4 h-4 flex-shrink-0 text-amber-600" />
          <span>
            <strong>Low contrast warning:</strong> The foreground and background colors might make the QR code hard for phone cameras to scan.
          </span>
        </div>
      )}

      {/* Preset Palettes */}
      <div>
        <span className="text-xs font-medium text-slate-500 mb-2 block">Quick Palettes</span>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {PRESET_PALETTES.map((palette) => {
            const isSelected = fgColor.toLowerCase() === palette.fg.toLowerCase() && 
                               bgColor.toLowerCase() === palette.bg.toLowerCase();
            return (
              <button
                key={palette.name}
                type="button"
                onClick={() => {
                  onChangeFg(palette.fg);
                  onChangeBg(palette.bg);
                }}
                className={`flex items-center space-x-2 p-2 rounded-lg border text-left transition-all ${
                  isSelected
                    ? 'border-indigo-600 bg-indigo-50/50 ring-1 ring-indigo-500'
                    : 'border-slate-200 bg-white hover:bg-slate-50 hover:border-slate-300'
                }`}
              >
                <div className="flex -space-x-1 items-center">
                  <div
                    className="w-4 h-4 rounded-full border border-slate-300 shadow-xs z-10"
                    style={{ backgroundColor: palette.fg }}
                  />
                  <div
                    className="w-4 h-4 rounded-full border border-slate-300 shadow-xs"
                    style={{ backgroundColor: palette.bg }}
                  />
                </div>
                <span className="text-xs font-medium text-slate-700 truncate flex-1">
                  {palette.name}
                </span>
                {isSelected && <Check className="w-3.5 h-3.5 text-indigo-600 flex-shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
