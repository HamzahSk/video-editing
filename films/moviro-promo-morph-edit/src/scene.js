import * as THREE from 'three';
import { COL, BEAT, clamp, lerp, seg, ss, eo, eio, backOut, beatPulse } from './palette.js';
import {
  makeCanvas,
  createDeskCanvas,
  createNotificationCanvas,
  createHeaderCanvas,
  createHeroCardCanvas,
  createChipsRowCanvas,
  createContinueCardCanvas,
  createTrendingRowCanvas,
  drawSearchBar,
  createResultCardCanvas,
  createDetailTopCanvas,
  createEpisodeTileCanvas,
  drawPlayerFrame,
  createHeadlineCanvas,
  createEndLogoCanvas,
} from './ui-textures.js';

export const DUR = 32.0;

// Sound & beat cue events for muxing / sfx
export const EV = [
  { t: 4.15, type: 'ting', label: 'Notifikasi muncul' },
  { t: 4.35, type: 'vibrate', label: 'Getar di meja' },
  { t: 6.40, type: 'whoosh', label: 'Masuk ke layar HP' },
  { t: 7.00, type: 'bass_drop', label: 'Drop Home MoviRo' },
  { t: 11.20, type: 'click', label: 'Klik chip Semua' },
  { t: 14.30, type: 'whoosh', label: 'Morph ke tombol cari' },
  { t: 15.50, type: 'typing', label: 'Ketik Lentera Senja' },
  { t: 17.50, type: 'pop', label: 'Hasil pencarian masuk' },
  { t: 19.20, type: 'pop', label: 'Detail & episode muncul' },
  { t: 22.30, type: 'whoosh', label: 'Rotasi ke player landscape' },
  { t: 26.20, type: 'ding', label: 'Highlight download' },
  { t: 27.30, type: 'whoosh', label: 'Kamera mundur ke meja' },
  { t: 28.60, type: 'meow', label: 'Meong pendek' },
  { t: 29.20, type: 'logo_hit', label: 'Logo MoviRo' },
];

function texFromCanvas(c, srgb = true) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.anisotropy = 4;
  t.needsUpdate = true;
  return t;
}

function makePlane(w, h, tex, opts = {}) {
  const geo = new THREE.PlaneGeometry(w, h);
  const mat = new THREE.MeshStandardMaterial({
    map: tex,
    transparent: opts.transparent ?? false,
    roughness: opts.roughness ?? 0.55,
    metalness: opts.metalness ?? 0.02,
    emissive: opts.emissive ?? new THREE.Color(0x000000),
    emissiveMap: opts.emissiveMap ?? null,
    emissiveIntensity: opts.emissiveIntensity ?? 0,
    depthWrite: opts.depthWrite ?? true,
  });
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = opts.castShadow ?? false;
  m.receiveShadow = opts.receiveShadow ?? false;
  return m;
}

// Stylized 3D Cat sitting/sleeping on the desk
function buildCat() {
  const g = new THREE.Group();
  const fur = new THREE.MeshStandardMaterial({ color: COL.catBody, roughness: 0.72 });
  const belly = new THREE.MeshStandardMaterial({ color: COL.catBelly, roughness: 0.78 });
  const dark = new THREE.MeshStandardMaterial({ color: COL.catDark, roughness: 0.4 });
  const noseMat = new THREE.MeshStandardMaterial({ color: COL.catNose, roughness: 0.5 });

  // Body
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.22, 24, 20), fur);
  body.scale.set(1.0, 0.85, 1.25);
  body.position.set(0, 0.16, 0);
  body.castShadow = true;
  body.receiveShadow = true;
  g.add(body);

  const chest = new THREE.Mesh(new THREE.SphereGeometry(0.15, 20, 16), belly);
  chest.position.set(0, 0.16, 0.14);
  chest.scale.set(0.85, 0.85, 0.65);
  g.add(chest);

  // Head group
  const headGrp = new THREE.Group();
  headGrp.position.set(0, 0.34, 0.18);
  g.add(headGrp);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.155, 24, 20), fur);
  head.scale.set(1.08, 0.95, 0.98);
  head.castShadow = true;
  headGrp.add(head);

  const muzzle = new THREE.Mesh(new THREE.SphereGeometry(0.068, 16, 12), belly);
  muzzle.position.set(0, -0.03, 0.125);
  muzzle.scale.set(1.2, 0.85, 0.7);
  headGrp.add(muzzle);

  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.018, 12, 10), noseMat);
  nose.position.set(0, -0.008, 0.172);
  headGrp.add(nose);

  // Ears
  const earGeo = new THREE.ConeGeometry(0.055, 0.11, 4);
  const earL = new THREE.Mesh(earGeo, fur);
  earL.position.set(-0.095, 0.135, 0.01);
  earL.rotation.set(0.15, 0.4, 0.32);
  earL.castShadow = true;
  headGrp.add(earL);

  const earR = new THREE.Mesh(earGeo, fur);
  earR.position.set(0.095, 0.135, 0.01);
  earR.rotation.set(0.15, -0.4, -0.32);
  earR.castShadow = true;
  headGrp.add(earR);

  // Eyes (scale Y controls open vs closed!)
  const eyeGeo = new THREE.SphereGeometry(0.022, 12, 10);
  const eyeL = new THREE.Mesh(eyeGeo, dark);
  eyeL.position.set(-0.055, 0.025, 0.135);
  headGrp.add(eyeL);

  const eyeR = new THREE.Mesh(eyeGeo, dark);
  eyeR.position.set(0.055, 0.025, 0.135);
  headGrp.add(eyeR);

  // Tail
  const tailGrp = new THREE.Group();
  tailGrp.position.set(0, 0.08, -0.22);
  g.add(tailGrp);
  const tail = new THREE.Mesh(new THREE.CapsuleGeometry(0.032, 0.24, 8, 12), fur);
  tail.rotation.set(Math.PI / 2 - 0.35, 0, 0.4);
  tail.position.set(0.08, 0.04, -0.1);
  tail.castShadow = true;
  tailGrp.add(tail);

  return { group: g, body, headGrp, earL, earR, eyeL, eyeR, tailGrp };
}

export function createPromoScene(renderer) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#e8dfd3');
  scene.fog = new THREE.FogExp2('#e8dfd3', 0.055);

  const camera = new THREE.PerspectiveCamera(42, 1080 / 1920, 0.05, 40);

  // Lighting
  const sun = new THREE.DirectionalLight(COL.sunWarm, 2.2);
  sun.position.set(-2.4, 3.2, 1.8);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 0.5;
  sun.shadow.camera.far = 12;
  const d = 2.6;
  sun.shadow.camera.left = -d;
  sun.shadow.camera.right = d;
  sun.shadow.camera.top = d;
  sun.shadow.camera.bottom = -d;
  sun.shadow.bias = -0.0005;
  scene.add(sun);

  const hemi = new THREE.HemisphereLight(COL.skyCool, COL.deskWood, 0.95);
  scene.add(hemi);

  const uiFill = new THREE.AmbientLight('#ffffff', 0.45);
  scene.add(uiFill);

  // 1. Wooden Desk
  const deskTex = texFromCanvas(createDeskCanvas());
  const desk = makePlane(10, 10, deskTex, { roughness: 0.82, receiveShadow: true });
  desk.rotation.x = -Math.PI / 2;
  scene.add(desk);

  // Cozy desk props (mug & coaster)
  const mug = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.1, 0.18, 24),
    new THREE.MeshStandardMaterial({ color: '#f3f5f2', roughness: 0.4 })
  );
  mug.position.set(0.88, 0.09, -0.42);
  mug.castShadow = true;
  mug.receiveShadow = true;
  scene.add(mug);

  // 2. Stylized 3D Cat
  const cat = buildCat();
  cat.group.position.set(-0.46, 0, -0.14);
  cat.group.rotation.y = 0.35;
  scene.add(cat.group);

  // 3. 3D Phone on Desk
  const phoneGrp = new THREE.Group();
  phoneGrp.position.set(0.32, 0.025, 0.14);
  phoneGrp.rotation.y = -0.08;
  scene.add(phoneGrp);

  const phoneBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.56, 0.045, 1.02),
    new THREE.MeshStandardMaterial({ color: COL.phoneBody, roughness: 0.28, metalness: 0.55 })
  );
  phoneBody.castShadow = true;
  phoneBody.receiveShadow = true;
  phoneGrp.add(phoneBody);

  // Phone screen surface (dark when off, lights up at t=4s)
  const screenMat = new THREE.MeshStandardMaterial({
    color: '#0b100e',
    roughness: 0.18,
    metalness: 0.1,
    emissive: new THREE.Color(COL.bgMint),
    emissiveIntensity: 0,
  });
  const phoneScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.50, 0.94), screenMat);
  phoneScreen.rotation.x = -Math.PI / 2;
  phoneScreen.position.y = 0.024;
  phoneGrp.add(phoneScreen);

  // Notification card floating just above phone screen (Scene 2)
  const notifTex = texFromCanvas(createNotificationCanvas());
  const notifPlane = makePlane(0.46, 0.12, notifTex, {
    transparent: true,
    emissive: new THREE.Color('#ffffff'),
    emissiveMap: notifTex,
    emissiveIntensity: 0.45,
  });
  notifPlane.rotation.x = -Math.PI / 2;
  notifPlane.position.set(0, 0.032, -0.18);
  phoneGrp.add(notifPlane);

  // End Card Logo floating above desk in Scene 8
  const endLogoTex = texFromCanvas(createEndLogoCanvas());
  const endLogo = makePlane(0.95, 0.40, endLogoTex, {
    transparent: true,
    emissive: new THREE.Color('#ffffff'),
    emissiveMap: endLogoTex,
    emissiveIntensity: 0.3,
    depthWrite: false,
  });
  endLogo.position.set(-0.04, 0.92, -0.12);
  endLogo.visible = false;
  scene.add(endLogo);

  // 4. Dedicated 3D MoviRo UI Stage (located below/aligned for seamless zoom-through at y = -4.0)
  // Using a dedicated clean 3D stage at y = -4.0 guarantees zero clipping with desk geometry!
  const uiStage = new THREE.Group();
  uiStage.position.set(0, -4.0, 0);
  scene.add(uiStage);

  const uiBackdrop = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 24),
    new THREE.MeshBasicMaterial({ color: COL.bgMint })
  );
  uiBackdrop.position.set(0, 0, -0.5);
  uiStage.add(uiBackdrop);

  // Home Elements (Scene 3 & 4)
  const headerPlane = makePlane(2.16, 0.48, texFromCanvas(createHeaderCanvas()), { transparent: true });
  headerPlane.position.set(0, 1.48, 0.05);
  uiStage.add(headerPlane);

  const heroPlane = makePlane(1.86, 2.06, texFromCanvas(createHeroCardCanvas()), { transparent: true });
  heroPlane.position.set(0, 0.14, 0.12);
  uiStage.add(heroPlane);

  const chipsPlane = makePlane(2.16, 0.36, texFromCanvas(createChipsRowCanvas(0)), { transparent: true });
  chipsPlane.position.set(0, -1.16, 0.06);
  uiStage.add(chipsPlane);

  const continuePlane = makePlane(1.02, 1.26, texFromCanvas(createContinueCardCanvas()), { transparent: true });
  continuePlane.position.set(-0.46, -2.06, 0.14);
  uiStage.add(continuePlane);

  const trendingPlane = makePlane(2.56, 1.04, texFromCanvas(createTrendingRowCanvas()), { transparent: true });
  trendingPlane.position.set(0.18, -3.26, 0.08);
  uiStage.add(trendingPlane);

  // Search Elements (Scene 5)
  const searchGroup = new THREE.Group();
  searchGroup.position.set(0, -2.5, 0.25);
  uiStage.add(searchGroup);

  const searchBarCanvas = makeCanvas(920, 140);
  const searchBarTex = texFromCanvas(searchBarCanvas.c);
  const searchBarPlane = makePlane(1.88, 0.28, searchBarTex, { transparent: true });
  searchBarPlane.position.set(0, 0.85, 0.08);
  searchGroup.add(searchBarPlane);

  const resultSpecs = [
    { title: 'Lentera Senja', meta: '2026 · Animasi · 18 Ep', v: 1 },
    { title: 'Kota Awan', meta: '2026 · Petualangan · 12 Ep', v: 0 },
    { title: 'Jejak Bintang', meta: '2025 · Misteri · 24 Ep', v: 3 },
  ];
  const resultPlanes = resultSpecs.map((r, i) => {
    const p = makePlane(1.84, 0.50, texFromCanvas(createResultCardCanvas(r.title, r.meta, r.v)), { transparent: true });
    p.position.set(0, 0.30 - i * 0.58, 0.06 - i * 0.02);
    searchGroup.add(p);
    return p;
  });

  // Detail Elements (Scene 6)
  const detailGroup = new THREE.Group();
  detailGroup.position.set(0, -2.5, 0.30);
  uiStage.add(detailGroup);

  const detailTopPlane = makePlane(2.16, 1.52, texFromCanvas(createDetailTopCanvas()), { transparent: true });
  detailTopPlane.position.set(0, 0.78, 0.08);
  detailGroup.add(detailTopPlane);

  const epTiles = [];
  for (let i = 0; i < 18; i++) {
    const col = i % 6;
    const row = Math.floor(i / 6);
    const tile = makePlane(0.30, 0.24, texFromCanvas(createEpisodeTileCanvas(i + 1, i + 1 === 9)), { transparent: true });
    tile.position.set(-0.84 + col * 0.336, -0.22 - row * 0.28, 0.06);
    detailGroup.add(tile);
    epTiles.push(tile);
  }

  // Landscape Player (Scene 7)
  const playerCanvas = makeCanvas(1920, 1080);
  const playerTex = texFromCanvas(playerCanvas.c);
  const playerPlane = makePlane(3.84, 2.16, playerTex, {
    emissive: new THREE.Color('#ffffff'),
    emissiveMap: playerTex,
    emissiveIntensity: 0.25,
  });
  playerPlane.position.set(0, -2.5, 0.65);
  playerPlane.rotation.z = -Math.PI / 2; // rotated for 9:16 landscape viewing!
  uiStage.add(playerPlane);

  // Kinetic 3D Headlines (floating in front of UI)
  const headlines = [
    { text: 'Mau nonton apa?', a: 7.4, b: 10.6, y: -0.65, dark: false },
    { text: 'Lanjut dari\nyang kemarin.', a: 11.4, b: 14.6, y: -2.05, dark: true },
    { text: 'Cari, ketemu.', a: 15.4, b: 18.6, y: -1.45, dark: false },
    { text: 'Pilih episodenya.', a: 19.4, b: 22.4, y: -1.55, dark: true },
    { text: 'Tinggal play.\nBisa disimpan juga.', a: 23.6, b: 27.0, y: -2.5, dark: false, landscape: true },
  ];
  const headlineMeshes = headlines.map((h) => {
    const m = makePlane(1.75, 0.44, texFromCanvas(createHeadlineCanvas(h.text, h.dark)), {
      transparent: true,
      depthWrite: false,
    });
    if (h.landscape) m.rotation.z = -Math.PI / 2;
    m.visible = false;
    uiStage.add(m);
    return { ...h, mesh: m };
  });

  // Track last rendered search char count to avoid redundant canvas redraws
  let lastTyped = -1;
  let lastBlink = false;

  // Exposed TEXTS(t) for Lemo-Opuscar readcheck
  function getTextsAt(t) {
    const out = [];
    headlineMeshes.forEach((h, i) => {
      if (t >= h.a && t <= h.b) {
        out.push({ id: `h_${i}`, text: h.text.replace('\n', ' '), x0: 140, y0: 240, x1: 940, y1: 420 });
      }
    });
    if (t >= 29.0 && t <= 32.0) {
      out.push({ id: 'end_logo', text: 'MoviRo. Nonton, yuk.', x0: 180, y0: 220, x1: 900, y1: 480 });
    }
    return out;
  }

  // Main deterministic frame renderer
  function render(t) {
    const pulse = beatPulse(t, BEAT);

    // --- Desk & Cat animation (Scenes 1, 2, 8) ---
    const inDesk = t < 7.2 || t >= 27.2;
    desk.visible = inDesk;
    mug.visible = inDesk;
    cat.group.visible = inDesk;
    phoneGrp.visible = inDesk;

    if (inDesk) {
      // Cat breathing / sitting upright in Scene 8
      const wakeUp = seg(t, 4.3, 5.2);
      const sitUp = seg(t, 27.2, 28.6);
      const breath = Math.sin(t * 2.2) * 0.015;

      cat.body.scale.set(1.0, 0.85 + breath + sitUp * 0.12, 1.25 - sitUp * 0.25);
      cat.headGrp.position.y = 0.31 + sitUp * 0.12 + breath;
      cat.headGrp.rotation.x = lerp(0.32, -0.05, Math.max(wakeUp * 0.5, sitUp));
      cat.headGrp.rotation.y = lerp(-0.1, 0.28, sitUp);

      // Ear twitch at t=4.4s
      const twitch = Math.sin(seg(t, 4.35, 4.85) * Math.PI * 3) * 0.25;
      cat.earR.rotation.z = -0.32 + twitch;

      // Eyes: closed (0.12) -> one eye opens at t=4.6 -> both open in Scene 8
      const oneEye = ss(seg(t, 4.55, 5.0));
      const bothEyes = ss(seg(t, 27.5, 28.2));
      cat.eyeL.scale.y = lerp(0.12, 1.0, bothEyes);
      cat.eyeR.scale.y = lerp(0.12, 1.0, Math.max(oneEye, bothEyes));

      // Tail gentle sway
      cat.tailGrp.rotation.y = Math.sin(t * 1.8) * 0.18;

      // Phone screen wake & notification pop
      const screenOn = ss(seg(t, 4.0, 4.4));
      screenMat.emissiveIntensity = t >= 27.2 ? 0.65 : screenOn * 0.75;

      const notifIn = backOut(seg(t, 4.15, 4.65), 1.5);
      const notifMorph = ss(seg(t, 6.2, 6.95));
      notifPlane.visible = t >= 4.1 && t < 7.1;
      notifPlane.scale.setScalar(lerp(0.01, 1.0, notifIn) * (1 + notifMorph * 2.6));
      notifPlane.position.y = 0.032 + notifMorph * 0.18;
      notifPlane.material.opacity = 1 - ss(seg(t, 6.7, 7.05));
    }

    // --- End Card (Scene 8) ---
    const endIn = backOut(seg(t, 28.8, 29.5), 1.4);
    endLogo.visible = t >= 28.7;
    if (endLogo.visible) {
      endLogo.scale.setScalar(lerp(0.5, 1.0, endIn) + pulse * 0.025);
      endLogo.material.opacity = ss(seg(t, 28.7, 29.2));
    }

    // --- 3D UI Stage Visibility (Scenes 3–7: t = 6.7..27.8) ---
    const inUI = t >= 6.7 && t <= 27.8;
    uiStage.visible = inUI;

    if (inUI) {
      // Scene 3: Masuk Home (7–11s)
      const homeIn = ss(seg(t, 6.8, 7.5));
      const heroRot = lerp(-0.55, 0, eo(seg(t, 7.1, 8.2)));
      headerPlane.visible = t < 15.2;
      headerPlane.position.y = lerp(2.1, 1.48, homeIn);
      heroPlane.visible = t < 15.2;
      heroPlane.rotation.y = heroRot;
      heroPlane.scale.setScalar(lerp(0.82, 1.0, eo(seg(t, 7.1, 8.0))) + pulse * 0.015);

      // Scene 4: Jelajah (11–15s)
      chipsPlane.visible = t >= 7.0 && t < 15.2;
      const chipClick = Math.sin(seg(t, 11.2, 11.6) * Math.PI) * 0.08;
      chipsPlane.scale.setScalar(1 + chipClick);

      continuePlane.visible = t >= 7.0 && t < 15.2;
      const contPop = ss(seg(t, 11.4, 12.1)) - ss(seg(t, 14.2, 14.8));
      continuePlane.position.z = 0.14 + contPop * 0.25;
      continuePlane.scale.setScalar(1 + contPop * 0.08);

      trendingPlane.visible = t >= 7.0 && t < 15.2;
      trendingPlane.position.x = lerp(0.55, -0.35, ss(seg(t, 12.0, 14.2)));

      // Scene 5: Cari (15–19s)
      searchGroup.visible = t >= 14.6 && t < 19.3;
      if (searchGroup.visible) {
        const barWiden = eo(seg(t, 14.8, 15.4));
        searchBarPlane.scale.set(lerp(0.25, 1.0, barWiden), 1, 1);

        const typed = Math.floor(seg(t, 15.5, 17.2) * 13);
        const blink = Math.floor(t * 2) % 2 === 0;
        if (typed !== lastTyped || blink !== lastBlink) {
          drawSearchBar(searchBarCanvas.ctx, 920, 140, typed, blink);
          searchBarTex.needsUpdate = true;
          lastTyped = typed;
          lastBlink = blink;
        }

        resultPlanes.forEach((p, idx) => {
          const rIn = backOut(seg(t, 17.2 + idx * 0.16, 17.75 + idx * 0.16), 1.3);
          p.scale.setScalar(lerp(0.01, 1.0, rIn));
          p.position.z = (0.06 - idx * 0.02) + (idx === 0 ? ss(seg(t, 18.3, 19.0)) * 0.3 : 0);
        });
      }

      // Scene 6: Detail (19–23s)
      detailGroup.visible = t >= 18.8 && t < 23.3;
      if (detailGroup.visible) {
        const dIn = eo(seg(t, 18.9, 19.6));
        detailTopPlane.scale.setScalar(lerp(0.86, 1.0, dIn));
        epTiles.forEach((tile, i) => {
          const delay = (i % 6) * 0.05 + Math.floor(i / 6) * 0.08;
          const tIn = backOut(seg(t, 19.6 + delay, 20.1 + delay), 1.4);
          tile.scale.setScalar(lerp(0.01, 1.0, tIn));
          tile.position.z = 0.06 + (i === 8 ? pulse * 0.04 : 0);
        });
      }

      // Scene 7: Putar Landscape (23–28s)
      playerPlane.visible = t >= 22.6 && t <= 27.6;
      if (playerPlane.visible) {
        const localT = t - 23.0;
        let hi = -1;
        if (t >= 23.8 && t < 24.6) hi = 0; // Ep. Selanjutnya
        else if (t >= 24.6 && t < 25.4) hi = 1; // Subtitle
        else if (t >= 25.4 && t < 26.2) hi = 2; // HQ
        else if (t >= 26.2 && t < 27.1) hi = 3; // Download
        drawPlayerFrame(playerCanvas.ctx, 1920, 1080, Math.max(0, localT), hi);
        playerTex.needsUpdate = true;

        const pScale = eo(seg(t, 22.7, 23.3));
        playerPlane.scale.setScalar(lerp(0.35, 1.0, pScale));
      }

      // Kinetic 3D Headlines
      headlineMeshes.forEach((h) => {
        const active = t >= h.a && t <= h.b;
        h.mesh.visible = active;
        if (active) {
          const pop = backOut(seg(t, h.a, h.a + 0.35), 1.6);
          const out = 1 - ss(seg(t, h.b - 0.25, h.b));
          h.mesh.scale.setScalar(pop * out * (1 + pulse * 0.02));
          if (h.landscape) {
            h.mesh.position.set(-0.78, h.y, 0.92);
          } else {
            h.mesh.position.set(0, h.y, 0.56);
          }
        }
      });
    }

    // --- Continuous 3D Camera Choreography (One Take) ---
    let camPos = new THREE.Vector3(0, 1.35, 1.45);
    let camTarget = new THREE.Vector3(-0.04, 0.14, 0.02);
    let camRoll = 0;

    if (t < 4.0) {
      // Scene 1: Slow push-in on sleeping cat & phone
      const p = ss(t / 4.0);
      camPos.set(lerp(-0.05, 0.08, p), lerp(1.38, 1.12, p), lerp(1.52, 1.15, p));
      camTarget.set(lerp(-0.08, 0.05, p), 0.14, 0.04);
    } else if (t < 6.7) {
      // Scene 2: Glide closer to phone notification
      const p = eio(seg(t, 4.0, 6.7));
      camPos.set(lerp(0.08, 0.32, p), lerp(1.12, 0.58, p), lerp(1.15, 0.34, p));
      camTarget.set(lerp(0.05, 0.32, p), lerp(0.14, 0.03, p), lerp(0.04, 0.12, p));
      camRoll = Math.sin(p * Math.PI) * -0.06;
    } else if (t < 7.3) {
      // Transition: Plunge into UI Stage (seamless whip & roll)
      const p = eio(seg(t, 6.7, 7.3));
      const startPos = new THREE.Vector3(0.32, 0.58, 0.34);
      const endPos = new THREE.Vector3(0, -3.55, 2.95);
      camPos.lerpVectors(startPos, endPos, p);
      camTarget.lerpVectors(new THREE.Vector3(0.32, 0.03, 0.12), new THREE.Vector3(0, -3.7, 0.1), p);
      camRoll = Math.sin(p * Math.PI) * 0.18;
    } else if (t < 11.0) {
      // Scene 3: Masuk Home (tilt & glide down past hero card)
      const p = eio(seg(t, 7.3, 11.0));
      camPos.set(Math.sin(p * Math.PI) * -0.22, lerp(-3.55, -4.75, p), lerp(2.95, 2.75, p));
      camTarget.set(0, lerp(-3.7, -4.9, p), 0.1);
      camRoll = Math.sin(p * Math.PI) * 0.08;
    } else if (t < 15.0) {
      // Scene 4: Jelajah (continue watching + trending)
      const p = eio(seg(t, 11.0, 15.0));
      camPos.set(lerp(-0.15, 0.18, p), lerp(-4.75, -6.15, p), lerp(2.75, 2.85, p));
      camTarget.set(0, lerp(-4.9, -6.3, p), 0.1);
      camRoll = Math.sin(p * Math.PI) * -0.10;
    } else if (t < 19.0) {
      // Scene 5: Cari
      const p = eio(seg(t, 15.0, 19.0));
      camPos.set(Math.sin(p * Math.PI) * 0.16, lerp(-6.15, -6.35, p), lerp(2.85, 2.65, p));
      camTarget.set(0, -6.45, 0.28);
      camRoll = Math.sin(p * Math.PI) * 0.07;
    } else if (t < 22.8) {
      // Scene 6: Detail
      const p = eio(seg(t, 19.0, 22.8));
      camPos.set(Math.sin(p * Math.PI) * -0.14, lerp(-6.35, -6.55, p), lerp(2.65, 2.85, p));
      camTarget.set(0, lerp(-6.35, -6.55, p), 0.30);
      camRoll = Math.sin(p * Math.PI) * -0.06;
    } else if (t < 27.2) {
      // Scene 7: Putar Landscape! Camera rolls -90 deg smoothly
      const rotIn = eio(seg(t, 22.8, 23.5));
      const rotOut = eio(seg(t, 26.8, 27.2));
      camPos.set(0, -6.50, lerp(2.85, 3.35, rotIn) - rotOut * 0.4);
      camTarget.set(0, -6.50, 0.65);
      camRoll = lerp(0, -Math.PI / 2, rotIn);
    } else if (t < 28.2) {
      // Pull back out of phone to exact desk angle
      const p = eio(seg(t, 27.2, 28.2));
      camPos.lerpVectors(new THREE.Vector3(0, 0.55, 0.35), new THREE.Vector3(-0.05, 1.38, 1.52), p);
      camTarget.lerpVectors(new THREE.Vector3(0.32, 0.03, 0.12), new THREE.Vector3(-0.08, 0.14, 0.04), p);
      camRoll = lerp(-Math.PI / 2, 0, ss(seg(t, 27.2, 27.8)));
    } else {
      // Scene 8: Penutup — exact same desk angle as Scene 1, gentle settle
      const p = ss(seg(t, 28.2, 32.0));
      camPos.set(-0.05, lerp(1.38, 1.42, p), lerp(1.52, 1.56, p));
      camTarget.set(-0.06, 0.24, 0.02);
      camRoll = 0;
    }

    camera.position.copy(camPos);
    camera.lookAt(camTarget);
    camera.rotateZ(camRoll);

    renderer.render(scene, camera);
  }

  return { render, getTextsAt };
}
