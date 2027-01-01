import React, { useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import InputForm from './components/InputForm';
import ColorPicker from './components/ColorPicker';
import CustomizationCard from './components/CustomizationCard';
import QRPreview from './components/QRPreview';
import DownloadButtons from './components/DownloadButtons';
import { getEncodedString, validateInput } from './utils/qrEncoder';
import { Download, Sparkles, Shield, ArrowUp } from 'lucide-react';
import { downloadPNG } from './utils/downloadHelper';

const INITIAL_FORM_DATA = {
  url: 'https://github.com',
  text: '',
  wifi: {
    ssid: '',
    password: '',
    encryption: 'WPA',
    hidden: false,
  },
  vcard: {
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    company: '',
    jobTitle: '',
    website: '',
  },
  email: {
    email: '',
    subject: '',
    body: '',
  },
};

const SAMPLE_PRESETS = {
  url: {
    url: 'https://antigravity.google.com',
  },
  text: {
    text: 'Welcome to QuickQR! Scan this code to instantly access high-resolution vector and printable QR designs.',
  },
  wifi: {
    wifi: {
      ssid: 'CoffeeShop_Fast_WiFi',
      password: 'CoffeeMakesCode123!',
      encryption: 'WPA',
      hidden: false,
    },
  },
  vcard: {
    vcard: {
      firstName: 'Alex',
      lastName: 'Morgan',
      phone: '+1 (555) 234-5678',
      email: 'alex.morgan@designstudio.io',
      company: 'Antigravity Labs',
      jobTitle: 'Lead Product Designer',
      website: 'https://alexmorgan.design',
    },
  },
  email: {
    email: {
      email: 'hello@quickqr.app',
      subject: 'QuickQR Inquiry & Collaboration',
      body: 'Hello QuickQR Team,\n\nI love your client-side QR generator and would like to learn more.',
    },
  },
};

export default function App() {
  const [activeType, setActiveType] = useState('url');
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [fgColor, setFgColor] = useState('#0f172a');
  const [bgColor, setBgColor] = useState('#ffffff');
  const [size, setSize] = useState(512);
  const [margin, setMargin] = useState(4);
  const [errorCorrectionLevel, setErrorCorrectionLevel] = useState('M');
  const [logoUrl, setLogoUrl] = useState(null);

  // Debounced output state (~300ms)
  const [debouncedRawString, setDebouncedRawString] = useState('');
  const [isDebouncing, setIsDebouncing] = useState(false);
  const [validationErrors, setValidationErrors] = useState({});

  // Mobile scroll preview target
  const previewRef = useRef(null);

  // Debounce string computation
  useEffect(() => {
    setIsDebouncing(true);

    const timer = setTimeout(() => {
      const { isValid, errors } = validateInput(activeType, formData);
      setValidationErrors(errors);

      const encoded = getEncodedString(activeType, formData);
      setDebouncedRawString(encoded);
      setIsDebouncing(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [activeType, formData]);

  // Reset all fields
  const handleReset = () => {
    setFormData({
      url: '',
      text: '',
      wifi: { ssid: '', password: '', encryption: 'WPA', hidden: false },
      vcard: { firstName: '', lastName: '', phone: '', email: '', company: '', jobTitle: '', website: '' },
      email: { email: '', subject: '', body: '' },
    });
    setFgColor('#0f172a');
    setBgColor('#ffffff');
    setLogoUrl(null);
    setErrorCorrectionLevel('M');
  };

  // Load sample preset data for current active type
  const handleSamplePreset = () => {
    const preset = SAMPLE_PRESETS[activeType];
    if (preset) {
      setFormData((prev) => ({
        ...prev,
        ...preset,
      }));
    }
  };

  const scrollToPreview = () => {
    previewRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const hasValidQR = Boolean(debouncedRawString && debouncedRawString.trim().length > 0);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 selection:bg-indigo-500 selection:text-white">
      {/* Top Navbar */}
      <Navbar onReset={handleReset} onSamplePreset={handleSamplePreset} />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10">
        
        {/* Hero Tagline */}
        <div className="mb-6 lg:mb-8 text-center sm:text-left">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900">
            Generate Scannable QR Codes <span className="text-indigo-600">Instantly</span>
          </h1>
          <p className="mt-1 text-sm sm:text-base text-slate-600 max-w-2xl">
            Create customized QR codes for websites, contacts, Wi-Fi credentials, and emails.
            Export vector SVG, high-res PNG, or printable PDF in one click.
          </p>
        </div>

        {/* Two-column layout on desktop/tablet, stacked on mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Form Inputs & Customization (7 cols on lg) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* 1. Input Form Card */}
            <section aria-labelledby="input-heading" className="bg-white rounded-3xl p-5 sm:p-7 shadow-subtle border border-slate-200/80">
              <h2 id="input-heading" className="sr-only">QR Code Content Input</h2>
              <InputForm
                activeType={activeType}
                onChangeType={setActiveType}
                formData={formData}
                onChangeFormData={setFormData}
                validationErrors={validationErrors}
              />
            </section>

            {/* 2. Color Customization Card */}
            <section aria-labelledby="color-heading" className="bg-white rounded-3xl p-5 sm:p-7 shadow-subtle border border-slate-200/80">
              <h2 id="color-heading" className="sr-only">Color Customization</h2>
              <ColorPicker
                fgColor={fgColor}
                bgColor={bgColor}
                onChangeFg={setFgColor}
                onChangeBg={setBgColor}
              />
            </section>

            {/* 3. Settings, Error Correction & Logo Upload */}
            <section aria-labelledby="settings-heading" className="bg-white rounded-3xl p-5 sm:p-7 shadow-subtle border border-slate-200/80">
              <h2 id="settings-heading" className="sr-only">Settings and Logo</h2>
              <CustomizationCard
                size={size}
                onChangeSize={setSize}
                margin={margin}
                onChangeMargin={setMargin}
                errorCorrectionLevel={errorCorrectionLevel}
                onChangeErrorCorrectionLevel={setErrorCorrectionLevel}
                logoUrl={logoUrl}
                onChangeLogoUrl={setLogoUrl}
              />
            </section>

          </div>

          {/* Right Column: Sticky Preview & Downloads (5 cols on lg) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 scroll-mt-32 sm:scroll-mt-20 space-y-6" ref={previewRef}>
            
            {/* Live QR Preview Card */}
            <section aria-labelledby="preview-heading" className="bg-white rounded-3xl p-5 sm:p-7 shadow-premium border border-indigo-100/60 ring-1 ring-slate-100">
              <h2 id="preview-heading" className="sr-only">Live QR Code Preview</h2>
              
              <QRPreview
                rawString={debouncedRawString}
                fgColor={fgColor}
                bgColor={bgColor}
                size={size}
                margin={margin}
                errorCorrectionLevel={errorCorrectionLevel}
                logoUrl={logoUrl}
                isDebouncing={isDebouncing}
                activeType={activeType}
              />

              <div className="mt-6 pt-5 border-t border-slate-100">
                <DownloadButtons
                  rawString={debouncedRawString}
                  fgColor={fgColor}
                  bgColor={bgColor}
                  size={size}
                  margin={margin}
                  errorCorrectionLevel={errorCorrectionLevel}
                  logoUrl={logoUrl}
                  activeType={activeType}
                  disabled={!hasValidQR}
                />
              </div>
            </section>

            {/* Privacy & Guarantee Card */}
            <div className="p-4 rounded-2xl bg-indigo-50/50 border border-indigo-100/80 text-xs text-indigo-900/80 flex items-start space-x-3">
              <Shield className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-indigo-950">100% Private & Client-Side:</span>{' '}
                Your data, Wi-Fi credentials, and contacts never leave your device. Everything is computed directly in your browser.
              </div>
            </div>

          </div>

        </div>

      </main>

      {/* Floating Bottom Download Bar on Mobile (Visible when scannable) */}
      <div className="lg:hidden fixed bottom-4 inset-x-4 z-20 pointer-events-none">
        {hasValidQR && (
          <div className="pointer-events-auto bg-slate-900/90 backdrop-blur-md text-white p-3 rounded-2xl shadow-2xl flex items-center justify-between border border-slate-700/60 animate-pop">
            <div className="flex items-center space-x-2.5 pl-1">
              <div
                className="w-8 h-8 rounded-lg border border-white/20 flex items-center justify-center overflow-hidden"
                style={{ backgroundColor: bgColor }}
              >
                <div className="w-4 h-4 rounded-xs" style={{ backgroundColor: fgColor }} />
              </div>
              <div className="text-xs">
                <p className="font-semibold leading-tight">Ready to download</p>
                <p className="text-slate-400 text-[11px] uppercase">{activeType}</p>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={scrollToPreview}
                className="p-2 text-slate-300 hover:text-white bg-slate-800 rounded-xl transition-colors tap-target"
                title="Jump to preview"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => downloadPNG({
                  text: debouncedRawString,
                  fgColor,
                  bgColor,
                  size,
                  margin,
                  errorCorrectionLevel,
                  logoUrl,
                })}
                className="inline-flex items-center space-x-1.5 px-3.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-xl shadow-md transition-colors tap-target"
              >
                <Download className="w-4 h-4" />
                <span>PNG</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-200 bg-white py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-3">
          {/* Bottom Left Author Credit */}
          <div className="flex items-center space-x-2">
            <span>© {new Date().getFullYear()} QuickQR Studio.</span>
            <span className="text-slate-300">•</span>
            <a
              href="https://github.com/ziadkarem00"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1.5 font-semibold text-indigo-600 hover:text-indigo-800 transition-colors group"
            >
              <svg className="w-4 h-4 fill-current text-slate-700 group-hover:text-indigo-600 transition-colors" viewBox="0 0 24 24">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              <span>Built By Ziad Karem</span>
            </a>
          </div>

          <div className="flex items-center space-x-4">
            <span className="flex items-center gap-1 text-slate-600">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" /> Powered by React + Tailwind
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
