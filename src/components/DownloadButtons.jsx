import React, { useState } from 'react';
import { Download, FileImage, FileCode, FileText, Loader2, Sparkles } from 'lucide-react';
import { downloadPNG, downloadSVG, downloadPDF } from '../utils/downloadHelper';

export default function DownloadButtons({
  rawString,
  fgColor,
  bgColor,
  size,
  margin,
  errorCorrectionLevel,
  logoUrl,
  activeType,
  metadata = {},
  disabled = false,
}) {
  const [downloadingFormat, setDownloadingFormat] = useState(null);

  const qrOptions = {
    text: rawString,
    fgColor,
    bgColor,
    size,
    margin,
    errorCorrectionLevel,
    logoUrl,
  };

  const handleDownload = async (format) => {
    if (!rawString || disabled || downloadingFormat) return;

    try {
      setDownloadingFormat(format);

      if (format === 'png') {
        await downloadPNG(qrOptions);
      } else if (format === 'svg') {
        await downloadSVG(qrOptions);
      } else if (format === 'pdf') {
        await downloadPDF(qrOptions, {
          title: `QuickQR - ${activeType.toUpperCase()}`,
          subtitle: rawString,
        });
      }
    } catch (err) {
      console.error(`Failed to download ${format}:`, err);
      alert(`Error generating ${format.toUpperCase()} download.`);
    } finally {
      setDownloadingFormat(null);
    }
  };

  return (
    <div className="space-y-3 w-full">
      <div className="flex items-center justify-between">
        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
          Export & Download
        </label>
        <span className="text-[11px] text-slate-400 font-mono">quickqr-code.*</span>
      </div>

      {/* Main High-Res PNG Primary Action */}
      <button
        type="button"
        disabled={disabled || !rawString || !!downloadingFormat}
        onClick={() => handleDownload('png')}
        className="w-full flex items-center justify-center space-x-2 py-3.5 px-4 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-semibold rounded-xl shadow-lg shadow-indigo-500/25 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none hover:shadow-indigo-500/35 hover:-translate-y-0.5 active:translate-y-0 tap-target"
      >
        {downloadingFormat === 'png' ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>Generating PNG...</span>
          </>
        ) : (
          <>
            <Download className="w-5 h-5" />
            <span>Download High-Res PNG (1024px)</span>
          </>
        )}
      </button>

      {/* Secondary Formats (SVG Vector & PDF) */}
      <div className="grid grid-cols-2 gap-2.5">
        {/* SVG Vector Button */}
        <button
          type="button"
          disabled={disabled || !rawString || !!downloadingFormat}
          onClick={() => handleDownload('svg')}
          className="flex items-center justify-center space-x-2 py-2.5 px-3 bg-white hover:bg-slate-50 active:bg-slate-100 text-slate-700 font-medium rounded-xl border border-slate-200/90 shadow-xs transition-all disabled:opacity-50 disabled:cursor-not-allowed tap-target"
          title="Download vector SVG format"
        >
          {downloadingFormat === 'svg' ? (
            <Loader2 className="w-4 h-4 animate-spin text-indigo-600" />
          ) : (
            <FileCode className="w-4 h-4 text-indigo-600" />
          )}
          <span className="text-xs sm:text-sm font-semibold">SVG Vector</span>
        </button>

        {/* PDF Document Button */}
        <button
          type="button"
          disabled={disabled || !rawString || !!downloadingFormat}
          onClick={() => handleDownload('pdf')}
          className="flex items-center justify-center space-x-2 py-2.5 px-3 bg-white hover:bg-slate-50 active:bg-slate-100 text-slate-700 font-medium rounded-xl border border-slate-200/90 shadow-xs transition-all disabled:opacity-50 disabled:cursor-not-allowed tap-target"
          title="Download printable A4 PDF"
        >
          {downloadingFormat === 'pdf' ? (
            <Loader2 className="w-4 h-4 animate-spin text-indigo-600" />
          ) : (
            <FileText className="w-4 h-4 text-rose-600" />
          )}
          <span className="text-xs sm:text-sm font-semibold">Printable PDF</span>
        </button>
      </div>
    </div>
  );
}
