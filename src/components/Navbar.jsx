import React from 'react';
import { QrCode, Sparkles, RotateCcw, ShieldCheck } from 'lucide-react';

export default function Navbar({ onReset, onSamplePreset }) {
  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start gap-2 py-2 sm:h-16 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:py-0">
          
          {/* Brand Logo & Name */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-indigo-800 flex items-center justify-center shadow-md shadow-indigo-500/20 text-white transition-transform duration-200 hover:scale-105">
              <QrCode className="w-6 h-6 stroke-[2.2]" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xl font-bold tracking-tight text-slate-900">
                  Quick<span className="text-indigo-600">QR</span>
                </span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700 border border-indigo-200/60">
                  Free & Fast
                </span>
              </div>
              <p className="text-xs text-slate-500 hidden sm:block">
                Client-side, privacy-first QR code studio
              </p>
            </div>
          </div>

          {/* Actions & Badges */}
          <div className="flex w-full items-center gap-2 sm:w-auto sm:gap-3">
            {/* Quick Demo Preset Button */}
            <button
              type="button"
              onClick={onSamplePreset}
              className="inline-flex items-center space-x-1.5 px-3 py-2 text-xs sm:text-sm font-medium text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors border border-indigo-200 tap-target"
              title="Load demo data"
            >
              <Sparkles className="w-4 h-4 text-indigo-600" />
              <span className="hidden sm:inline">Try Sample</span>
              <span className="sm:hidden">Sample</span>
            </button>

            {/* Reset Form Button */}
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center space-x-1.5 px-3 py-2 text-xs sm:text-sm font-medium text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors border border-slate-200 tap-target"
              title="Reset all inputs"
              aria-label="Reset all inputs"
            >
              <RotateCcw className="w-4 h-4 text-slate-500" />
              <span className="inline">Reset</span>
            </button>

            {/* GitHub Author Link */}
            <a
              href="https://github.com/ziadkarem00"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1.5 px-3 py-2 text-xs sm:text-sm font-medium text-slate-700 hover:text-indigo-600 bg-white hover:bg-slate-50 rounded-lg transition-colors border border-slate-200 tap-target"
              title="Built By Ziad Karem on GitHub"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              <span className="hidden md:inline">Built By Ziad Karem</span>
              <span className="md:hidden">GitHub</span>
            </a>

            {/* Client-side privacy badge */}
            <div className="hidden lg:flex items-center space-x-1 text-xs text-emerald-700 bg-emerald-50 px-2.5 py-1.5 rounded-lg border border-emerald-200/60">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>100% In-Browser</span>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
}
