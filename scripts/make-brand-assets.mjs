// Builds favicons, the round logo and the social-share (Open Graph) image from public/jgm-logo.jpg.
// Run once after changing the logo: node scripts/make-brand-assets.mjs
import sharp from 'sharp';
const LOGO = 'public/jgm-logo.jpg';
const size = 520;
const mask = Buffer.from(`<svg width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${size / 2 - 3}" fill="#fff"/></svg>`);
const round = await sharp(LOGO).resize(size, size).composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();
await sharp(round).toFile('public/images/brand/jesus-gospel-ministries-logo.png');
for (const s of [32, 192, 512]) await sharp(round).resize(s, s).png().toFile(`public/favicon-${s}.png`);
await sharp(LOGO).resize(180, 180).flatten({ background: '#ffffff' }).png().toFile('public/apple-touch-icon.png');

// 1200x630 share image
const W = 1200, H = 630;
const bg = Buffer.from(`<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0A2342"/><stop offset="0.55" stop-color="#0F3A6B"/><stop offset="1" stop-color="#1D6FB8"/></linearGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#g)"/>
  <rect y="0" width="240" height="10" fill="#D3141C"/><rect x="240" width="240" height="10" fill="#F6B91A"/><rect x="480" width="240" height="10" fill="#3E9B3A"/><rect x="720" width="240" height="10" fill="#2CB5E8"/><rect x="960" width="240" height="10" fill="#1D6FB8"/>
  <text x="560" y="250" font-family="Georgia, 'Times New Roman', serif" font-size="58" font-weight="700" fill="#ffffff">Jesus Gospel</text>
  <text x="560" y="330" font-family="Georgia, 'Times New Roman', serif" font-size="78" font-weight="700" fill="#FF4A52">Ministries</text>
  <text x="562" y="400" font-family="Arial, Helvetica, sans-serif" font-size="30" fill="#2CB5E8">Jesus Gospel Church · Machavaram</text>
  <text x="562" y="445" font-family="Arial, Helvetica, sans-serif" font-size="26" fill="#ffffffcc">Palnadu District, Andhra Pradesh</text>
  <text x="562" y="510" font-family="Arial, Helvetica, sans-serif" font-size="24" fill="#F6B91A">Sunday Worship · Prayer Meetings · 5 Branches</text>
</svg>`);
const logo = await sharp(round).resize(420, 420).toBuffer();
await sharp(bg).composite([{ input: logo, left: 95, top: 105 }]).jpeg({ quality: 88 }).toFile('public/images/brand/jesus-gospel-ministries-og.jpg');
console.log('brand assets written');
