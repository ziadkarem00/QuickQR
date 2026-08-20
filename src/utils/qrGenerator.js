import QRCode from 'qrcode';

/**
 * Draws a rounded rectangle path on canvas context
 */
function roundRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

/**
 * Renders QR code onto an existing or newly created HTML5 Canvas with optional centered logo
 */
export async function renderQRToCanvas({
  canvas,
  text,
  size = 512,
  margin = 2,
  fgColor = '#0f172a',
  bgColor = '#ffffff',
  errorCorrectionLevel = 'M',
  logoUrl = null,
  logoSizePercent = 22, // 22% of QR code size
}) {
  if (!text) return null;

  // Use 'H' if logo is present to guarantee scan capability
  const ecl = logoUrl ? 'H' : errorCorrectionLevel;

  // Set explicit canvas dimensions
  canvas.width = size;
  canvas.height = size;

  // 1. Render base QR code onto canvas
  await QRCode.toCanvas(canvas, text, {
    width: size,
    margin: margin,
    color: {
      dark: fgColor,
      light: bgColor,
    },
    errorCorrectionLevel: ecl,
  });

  // 2. Draw centered logo if provided
  if (logoUrl) {
    const ctx = canvas.getContext('2d');
    const logoImg = new Image();
    logoImg.crossOrigin = 'anonymous';

    await new Promise((resolve, reject) => {
      logoImg.onload = () => {
        const logoTargetSize = (size * (logoSizePercent / 100));
        const padding = Math.max(6, Math.round(logoTargetSize * 0.12));
        const badgeSize = logoTargetSize + (padding * 2);
        const x = (size - badgeSize) / 2;
        const y = (size - badgeSize) / 2;
        const radius = Math.round(badgeSize * 0.22); // Smooth squircle / rounded corner

        // Save context
        ctx.save();

        // Draw badge background matching bgColor with subtle border for high contrast
        roundRect(ctx, x, y, badgeSize, badgeSize, radius);
        ctx.fillStyle = bgColor;
        ctx.shadowColor = 'rgba(0, 0, 0, 0.15)';
        ctx.shadowBlur = 8;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 2;
        ctx.fill();

        // Reset shadow
        ctx.shadowColor = 'transparent';
        ctx.lineWidth = Math.max(1, Math.round(size * 0.003));
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.08)';
        ctx.stroke();

        // Clip to rounded area for the image
        const imgX = (size - logoTargetSize) / 2;
        const imgY = (size - logoTargetSize) / 2;
        const imgRadius = Math.round(logoTargetSize * 0.18);

        ctx.beginPath();
        roundRect(ctx, imgX, imgY, logoTargetSize, logoTargetSize, imgRadius);
        ctx.clip();

        // Draw image keeping aspect ratio
        ctx.drawImage(logoImg, imgX, imgY, logoTargetSize, logoTargetSize);

        ctx.restore();
        resolve();
      };
      logoImg.onerror = () => {
        // Continue even if logo fails to load
        resolve();
      };
      logoImg.src = logoUrl;
    });
  }

  return canvas;
}

/**
 * Generates an SVG string representation of the QR code with embedded logo
 */
export async function generateQRSvgString({
  text,
  size = 512,
  margin = 2,
  fgColor = '#0f172a',
  bgColor = '#ffffff',
  errorCorrectionLevel = 'M',
  logoUrl = null,
  logoSizePercent = 22,
}) {
  if (!text) return '';

  const ecl = logoUrl ? 'H' : errorCorrectionLevel;

  let svg = await QRCode.toString(text, {
    type: 'svg',
    width: size,
    margin: margin,
    color: {
      dark: fgColor,
      light: bgColor,
    },
    errorCorrectionLevel: ecl,
  });

  // Inject logo overlay into SVG if present
  if (logoUrl) {
    const logoTargetSize = (size * (logoSizePercent / 100));
    const padding = Math.max(6, Math.round(logoTargetSize * 0.12));
    const badgeSize = logoTargetSize + (padding * 2);
    const x = (size - badgeSize) / 2;
    const y = (size - badgeSize) / 2;
    const radius = Math.round(badgeSize * 0.22);

    const imgX = (size - logoTargetSize) / 2;
    const imgY = (size - logoTargetSize) / 2;
    const imgRadius = Math.round(logoTargetSize * 0.18);

    const logoElements = `
      <g id="qr-logo-badge">
        <rect x="${x}" y="${y}" width="${badgeSize}" height="${badgeSize}" rx="${radius}" fill="${bgColor}" stroke="rgba(0,0,0,0.1)" stroke-width="1.5" />
        <clipPath id="logo-clip">
          <rect x="${imgX}" y="${imgY}" width="${logoTargetSize}" height="${logoTargetSize}" rx="${imgRadius}" />
        </clipPath>
        <image href="${logoUrl}" x="${imgX}" y="${imgY}" width="${logoTargetSize}" height="${logoTargetSize}" preserveAspectRatio="xMidYMid slice" clip-path="url(#logo-clip)" />
      </g>
    </svg>`;

    svg = svg.replace('</svg>', logoElements);
  }

  return svg;
}
