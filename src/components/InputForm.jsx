import React, { useState } from 'react';
import {
  Link2,
  AlignLeft,
  Wifi,
  UserSquare2,
  Mail,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';

const TABS = [
  { id: 'url', label: 'URL / Link', icon: Link2 },
  { id: 'text', label: 'Plain Text', icon: AlignLeft },
  { id: 'wifi', label: 'Wi-Fi', icon: Wifi },
  { id: 'vcard', label: 'Contact (vCard)', icon: UserSquare2 },
  { id: 'email', label: 'Email', icon: Mail },
];

export default function InputForm({
  activeType,
  onChangeType,
  formData,
  onChangeFormData,
  validationErrors,
}) {
  const [showPassword, setShowPassword] = useState(false);

  // Field change helpers
  const handleUrlChange = (e) => {
    onChangeFormData({ ...formData, url: e.target.value });
  };

  const handleTextChange = (e) => {
    onChangeFormData({ ...formData, text: e.target.value });
  };

  const handleWifiChange = (field, value) => {
    onChangeFormData({
      ...formData,
      wifi: { ...formData.wifi, [field]: value },
    });
  };

  const handleVCardChange = (field, value) => {
    onChangeFormData({
      ...formData,
      vcard: { ...formData.vcard, [field]: value },
    });
  };

  const handleEmailChange = (field, value) => {
    onChangeFormData({
      ...formData,
      email: { ...formData.email, [field]: value },
    });
  };

  return (
    <div className="space-y-5">
      {/* Category Tabs */}
      <div>
        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
          Select Content Type
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeType === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onChangeType(tab.id)}
                className={`flex flex-col items-center justify-center p-2.5 rounded-xl font-medium transition-all tap-target ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/25 ring-2 ring-indigo-600 ring-offset-2'
                    : 'bg-slate-100/80 text-slate-600 hover:bg-slate-200/80 hover:text-slate-900 border border-slate-200/60'
                }`}
              >
                <Icon className={`w-5 h-5 mb-1.5 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                <span className="text-xs">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Form Fields Panel */}
      <div className="p-4 sm:p-5 bg-slate-50 rounded-2xl border border-slate-200 shadow-xs">
        {/* 1. URL FORM */}
        {activeType === 'url' && (
          <div className="space-y-3">
            <div>
              <label htmlFor="url-input" className="block text-sm font-semibold text-slate-800 mb-1.5">
                Destination URL <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  id="url-input"
                  type="text"
                  value={formData.url || ''}
                  onChange={handleUrlChange}
                  placeholder="https://example.com"
                  className={`w-full px-3.5 py-2.5 text-sm sm:text-base bg-white rounded-xl border transition-colors focus:outline-none focus:ring-2 tap-target ${
                    validationErrors.url
                      ? 'border-red-300 focus:border-red-500 focus:ring-red-200 text-red-900'
                      : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-200 text-slate-900'
                  }`}
                />
              </div>
              {validationErrors.url ? (
                <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                  {validationErrors.url}
                </p>
              ) : (
                <p className="mt-1.5 text-xs text-slate-500">
                  Enter any website URL or deep link (e.g. your portfolio, product page, social profile)
                </p>
              )}
            </div>
          </div>
        )}

        {/* 2. PLAIN TEXT FORM */}
        {activeType === 'text' && (
          <div className="space-y-3">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="text-input" className="block text-sm font-semibold text-slate-800">
                  Message / Text Content <span className="text-red-500">*</span>
                </label>
                <span className="text-xs text-slate-400 font-mono">
                  {(formData.text || '').length} characters
                </span>
              </div>
              <textarea
                id="text-input"
                rows={4}
                value={formData.text || ''}
                onChange={handleTextChange}
                placeholder="Type or paste any text, notes, serial numbers, or instructions here..."
                className={`w-full px-3.5 py-2.5 text-sm bg-white rounded-xl border transition-colors focus:outline-none focus:ring-2 ${
                  validationErrors.text
                    ? 'border-red-300 focus:border-red-500 focus:ring-red-200 text-red-900'
                    : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-200 text-slate-900'
                }`}
              />
              {validationErrors.text && (
                <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                  {validationErrors.text}
                </p>
              )}
            </div>
          </div>
        )}

        {/* 3. WI-FI FORM */}
        {activeType === 'wifi' && (
          <div className="space-y-4">
            <div>
              <label htmlFor="wifi-ssid" className="block text-sm font-semibold text-slate-800 mb-1">
                Network Name (SSID) <span className="text-red-500">*</span>
              </label>
              <input
                id="wifi-ssid"
                type="text"
                value={formData.wifi?.ssid || ''}
                onChange={(e) => handleWifiChange('ssid', e.target.value)}
                placeholder="e.g. Home_Wi-Fi_5G"
                className={`w-full px-3.5 py-2.5 text-sm bg-white rounded-xl border transition-colors focus:outline-none focus:ring-2 tap-target ${
                  validationErrors.ssid
                    ? 'border-red-300 focus:border-red-500 focus:ring-red-200'
                    : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-200'
                }`}
              />
              {validationErrors.ssid && (
                <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                  {validationErrors.ssid}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="wifi-encryption" className="block text-sm font-semibold text-slate-800 mb-1">
                  Encryption Type
                </label>
                <select
                  id="wifi-encryption"
                  value={formData.wifi?.encryption || 'WPA'}
                  onChange={(e) => handleWifiChange('encryption', e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 tap-target"
                >
                  <option value="WPA">WPA / WPA2 / WPA3 (Standard)</option>
                  <option value="WEP">WEP (Legacy)</option>
                  <option value="nopass">None (Open Network)</option>
                </select>
              </div>

              {formData.wifi?.encryption !== 'nopass' && (
                <div>
                  <label htmlFor="wifi-password" className="block text-sm font-semibold text-slate-800 mb-1">
                    Password <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      id="wifi-password"
                      type={showPassword ? 'text' : 'password'}
                      value={formData.wifi?.password || ''}
                      onChange={(e) => handleWifiChange('password', e.target.value)}
                      placeholder="Wi-Fi Password"
                      className={`w-full px-3.5 py-2.5 pr-10 text-sm bg-white rounded-xl border transition-colors focus:outline-none focus:ring-2 tap-target ${
                        validationErrors.password
                          ? 'border-red-300 focus:border-red-500 focus:ring-red-200'
                          : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-200'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {validationErrors.password && (
                    <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                      {validationErrors.password}
                    </p>
                  )}
                </div>
              )}
            </div>

            <div className="flex items-center space-x-2 pt-1">
              <input
                id="wifi-hidden"
                type="checkbox"
                checked={formData.wifi?.hidden || false}
                onChange={(e) => handleWifiChange('hidden', e.target.checked)}
                className="w-4 h-4 text-indigo-600 rounded border-slate-300 focus:ring-indigo-500 cursor-pointer"
              />
              <label htmlFor="wifi-hidden" className="text-xs sm:text-sm text-slate-700 cursor-pointer select-none">
                Hidden Network (SSID is not broadcasted)
              </label>
            </div>
          </div>
        )}

        {/* 4. VCARD / CONTACT FORM */}
        {activeType === 'vcard' && (
          <div className="space-y-3.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="vcard-fname" className="block text-sm font-semibold text-slate-800 mb-1">
                  First Name <span className="text-red-500">*</span>
                </label>
                <input
                  id="vcard-fname"
                  type="text"
                  value={formData.vcard?.firstName || ''}
                  onChange={(e) => handleVCardChange('firstName', e.target.value)}
                  placeholder="Jane"
                  className={`w-full px-3.5 py-2.5 text-sm bg-white rounded-xl border transition-colors focus:outline-none focus:ring-2 tap-target ${
                    validationErrors.name
                      ? 'border-red-300 focus:border-red-500 focus:ring-red-200'
                      : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-200'
                  }`}
                />
              </div>
              <div>
                <label htmlFor="vcard-lname" className="block text-sm font-semibold text-slate-800 mb-1">
                  Last Name
                </label>
                <input
                  id="vcard-lname"
                  type="text"
                  value={formData.vcard?.lastName || ''}
                  onChange={(e) => handleVCardChange('lastName', e.target.value)}
                  placeholder="Doe"
                  className="w-full px-3.5 py-2.5 text-sm bg-white rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 tap-target"
                />
              </div>
            </div>
            {validationErrors.name && (
              <p className="text-xs text-red-600 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                {validationErrors.name}
              </p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="vcard-phone" className="block text-sm font-semibold text-slate-800 mb-1">
                  Phone Number
                </label>
                <input
                  id="vcard-phone"
                  type="tel"
                  value={formData.vcard?.phone || ''}
                  onChange={(e) => handleVCardChange('phone', e.target.value)}
                  placeholder="+1 (555) 000-0000"
                  className={`w-full px-3.5 py-2.5 text-sm bg-white rounded-xl border transition-colors focus:outline-none focus:ring-2 tap-target ${
                    validationErrors.phone
                      ? 'border-red-300 focus:border-red-500 focus:ring-red-200'
                      : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-200'
                  }`}
                />
                {validationErrors.phone && (
                  <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                    {validationErrors.phone}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="vcard-email" className="block text-sm font-semibold text-slate-800 mb-1">
                  Email Address
                </label>
                <input
                  id="vcard-email"
                  type="email"
                  value={formData.vcard?.email || ''}
                  onChange={(e) => handleVCardChange('email', e.target.value)}
                  placeholder="jane.doe@example.com"
                  className={`w-full px-3.5 py-2.5 text-sm bg-white rounded-xl border transition-colors focus:outline-none focus:ring-2 tap-target ${
                    validationErrors.email
                      ? 'border-red-300 focus:border-red-500 focus:ring-red-200'
                      : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-200'
                  }`}
                />
                {validationErrors.email && (
                  <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                    {validationErrors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="vcard-company" className="block text-sm font-semibold text-slate-800 mb-1">
                  Organization / Company
                </label>
                <input
                  id="vcard-company"
                  type="text"
                  value={formData.vcard?.company || ''}
                  onChange={(e) => handleVCardChange('company', e.target.value)}
                  placeholder="Acme Studio"
                  className="w-full px-3.5 py-2.5 text-sm bg-white rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 tap-target"
                />
              </div>
              <div>
                <label htmlFor="vcard-title" className="block text-sm font-semibold text-slate-800 mb-1">
                  Job Title
                </label>
                <input
                  id="vcard-title"
                  type="text"
                  value={formData.vcard?.jobTitle || ''}
                  onChange={(e) => handleVCardChange('jobTitle', e.target.value)}
                  placeholder="Product Designer"
                  className="w-full px-3.5 py-2.5 text-sm bg-white rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 tap-target"
                />
              </div>
            </div>

            <div>
              <label htmlFor="vcard-website" className="block text-sm font-semibold text-slate-800 mb-1">
                Website
              </label>
              <input
                id="vcard-website"
                type="text"
                value={formData.vcard?.website || ''}
                onChange={(e) => handleVCardChange('website', e.target.value)}
                placeholder="https://janedoe.me"
                className="w-full px-3.5 py-2.5 text-sm bg-white rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 tap-target"
              />
            </div>
          </div>
        )}

        {/* 5. EMAIL FORM */}
        {activeType === 'email' && (
          <div className="space-y-3.5">
            <div>
              <label htmlFor="email-to" className="block text-sm font-semibold text-slate-800 mb-1">
                Recipient Email <span className="text-red-500">*</span>
              </label>
              <input
                id="email-to"
                type="email"
                value={formData.email?.email || ''}
                onChange={(e) => handleEmailChange('email', e.target.value)}
                placeholder="support@company.com"
                className={`w-full px-3.5 py-2.5 text-sm bg-white rounded-xl border transition-colors focus:outline-none focus:ring-2 tap-target ${
                  validationErrors.email
                    ? 'border-red-300 focus:border-red-500 focus:ring-red-200'
                    : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-200'
                }`}
              />
              {validationErrors.email && (
                <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                  {validationErrors.email}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="email-subject" className="block text-sm font-semibold text-slate-800 mb-1">
                Subject Line
              </label>
              <input
                id="email-subject"
                type="text"
                value={formData.email?.subject || ''}
                onChange={(e) => handleEmailChange('subject', e.target.value)}
                placeholder="Product Inquiry / Feedback"
                className="w-full px-3.5 py-2.5 text-sm bg-white rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 tap-target"
              />
            </div>

            <div>
              <label htmlFor="email-body" className="block text-sm font-semibold text-slate-800 mb-1">
                Pre-filled Message Body
              </label>
              <textarea
                id="email-body"
                rows={3}
                value={formData.email?.body || ''}
                onChange={(e) => handleEmailChange('body', e.target.value)}
                placeholder="Hi, I would like to learn more about..."
                className="w-full px-3.5 py-2.5 text-sm bg-white rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
