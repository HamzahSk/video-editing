// Procedural Canvas2D generators for MoviRo UI, fictional posters, desk texture, and Big Buck Bunny player
import { COL, clamp, lerp } from './palette.js';

function roundRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

export function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return { c, ctx: c.getContext('2d') };
}

// Warm oak wooden desk texture
export function createDeskCanvas() {
  const { c, ctx } = makeCanvas(1024, 1024);
  ctx.fillStyle = COL.deskWood;
  ctx.fillRect(0, 0, 1024, 1024);

  // Planks
  for (let i = 0; i < 8; i++) {
    const y = i * 128;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,245,230,0.06)' : 'rgba(90,50,20,0.05)';
    ctx.fillRect(0, y, 1024, 128);
    ctx.fillStyle = 'rgba(80,45,20,0.16)';
    ctx.fillRect(0, y, 1024, 2);
  }
  // Wood grain lines
  ctx.strokeStyle = 'rgba(130, 82, 42, 0.14)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 90; i++) {
    const y = (i * 11.4) % 1024;
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= 1024; x += 64) {
      ctx.lineTo(x, y + Math.sin(x * 0.01 + i) * 6);
    }
    ctx.stroke();
  }
  // Soft afternoon window light patch
  const g = ctx.createRadialGradient(340, 320, 40, 440, 440, 520);
  g.addColorStop(0, 'rgba(255, 232, 195, 0.28)');
  g.addColorStop(1, 'rgba(255, 232, 195, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1024, 1024);
  return c;
}

// Fictional poster art generator
export function drawPosterArt(ctx, x, y, w, h, variant, r = 24) {
  ctx.save();
  roundRect(ctx, x, y, w, h, r);
  ctx.clip();

  const palettes = [
    ['#10263b', '#265c6b', '#f2a65a'], // Kota Awan (sunset clouds)
    ['#1c1733', '#49316b', '#ff8c61'], // Lentera Senja (lantern dusk)
    ['#0b1d2e', '#1a4966', '#67d4c0'], // Ekspedisi Orbit (space)
    ['#1f2438', '#463f73', '#f7cf6f'], // Jejak Bintang (starlight)
    ['#0d2d36', '#1b6b73', '#9de8d6'], // Penjaga Samudra (ocean)
  ];
  const [c0, c1, c2] = palettes[variant % palettes.length];
  const g = ctx.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, c0);
  g.addColorStop(0.6, c1);
  g.addColorStop(1, c2);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);

  // Stylized sun/moon orb
  ctx.fillStyle = 'rgba(255, 245, 220, 0.85)';
  ctx.beginPath();
  ctx.arc(x + w * 0.68, y + h * 0.34, w * 0.16, 0, Math.PI * 2);
  ctx.fill();

  // Layered silhouettes
  ctx.fillStyle = 'rgba(10, 18, 28, 0.45)';
  ctx.beginPath();
  ctx.moveTo(x, y + h * 0.72);
  ctx.quadraticCurveTo(x + w * 0.35, y + h * 0.54, x + w, y + h * 0.68);
  ctx.lineTo(x + w, y + h);
  ctx.lineTo(x, y + h);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = 'rgba(6, 12, 18, 0.72)';
  ctx.beginPath();
  ctx.moveTo(x, y + h * 0.82);
  ctx.quadraticCurveTo(x + w * 0.6, y + h * 0.66, x + w, y + h * 0.84);
  ctx.lineTo(x + w, y + h);
  ctx.lineTo(x, y + h);
  ctx.closePath();
  ctx.fill();

  // Bottom vignette for readable overlay text
  const vg = ctx.createLinearGradient(x, y + h * 0.5, x, y + h);
  vg.addColorStop(0, 'rgba(8, 12, 14, 0)');
  vg.addColorStop(1, 'rgba(8, 12, 14, 0.88)');
  ctx.fillStyle = vg;
  ctx.fillRect(x, y + h * 0.5, w, h * 0.5);
  ctx.restore();
}

// Notification card canvas (Scene 2)
export function createNotificationCanvas() {
  const { c, ctx } = makeCanvas(920, 240);
  ctx.clearRect(0, 0, 920, 240);

  roundRect(ctx, 16, 16, 888, 208, 44);
  ctx.fillStyle = 'rgba(246, 250, 247, 0.96)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(13, 110, 82, 0.25)';
  ctx.lineWidth = 4;
  ctx.stroke();

  // MoviRo mini icon
  roundRect(ctx, 48, 60, 116, 116, 28);
  ctx.fillStyle = '#0d1412';
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 64px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('M', 106, 120);
  ctx.fillStyle = COL.emeraldBright;
  ctx.beginPath();
  ctx.arc(146, 158, 16, 0, Math.PI * 2);
  ctx.fill();

  // Text
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = COL.emerald;
  ctx.font = 'bold 30px sans-serif';
  ctx.fillText('MOVIRO · BARU SAJA', 194, 98);
  ctx.fillStyle = COL.ink;
  ctx.font = 'bold 40px sans-serif';
  ctx.fillText('MoviRo: Gabut? Nonton yuk 🍿', 194, 156);
  return c;
}

// MoviRo Header canvas (Scene 3–4)
export function createHeaderCanvas() {
  const { c, ctx } = makeCanvas(1080, 240);
  ctx.fillStyle = COL.bgMint;
  ctx.fillRect(0, 0, 1080, 240);

  // Top bar
  roundRect(ctx, 40, 28, 76, 76, 20);
  ctx.fillStyle = '#0d1412';
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 44px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('M', 78, 68);
  ctx.fillStyle = COL.emeraldBright;
  ctx.beginPath();
  ctx.arc(104, 94, 11, 0, Math.PI * 2);
  ctx.fill();

  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = COL.ink;
  ctx.font = 'bold 42px sans-serif';
  ctx.fillText('MoviRo', 138, 68);

  // ID badge
  roundRect(ctx, 730, 36, 150, 64, 22);
  ctx.fillStyle = COL.chipBg;
  ctx.fill();
  ctx.fillStyle = COL.ink;
  ctx.font = 'bold 28px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('🌐 ID', 805, 68);

  // Search button
  roundRect(ctx, 910, 32, 126, 72, 24);
  ctx.fillStyle = COL.emerald;
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(968, 64, 14, 0, Math.PI * 2);
  ctx.moveTo(978, 74);
  ctx.lineTo(990, 86);
  ctx.stroke();

  // Category tabs (clean, no TorrentsV1)
  const tabs = ['Pilihan', 'Serial', 'Film', 'Animasi'];
  let tx = 40;
  tabs.forEach((label, idx) => {
    const w = 210;
    roundRect(ctx, tx, 134, w, 76, 38);
    ctx.fillStyle = idx === 2 ? COL.emerald : COL.chipBg;
    ctx.fill();
    ctx.fillStyle = idx === 2 ? '#ffffff' : COL.ink;
    ctx.font = 'bold 30px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(idx === 2 ? `✓  ${label}` : label, tx + w / 2, 173);
    tx += w + 24;
  });

  return c;
}

// Hero Card: Pilihan Utama ("Kota Awan")
export function createHeroCardCanvas() {
  const { c, ctx } = makeCanvas(920, 1020);
  drawPosterArt(ctx, 0, 0, 920, 1020, 0, 48);

  // PILIHAN UTAMA pill
  roundRect(ctx, 48, 640, 320, 58, 29);
  ctx.fillStyle = 'rgba(15, 24, 20, 0.72)';
  ctx.fill();
  ctx.fillStyle = COL.gold;
  ctx.beginPath();
  ctx.arc(82, 669, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 26px sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('PILIHAN UTAMA', 106, 670);

  // Title
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 74px sans-serif';
  ctx.fillText('Kota Awan', 48, 766);

  // Lihat detail button
  roundRect(ctx, 48, 836, 340, 96, 48);
  ctx.fillStyle = COL.emerald;
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 34px sans-serif';
  ctx.fillText('▶  Lihat detail', 96, 886);

  return c;
}

// Filter chips + Carousel dots
export function createChipsRowCanvas(activeIdx = 0) {
  const { c, ctx } = makeCanvas(1080, 180);
  ctx.fillStyle = COL.bgMint;
  ctx.fillRect(0, 0, 1080, 180);

  // Carousel dots pill
  roundRect(ctx, 370, 14, 340, 54, 27);
  ctx.fillStyle = COL.chipBg;
  ctx.fill();
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = i === 0 ? COL.emerald : '#b5c4bb';
    if (i === 0) {
      roundRect(ctx, 412, 34, 48, 14, 7);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.arc(448 + i * 54, 41, 7, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Chips
  const chips = ['✓  Semua', 'Trending sekarang', 'Animasi: Populer'];
  let cx = 40;
  chips.forEach((txt, i) => {
    const w = i === 0 ? 240 : 370;
    roundRect(ctx, cx, 92, w, 72, 36);
    ctx.fillStyle = i === activeIdx ? COL.emerald : '#ffffff';
    ctx.fill();
    ctx.fillStyle = i === activeIdx ? '#ffffff' : COL.ink;
    ctx.font = 'bold 30px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(txt, cx + w / 2, 129);
    cx += w + 24;
  });
  return c;
}

// Continue watching card ("Lentera Senja")
export function createContinueCardCanvas() {
  const { c, ctx } = makeCanvas(500, 620);
  drawPosterArt(ctx, 0, 0, 500, 620, 1, 36);

  // Badge
  roundRect(ctx, 24, 24, 280, 48, 24);
  ctx.fillStyle = 'rgba(12, 20, 16, 0.78)';
  ctx.fill();
  ctx.fillStyle = COL.emeraldBright;
  ctx.fillRect(42, 37, 6, 22);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 24px sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('Lanjut menonton', 58, 49);

  // Play circle
  ctx.fillStyle = 'rgba(12, 20, 16, 0.75)';
  ctx.beginPath();
  ctx.arc(432, 54, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 26px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('▶', 435, 55);

  // Title & progress
  ctx.textAlign = 'left';
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 36px sans-serif';
  ctx.fillText('Lentera Senja', 28, 470);
  ctx.fillStyle = '#cfe0d6';
  ctx.font = '26px sans-serif';
  ctx.fillText('M1 · Episode 9', 28, 518);
  ctx.fillText('11% ditonton', 28, 554);

  roundRect(ctx, 28, 578, 444, 12, 6);
  ctx.fillStyle = 'rgba(255,255,255,0.28)';
  ctx.fill();
  roundRect(ctx, 28, 578, 120, 12, 6);
  ctx.fillStyle = COL.gold;
  ctx.fill();

  return c;
}

// Trending row canvas (3 posters)
export function createTrendingRowCanvas() {
  const { c, ctx } = makeCanvas(1280, 520);
  ctx.fillStyle = COL.bgMint;
  ctx.fillRect(0, 0, 1280, 520);

  ctx.fillStyle = COL.emerald;
  ctx.fillRect(20, 16, 8, 40);
  ctx.fillStyle = COL.ink;
  ctx.font = 'bold 38px sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('Trending sekarang', 44, 36);

  const items = [
    { title: 'Ekspedisi Orbit', v: 2 },
    { title: 'Jejak Bintang', v: 3 },
    { title: 'Penjaga Samudra', v: 4 },
  ];
  items.forEach((it, idx) => {
    const x = 20 + idx * 416;
    drawPosterArt(ctx, x, 80, 384, 380, it.v, 28);
    ctx.fillStyle = COL.ink;
    ctx.font = 'bold 30px sans-serif';
    ctx.fillText(it.title, x + 6, 492);
  });
  return c;
}

// Search bar dynamic canvas
export function drawSearchBar(ctx, w, h, typedCount, showCursor) {
  ctx.clearRect(0, 0, w, h);
  roundRect(ctx, 8, 8, w - 16, h - 16, 48);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.strokeStyle = COL.emerald;
  ctx.lineWidth = 6;
  ctx.stroke();

  // Search icon
  ctx.strokeStyle = COL.emerald;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(68, h / 2 - 4, 18, 0, Math.PI * 2);
  ctx.moveTo(81, h / 2 + 9);
  ctx.lineTo(96, h / 2 + 24);
  ctx.stroke();

  const query = 'Lentera Senja'.slice(0, typedCount);
  ctx.fillStyle = COL.ink;
  ctx.font = 'bold 40px sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(query, 128, h / 2 + 2);

  if (showCursor) {
    const tw = ctx.measureText(query).width;
    ctx.fillStyle = COL.emerald;
    ctx.fillRect(132 + tw, h / 2 - 24, 5, 48);
  }
}

// Search result card
export function createResultCardCanvas(title, meta, variant) {
  const { c, ctx } = makeCanvas(920, 250);
  roundRect(ctx, 6, 6, 908, 238, 36);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.strokeStyle = '#d3e2d8';
  ctx.lineWidth = 3;
  ctx.stroke();

  drawPosterArt(ctx, 24, 24, 148, 202, variant, 20);
  ctx.fillStyle = COL.ink;
  ctx.font = 'bold 42px sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(title, 202, 86);

  ctx.fillStyle = COL.inkMuted;
  ctx.font = '30px sans-serif';
  ctx.fillText(meta, 202, 146);

  roundRect(ctx, 202, 174, 140, 42, 21);
  ctx.fillStyle = COL.emeraldSoft;
  ctx.fill();
  ctx.fillStyle = COL.emerald;
  ctx.font = 'bold 24px sans-serif';
  ctx.fillText('★ 8.9', 226, 196);
  return c;
}

// Detail Page Header + Genre + Button
export function createDetailTopCanvas() {
  const { c, ctx } = makeCanvas(1080, 760);
  ctx.fillStyle = COL.bgMintSoft;
  ctx.fillRect(0, 0, 1080, 760);

  // Poster
  drawPosterArt(ctx, 48, 40, 280, 390, 1, 28);

  // Title & badges
  ctx.fillStyle = COL.ink;
  ctx.font = 'bold 54px sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('LENTERA SENJA', 364, 118);

  roundRect(ctx, 364, 168, 210, 54, 27);
  ctx.fillStyle = COL.emeraldSoft;
  ctx.fill();
  ctx.fillStyle = COL.emerald;
  ctx.font = 'bold 30px sans-serif';
  ctx.fillText('Episode 9', 396, 196);

  ctx.fillStyle = COL.inkMuted;
  ctx.font = '32px sans-serif';
  ctx.fillText('2026 · Animasi · ', 364, 274);
  ctx.fillStyle = COL.gold;
  ctx.fillText('★ 8.9', 626, 274);

  // Genre chips
  const genres = ['Petualangan', 'Fantasi', 'Drama', 'Misteri'];
  let gx = 48;
  genres.forEach((g) => {
    const gw = ctx.measureText(g).width + 64;
    roundRect(ctx, gx, 472, gw, 64, 32);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.strokeStyle = '#c5d8cc';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = COL.ink;
    ctx.font = 'bold 28px sans-serif';
    ctx.fillText(g, gx + 32, 505);
    gx += gw + 18;
  });

  // Tonton sekarang CTA
  roundRect(ctx, 48, 578, 740, 112, 56);
  ctx.fillStyle = COL.emerald;
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 38px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('▶   Tonton sekarang', 418, 636);

  // Favorite & Download buttons
  [814, 944].forEach((bx, idx) => {
    roundRect(ctx, bx, 578, 112, 112, 34);
    ctx.fillStyle = COL.chipBg;
    ctx.fill();
    ctx.fillStyle = COL.ink;
    ctx.font = 'bold 40px sans-serif';
    ctx.fillText(idx === 0 ? '♡' : '↓', bx + 56, 636);
  });

  return c;
}

// Episode grid tile
export function createEpisodeTileCanvas(num, active = false) {
  const { c, ctx } = makeCanvas(160, 128);
  roundRect(ctx, 4, 4, 152, 120, 28);
  ctx.fillStyle = active ? COL.emerald : COL.chipBg;
  ctx.fill();
  ctx.fillStyle = active ? '#ffffff' : COL.ink;
  ctx.font = 'bold 42px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(num), 80, 64);
  if (active) {
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText('▶', 36, 98);
  }
  return c;
}

// Procedural Big Buck Bunny-inspired animated player frame (1920x1080 landscape)
export function drawPlayerFrame(ctx, w, h, localT, highlightIdx) {
  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#4ea8de');
  sky.addColorStop(0.65, '#ade8f4');
  sky.addColorStop(1, '#d8f3dc');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  // Sun
  ctx.fillStyle = '#fff3b0';
  ctx.beginPath();
  ctx.arc(w * 0.82, h * 0.22, 90, 0, Math.PI * 2);
  ctx.fill();

  // Drifting clouds
  ctx.fillStyle = 'rgba(255,255,255,0.88)';
  for (let i = 0; i < 3; i++) {
    const cx = ((w * (0.2 + i * 0.32) + localT * (28 + i * 10)) % (w + 300)) - 150;
    const cy = h * (0.18 + i * 0.08);
    ctx.beginPath();
    ctx.arc(cx, cy, 56, 0, Math.PI * 2);
    ctx.arc(cx + 52, cy - 12, 68, 0, Math.PI * 2);
    ctx.arc(cx + 110, cy + 4, 48, 0, Math.PI * 2);
    ctx.fill();
  }

  // Rolling green hills
  ctx.fillStyle = '#52b788';
  ctx.beginPath();
  ctx.moveTo(0, h * 0.68);
  ctx.quadraticCurveTo(w * 0.35, h * 0.52, w * 0.72, h * 0.66);
  ctx.quadraticCurveTo(w * 0.88, h * 0.71, w, h * 0.62);
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#2d6a4f';
  ctx.beginPath();
  ctx.moveTo(0, h * 0.76);
  ctx.quadraticCurveTo(w * 0.5, h * 0.64, w, h * 0.78);
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();

  // Stylized big fluffy bunny hopping in meadow
  const hop = Math.abs(Math.sin(localT * 4.2)) * 46;
  const bx = w * 0.48 + Math.sin(localT * 1.1) * 90;
  const by = h * 0.68 - hop;

  // Shadow
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  ctx.beginPath();
  ctx.ellipse(bx, h * 0.73, 90 - hop * 0.3, 20, 0, 0, Math.PI * 2);
  ctx.fill();

  // Bunny body & head
  ctx.fillStyle = '#f8f9fa';
  ctx.beginPath();
  ctx.ellipse(bx, by, 84, 72, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(bx + 12, by - 78, 54, 0, Math.PI * 2);
  ctx.fill();
  // Ears
  ctx.beginPath();
  ctx.ellipse(bx - 12, by - 146, 16, 48, -0.18, 0, Math.PI * 2);
  ctx.ellipse(bx + 32, by - 148, 16, 48, 0.14, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffb5a7';
  ctx.beginPath();
  ctx.ellipse(bx - 12, by - 146, 8, 32, -0.18, 0, Math.PI * 2);
  ctx.ellipse(bx + 32, by - 148, 8, 32, 0.14, 0, Math.PI * 2);
  ctx.fill();
  // Eyes & smile
  ctx.fillStyle = '#1b1b1e';
  ctx.beginPath();
  ctx.arc(bx + 2, by - 84, 6, 0, Math.PI * 2);
  ctx.arc(bx + 32, by - 84, 6, 0, Math.PI * 2);
  ctx.fill();

  // Fluttering butterfly
  const fx = bx + 180 + Math.cos(localT * 3.1) * 40;
  const fy = by - 110 + Math.sin(localT * 5.0) * 28;
  ctx.fillStyle = '#ffbe0b';
  ctx.beginPath();
  ctx.ellipse(fx - 10, fy, 14 * Math.abs(Math.cos(localT * 14)), 10, -0.4, 0, Math.PI * 2);
  ctx.ellipse(fx + 10, fy, 14 * Math.abs(Math.cos(localT * 14)), 10, 0.4, 0, Math.PI * 2);
  ctx.fill();

  // Dark player chrome top & bottom gradients
  const topG = ctx.createLinearGradient(0, 0, 0, 180);
  topG.addColorStop(0, 'rgba(9,12,11,0.88)');
  topG.addColorStop(1, 'rgba(9,12,11,0)');
  ctx.fillStyle = topG;
  ctx.fillRect(0, 0, w, 180);

  const botG = ctx.createLinearGradient(0, h - 240, 0, h);
  botG.addColorStop(0, 'rgba(9,12,11,0)');
  botG.addColorStop(1, 'rgba(9,12,11,0.92)');
  ctx.fillStyle = botG;
  ctx.fillRect(0, h - 240, w, 240);

  // Top bar
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 42px sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('←   Lentera Senja · Ep. 9', 64, 78);

  // Top-right Download button (highlightIdx === 3)
  roundRect(ctx, w - 220, 40, 160, 76, 38);
  ctx.fillStyle = highlightIdx === 3 ? COL.emeraldBright : 'rgba(26,34,31,0.85)';
  ctx.fill();
  ctx.strokeStyle = highlightIdx === 3 ? '#ffffff' : 'rgba(255,255,255,0.22)';
  ctx.lineWidth = highlightIdx === 3 ? 5 : 2;
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 30px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('↓ Simpan', w - 140, 79);

  // Progress bar
  const prog = clamp(localT / 5.0, 0.08, 0.92);
  roundRect(ctx, 64, h - 165, w - 128, 10, 5);
  ctx.fillStyle = 'rgba(255,255,255,0.24)';
  ctx.fill();
  roundRect(ctx, 64, h - 165, (w - 128) * prog, 10, 5);
  ctx.fillStyle = COL.emeraldBright;
  ctx.fill();

  // Bottom controls: Ep. Selanjutnya (0), Subtitle (1), HQ (2)
  const drawPill = (x, y, pw, label, active) => {
    roundRect(ctx, x, y, pw, 74, 37);
    ctx.fillStyle = active ? COL.emeraldBright : 'rgba(26,34,31,0.88)';
    ctx.fill();
    ctx.strokeStyle = active ? '#ffffff' : 'rgba(255,255,255,0.25)';
    ctx.lineWidth = active ? 5 : 2;
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 28px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(label, x + pw / 2, y + 38);
  };

  drawPill(64, h - 120, 320, 'Ep. Selanjutnya ▶|', highlightIdx === 0);
  drawPill(w - 430, h - 120, 200, 'Subtitle', highlightIdx === 1);
  drawPill(w - 206, h - 120, 142, 'HQ', highlightIdx === 2);

  // Open-license attribution
  ctx.fillStyle = 'rgba(255,255,255,0.6)';
  ctx.font = '20px sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText('Big Buck Bunny · CC BY 3.0 Blender Foundation', w - 64, h - 22);
}

// Kinetic 3D headline banner canvas
export function createHeadlineCanvas(text, dark = false) {
  const { c, ctx } = makeCanvas(1024, 260);
  ctx.clearRect(0, 0, 1024, 260);

  // Subtle pill backdrop for crisp legibility over 3D UI
  ctx.font = '900 66px sans-serif';
  const lines = text.split('\n');
  const maxW = Math.max(...lines.map((l) => ctx.measureText(l).width));
  const boxW = Math.min(980, maxW + 110);
  const boxH = lines.length > 1 ? 196 : 128;
  const bx = (1024 - boxW) / 2;
  const by = (260 - boxH) / 2;

  roundRect(ctx, bx, by, boxW, boxH, 40);
  ctx.fillStyle = dark ? 'rgba(13, 110, 82, 0.94)' : 'rgba(17, 26, 22, 0.90)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.22)';
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  if (lines.length === 1) {
    ctx.fillText(lines[0], 512, 132);
  } else {
    ctx.fillText(lines[0], 512, 92);
    ctx.fillText(lines[1], 512, 170);
  }
  return c;
}

// End card logo + tagline
export function createEndLogoCanvas() {
  const { c, ctx } = makeCanvas(900, 380);
  ctx.clearRect(0, 0, 900, 380);

  // App icon
  roundRect(ctx, 370, 20, 160, 160, 40);
  ctx.fillStyle = '#0d1412';
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 92px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('M', 450, 102);
  ctx.fillStyle = COL.emeraldBright;
  ctx.beginPath();
  ctx.arc(504, 152, 20, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = COL.ink;
  ctx.font = '900 72px sans-serif';
  ctx.fillText('MoviRo.', 450, 248);

  ctx.fillStyle = COL.emerald;
  ctx.font = 'bold 48px sans-serif';
  ctx.fillText('Nonton, yuk.', 450, 326);
  return c;
}
