const path = require('path');
const sharp = require('sharp');

async function generateOgImage() {
  const width = 1200;
  const height = 630;

  const svg = `
  <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${width}" height="${height}" fill="#0a0a0a" />

    <path d="M 40 80 L 40 40 L 80 40" fill="none" stroke="#a6ff2e" stroke-width="2" />
    <path d="M 1120 40 L 1160 40 L 1160 80" fill="none" stroke="#a6ff2e" stroke-width="2" />
    <path d="M 40 550 L 40 590 L 80 590" fill="none" stroke="#a6ff2e" stroke-width="2" />
    <path d="M 1120 590 L 1160 590 L 1160 550" fill="none" stroke="#a6ff2e" stroke-width="2" />

    <text x="80" y="90" font-family="monospace" font-size="14" fill="#a6ff2e" letter-spacing="4">
      [ RIP // PORTFOLIO ]
    </text>
    <text x="720" y="90" font-family="monospace" font-size="14" fill="rgba(255,255,255,0.68)" letter-spacing="2">
      PARAKANMUNCANG, CIMANGGUNG, SUMEDANG
    </text>
    <line x1="80" y1="110" x2="1120" y2="110" stroke="rgba(255,255,255,0.12)" stroke-width="1" />

    <text x="80" y="235" font-family="sans-serif" font-weight="900" font-size="78" fill="#ffffff" letter-spacing="-2">
      RAMADHON IKHSAN
    </text>
    <text x="80" y="325" font-family="sans-serif" font-weight="900" font-size="78" fill="#a6ff2e" letter-spacing="-2">
      PRASETYA
    </text>

    <text x="80" y="395" font-family="monospace" font-size="20" fill="#ffffff" letter-spacing="2">
      FRONTEND &amp; FULLSTACK DEVELOPER
    </text>
    <text x="80" y="435" font-family="monospace" font-size="15" fill="rgba(255,255,255,0.68)" letter-spacing="1">
      Over 5 years building interactive web applications with React.js, Next.js, and Laravel.
    </text>

    <line x1="80" y1="520" x2="1120" y2="520" stroke="rgba(255,255,255,0.12)" stroke-width="1" />
    <text x="80" y="555" font-family="monospace" font-size="13" fill="rgba(255,255,255,0.68)" letter-spacing="2">
      REACT.JS · NEXT.JS · LARAVEL · TAILWIND CSS · SCSS · ANT DESIGN · DOCKER · CI/CD
    </text>
  </svg>
  `;

  const outputPath = path.join(__dirname, '..', 'public', 'og-image.jpg');
  await sharp(Buffer.from(svg))
    .jpeg({ quality: 90 })
    .toFile(outputPath);

  console.log(`Generated OG image at: ${outputPath}`);
}

generateOgImage().catch(console.error);
