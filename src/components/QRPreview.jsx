import React, { useEffect, useRef, useState } from 'react';
import {
  QrCode,
  Copy,
  Check,
  Sparkles,
  Maximize2,
  ShieldCheck,
  RefreshCw,
  AlertCircle,
} from 'lucide-react';
import { renderQRToCanvas } from '../utils/qrGenerator';
import { copyQRImageToClipboard } from '../utils/downloadHelper';

export default function QRPreview({
  rawString,
  fgColor,
  bgColor,
  size,
  margin,
  errorCorrectionLevel,
  logoUrl,
  isDebouncing,
  activeType,
}) {
  const canvasRef = useRef(null);
  const [isCopied, setIsCopied] = useState(false);
  const [renderError, setRenderError] = useState(null);

  // Render QR code to canvas whenever debounced parameters change
  useEffect(() => {
    let isCancelled = false;

    async function updateQR() {
      if (!rawString || !canvasRef.current) {
        return;
      }

      try {
        setRenderError(null);
        await renderQRToCanvas({
          canvas: canvasRef.current,
          text: rawString,
          size: 400, // Preview viewport size
          margin: margin,
          fgColor: fgColor,
          bgColor: bgColor,
          errorCorrectionLevel: errorCorrectionLevel,
          logoUrl: logoUrl,
        });
      } catch (err) {
        if (!isCancelled) {
          console.error('QR rendering error:', err);
          setRenderError('Text is too long for current QR capacity. Try reducing text or changing error correction.');
        }
      }
    }

    updateQR();

    return () => {
      isCancelled = true;
    };
  }, [rawString, fgColor, bgColor, margin, errorCorrectionLevel, logoUrl]);

  const handleCopy = async () => {
    if (!rawString) return;
    try {
      await copyQRImageToClipboard({
        text: rawString,
        fgColor,
        bgColor,
        margin,
        errorCorrectionLevel,
        logoUrl,
      });
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2500);
    } catch (err) {
      console.warn('Clipboard copy failed:', err);
    }
  };

  const hasData = Boolean(rawString && rawString.trim().length > 0);

  return (
    <div className="flex flex-col items-center">
      {/* Header Info */}
      <div className="w-full flex items-center justify-between mb-3 px-1">
        <div className="flex items-center space-x-2">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
            Live Preview
          </span>
          {isDebouncing && (
            <span className="inline-flex items-center gap-1 text-[11px] text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full animate-pulse">
              <RefreshCw className="w-3 h-3 animate-spin" /> Updating...
            </span>
          )}
        </div>

        {hasData && (
          <button
            type="button"
            onClick={handleCopy}
            disabled={!hasData}
            className="inline-flex items-center space-x-1 text-xs font-medium text-slate-600 hover:text-indigo-600 px-2.5 py-1 rounded-lg hover:bg-slate-100 transition-colors tap-target"
            title="Copy QR code image to clipboard"
          >
            {isCopied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-600 font-semibold">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Image</span>
              </>
            )}
          </button>
        )}
      </div>

      {/* Main Preview Container */}
      <div className="relative w-full aspect-square max-w-[340px] sm:max-w-[380px] bg-slate-100/80 rounded-3xl border border-slate-200/80 flex items-center justify-center p-6 sm:p-8 shadow-inner overflow-hidden group">
        
        {/* Empty State */}
        {!hasData ? (
          <div className="flex flex-col items-center text-center p-4 text-slate-400">
            <div className="w-16 h-16 rounded-2xl bg-white border border-slate-200/80 shadow-xs flex items-center justify-center mb-3 text-slate-300 group-hover:scale-105 transition-transform duration-300">
              <QrCode className="w-8 h-8 stroke-[1.5]" />
            </div>
            <p className="text-sm font-semibold text-slate-700 mb-1">
              Enter details to generate your QR code
            </p>
            <p className="text-xs text-slate-400 max-w-[200px]">
              Type a URL, text, Wi-Fi login, contact card, or email in the form
            </p>
          </div>
        ) : (
          /* Live Canvas View */
          <div className="relative flex items-center justify-center w-full h-full">
            <div
              className="relative p-3 sm:p-4 rounded-2xl shadow-xl transition-all duration-300 hover:shadow-2xl"
              style={{ backgroundColor: bgColor }}
            >
              <canvas
                ref={canvasRef}
                className="w-full max-w-[260px] sm:max-w-[280px] aspect-square block rounded-lg transition-transform duration-200"
              />
            </div>

            {/* Error Overlay if text exceeds limit */}
            {renderError && (
              <div className="absolute inset-0 bg-white/95 backdrop-blur-xs rounded-3xl flex flex-col items-center justify-center p-6 text-center text-red-600">
                <AlertCircle className="w-8 h-8 mb-2" />
                <p className="text-xs font-medium">{renderError}</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Preview Metadata Badges */}
      {hasData && (
        <div className="w-full flex items-center justify-between mt-3 text-[11px] text-slate-500 px-2">
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            Level {logoUrl ? 'H (Logo)' : errorCorrectionLevel}
          </span>
          <span className="font-mono">{size}×{size}px export</span>
        </div>
      )}
    </div>
  );
}
