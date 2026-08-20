import { jsPDF } from 'jspdf';
import confetti from 'canvas-confetti';
import { renderQRToCanvas, generateQRSvgString } from './qrGenerator';

/**
 * Triggers a subtle confetti celebration on successful download/action
 */
export function fireConfetti() {
  confetti({
    particleCount: 50,
    spread: 60,
    origin: { y: 0.85 },
    colors: ['#4f46e5', '#6366f1', '#14b8a6', '#f59e0b'],
    disableForReducedMotion: true,
  });
}

/**
 * Downloads a Blob as a file in the browser
 */
function triggerFileDownload(blobOrUrl, fileName) {
  const link = document.createElement('a');
  if (typeof blobOrUrl === 'string') {
    link.href = blobOrUrl;
  } else {
    link.href = URL.createObjectURL(blobOrUrl);
  }
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  if (typeof blobOrUrl !== 'string') {
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }
}

/**
 * High-res PNG Export (1024x1024)
 */
export async function downloadPNG(options) {
  const exportCanvas = document.createElement('canvas');
  // High definition rendering (1024x1024 default or higher)
  const exportSize = 1024;

  await renderQRToCanvas({
    ...options,
    canvas: exportCanvas,
    size: exportSize,
  });

  return new Promise((resolve) => {
    exportCanvas.toBlob((blob) => {
      if (blob) {
        triggerFileDownload(blob, 'quickqr-code.png');
        fireConfetti();
      }
      resolve();
    }, 'image/png');
  });
}

/**
 * Vector SVG Export
 */
export async function downloadSVG(options) {
  const svgString = await generateQRSvgString({
    ...options,
    size: 1024,
  });

  const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
  triggerFileDownload(blob, 'quickqr-code.svg');
  fireConfetti();
}

/**
 * Print-ready PDF Export (Centered on A4)
 */
export async function downloadPDF(options, metadata = {}) {
  const exportCanvas = document.createElement('canvas');
  const exportSize = 1024;

  await renderQRToCanvas({
    ...options,
    canvas: exportCanvas,
    size: exportSize,
  });

  const imgData = exportCanvas.toDataURL('image/png');

  // A4 portrait is 210mm x 297mm
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = 210;
  const pageHeight = 297;

  // Background clean look
  pdf.setFillColor(250, 250, 252);
  pdf.rect(0, 0, pageWidth, pageHeight, 'F');

  // Top Header Banner
  pdf.setFillColor(79, 70, 229); // Indigo 600
  pdf.rect(0, 0, pageWidth, 28, 'F');

  // Header Title
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(20);
  pdf.setTextColor(255, 255, 255);
  pdf.text('QuickQR', 20, 18);

  // Subtitle in Header
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(10);
  pdf.setTextColor(224, 231, 255);
  pdf.text('Scan & Connect Instantly', pageWidth - 20, 18, { align: 'right' });

  // Main QR Box dimensions
  const qrBoxSize = 130; // 130mm
  const qrX = (pageWidth - qrBoxSize) / 2;
  const qrY = 60;

  // Card background behind QR
  pdf.setFillColor(255, 255, 255);
  pdf.roundedRect(qrX - 10, qrY - 10, qrBoxSize + 20, qrBoxSize + 20, 6, 6, 'F');
  pdf.setDrawColor(226, 232, 240);
  pdf.roundedRect(qrX - 10, qrY - 10, qrBoxSize + 20, qrBoxSize + 20, 6, 6, 'S');

  // Insert QR Image
  pdf.addImage(imgData, 'PNG', qrX, qrY, qrBoxSize, qrBoxSize);

  // Scan instruction
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(14);
  pdf.setTextColor(30, 41, 59);
  pdf.text('Point camera to scan', pageWidth / 2, qrY + qrBoxSize + 22, { align: 'center' });

  // Metadata / Summary
  if (metadata.title || metadata.subtitle) {
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(10);
    pdf.setTextColor(100, 116, 139);
    const sub = metadata.subtitle || metadata.title;
    pdf.text(sub.length > 50 ? `${sub.substring(0, 50)}...` : sub, pageWidth / 2, qrY + qrBoxSize + 30, { align: 'center' });
  }

  // Footer
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(8);
  pdf.setTextColor(148, 163, 184);
  const dateStr = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  pdf.text(`Generated with QuickQR on ${dateStr} • Client-Side & Secure`, pageWidth / 2, 280, { align: 'center' });

  pdf.save('quickqr-code.pdf');
  fireConfetti();
}

/**
 * Copy QR image to clipboard as PNG
 */
export async function copyQRImageToClipboard(options) {
  const exportCanvas = document.createElement('canvas');
  await renderQRToCanvas({
    ...options,
    canvas: exportCanvas,
    size: 1024,
  });

  return new Promise((resolve, reject) => {
    exportCanvas.toBlob(async (blob) => {
      if (!blob) return reject(new Error('Failed to create blob'));
      try {
        await navigator.clipboard.write([
          new ClipboardItem({ 'image/png': blob })
        ]);
        fireConfetti();
        resolve(true);
      } catch (err) {
        reject(err);
      }
    }, 'image/png');
  });
}
