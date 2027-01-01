/**
 * Utility functions to encode various data formats into standardized strings for QR codes.
 */

// Helper to escape special characters for Wi-Fi strings
function escapeWifiString(str) {
  if (!str) return '';
  return str.replace(/([\\;,:"])/g, '\\$1');
}

/**
 * Encodes Wi-Fi configuration into standard WIFI: protocol format
 * Format: WIFI:T:WPA;S:MyNetwork;P:MyPassword;H:false;;
 */
export function formatWifiString({ ssid, password, encryption, hidden }) {
  if (!ssid) return '';
  
  const enc = encryption || 'WPA';
  const escapedSsid = escapeWifiString(ssid);
  const escapedPass = escapeWifiString(password || '');
  const isHidden = hidden ? 'H:true;' : '';
  
  if (enc === 'nopass') {
    return `WIFI:T:nopass;S:${escapedSsid};${isHidden};`;
  }
  return `WIFI:T:${enc};S:${escapedSsid};P:${escapedPass};${isHidden};`;
}

/**
 * Encodes contact info into standard vCard 3.0 format
 */
export function formatVCardString({ firstName, lastName, phone, email, company, jobTitle, website }) {
  const fName = (firstName || '').trim();
  const lName = (lastName || '').trim();
  
  if (!fName && !lName && !phone && !email) return '';

  const fullName = [fName, lName].filter(Boolean).join(' ');

  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${lName};${fName};;;`,
    `FN:${fullName || 'Contact'}`,
  ];

  if (company) lines.push(`ORG:${company.trim()}`);
  if (jobTitle) lines.push(`TITLE:${jobTitle.trim()}`);
  if (phone) lines.push(`TEL;TYPE=CELL,VOICE:${phone.trim()}`);
  if (email) lines.push(`EMAIL;TYPE=INTERNET,WORK:${email.trim()}`);
  if (website) {
    let url = website.trim();
    if (url && !/^https?:\/\//i.test(url)) {
      url = `https://${url}`;
    }
    lines.push(`URL:${url}`);
  }

  lines.push('END:VCARD');
  return lines.join('\n');
}

/**
 * Encodes email info into standard mailto: URI format
 */
export function formatEmailString({ email, subject, body }) {
  if (!email) return '';
  const trimmedEmail = email.trim();
  const params = [];
  if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
  if (body) params.push(`body=${encodeURIComponent(body)}`);

  const queryString = params.length > 0 ? `?${params.join('&')}` : '';
  return `mailto:${trimmedEmail}${queryString}`;
}

/**
 * Formats URL, adding https:// if protocol is missing
 */
export function formatUrlString(url) {
  if (!url) return '';
  const trimmed = url.trim();
  if (!trimmed) return '';
  // Check if it already has a protocol scheme
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//i.test(trimmed)) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

/**
 * Generates the raw QR string based on active type and form state
 */
export function getEncodedString(type, data) {
  switch (type) {
    case 'url':
      return formatUrlString(data.url);
    case 'text':
      return data.text || '';
    case 'wifi':
      return formatWifiString(data.wifi);
    case 'vcard':
      return formatVCardString(data.vcard);
    case 'email':
      return formatEmailString(data.email);
    default:
      return '';
  }
}

/**
 * Validates input fields and returns error messages map
 */
export function validateInput(type, data) {
  const errors = {};

  if (type === 'url') {
    if (!data.url || !data.url.trim()) {
      errors.url = 'Please enter a website URL';
    } else {
      const urlPattern = /^(https?:\/\/)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(:\d+)?([/?#]\S*)?$/i;
      // Also allow localhost, IP, etc.
      const isLocalhost = /^(https?:\/\/)?(localhost|127\.0\.0\.1)(:\d+)?([/?#]\S*)?$/i.test(data.url.trim());
      if (!urlPattern.test(data.url.trim()) && !isLocalhost) {
        errors.url = 'Please enter a valid URL (e.g. example.com or https://...)';
      }
    }
  }

  if (type === 'text') {
    if (!data.text || !data.text.trim()) {
      errors.text = 'Please enter some text';
    }
  }

  if (type === 'wifi') {
    if (!data.wifi?.ssid || !data.wifi.ssid.trim()) {
      errors.ssid = 'Network Name (SSID) is required';
    }
    if (data.wifi?.encryption !== 'nopass' && (!data.wifi?.password || data.wifi.password.length < 1)) {
      errors.password = 'Password is required for encrypted Wi-Fi';
    }
  }

  if (type === 'vcard') {
    const vc = data.vcard || {};
    if (!vc.firstName?.trim() && !vc.lastName?.trim()) {
      errors.name = 'At least a First or Last Name is required';
    }
    if (vc.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(vc.email.trim())) {
      errors.email = 'Please enter a valid email address';
    }
    if (vc.phone && !/^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]*$/.test(vc.phone.trim())) {
      errors.phone = 'Please enter a valid phone number';
    }
  }

  if (type === 'email') {
    const em = data.email || {};
    if (!em.email || !em.email.trim()) {
      errors.email = 'Recipient email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em.email.trim())) {
      errors.email = 'Please enter a valid email address';
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
