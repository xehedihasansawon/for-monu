/* =========================================================
   Our Museum — a small 3D night gallery (three.js r160)
   ========================================================= */
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const HALF = 4, HALL_W = 8, HALL_H = 4.6, Z_FRONT = 7, Z_END = -50;
const PHOTO_Y = 1.72, SPACING = 1.95, FIRST_Z = -2.4;
const BENCH_Z = -44.4;
const SKY_HALF = 1.3, SKY_LEN = (Z_FRONT - Z_END) - 4, SKY_ZC = (Z_FRONT + Z_END) / 2;
const SCR = { w: 4.6, h: 2.6, y: 2.35 };
const WALK = { x0: -HALF + 0.55, x1: HALF - 0.55, z0: Z_END + 1.3, z1: Z_FRONT - 0.9 };
const START = new THREE.Vector3(0, 0, 3.6);

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const rand = (a, b) => a + Math.random() * (b - a);
const lerpAngle = (a, b, k) => { let d = ((b - a + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI; return a + d * k; };
const pad2 = n => String(n).padStart(2, '0');

export async function createMuseum(env) {
  const { mount, photos, t, num, lang, onLang, FX, onExit } = env;
  const $ = id => document.getElementById(id);
  let active = false, raf = 0, last = 0, time = 0, input = false;
  let mode = 'intro'; // intro | follow | walk | view | sitting | sit
  let yaw = 0, pitch = 0.26, lastDrag = -1e9, viewIdx = -1, sitTimers = [];
  const ui = {
    seen: $('m-seen'), hint: $('m-hint'), view: $('m-view'), count: $('m-count'), title: $('m-title'), note: $('m-note'),
    prev: $('m-prev'), big: $('m-big'), next: $('m-next'), close: $('m-close'), sit: $('m-sit'), bubble: $('m-bubble'),
    end: $('m-end'), stand: $('m-stand'), onward: $('m-onward'), lb: $('lightbox'), lbImg: $('lb-img'),
  };

  // ---------- fonts for canvas text ----------
  const fontLoads = ['150px "Great Vibes"', '600 40px Poppins', '800 40px Poppins', '900 40px Poppins'].map(f => document.fonts.load(f));
  fontLoads.push(document.fonts.load('600 40px "Hind Siliguri"', 'অআকখ০১২'));
  await Promise.race([Promise.all(fontLoads).catch(() => {}), new Promise(r => setTimeout(r, 3500))]);

  // ---------- renderer / scene ----------
  const dpr = Math.min(window.devicePixelRatio || 1, 1.6);
  const renderer = new THREE.WebGLRenderer({ antialias: dpr < 1.5, powerPreference: 'high-performance' });
  renderer.setPixelRatio(dpr);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  mount.innerHTML = '';
  mount.appendChild(renderer.domElement);
  const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0b1222);
  scene.fog = new THREE.Fog(0x0b1222, 15, 56);
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(renderer), 0.04).texture;
  pmrem.dispose();

  const camera = new THREE.PerspectiveCamera(55, 1, 0.05, 120);
  scene.add(new THREE.HemisphereLight(0xaebfe8, 0x2a1418, 1.1));
  scene.add(new THREE.AmbientLight(0xffffff, 0.25));
  const sun = new THREE.DirectionalLight(0xffe2b8, 1.1); sun.position.set(2, 6, 3); scene.add(sun);
  const scrLight = new THREE.PointLight(0xa8c4ff, 9, 13, 1.6); scrLight.position.set(0, 2.6, Z_END + 3.2); scene.add(scrLight);

  // ---------- helpers ----------
  function canvasTex(w, h, draw, repeat) {
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
    const c = cv.getContext('2d'); draw(c, w, h);
    const tex = new THREE.CanvasTexture(cv);
    tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = maxAniso;
    if (repeat) { tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(repeat[0], repeat[1]); }
    tex.userData = { cv, c, draw };
    return tex;
  }
  const redraw = tex => { const { cv, c, draw } = tex.userData; c.clearRect(0, 0, cv.width, cv.height); draw(c, cv.width, cv.height); tex.needsUpdate = true; };
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function wrapText(c, text, maxW) {
    const words = String(text).split(' '), lines = []; let line = '';
    for (const w of words) { const test = line ? line + ' ' + w : w; if (c.measureText(test).width > maxW && line) { lines.push(line); line = w; } else line = test; }
    if (line) lines.push(line); return lines;
  }
  const box = (w, h, d, mat) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  const plane = (w, h, mat) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);

  // ---------- materials ----------
  const woodTex = canvasTex(512, 512, (c, W, H) => {
    const cols = ['#3b2519', '#432a1c', '#35211a', '#4a2f20', '#3f281b', '#38231a', '#462c1e', '#3d2619'];
    for (let i = 0; i < 8; i++) {
      c.fillStyle = cols[i]; c.fillRect(i * 64, 0, 64, H);
      c.globalAlpha = 0.12; c.strokeStyle = '#000';
      for (let k = 0; k < 7; k++) { c.beginPath(); const x = i * 64 + 6 + k * 8 + Math.random() * 4; c.moveTo(x, 0); c.bezierCurveTo(x + 6, H * 0.3, x - 6, H * 0.6, x + 3, H); c.stroke(); }
      c.globalAlpha = 1; c.fillStyle = '#1a0f0a'; c.fillRect(i * 64, 0, 2, H);
      const cut = (i * 137) % H; c.fillRect(i * 64, cut, 64, 2);
    }
  }, [HALL_W / 2.5, (Z_FRONT - Z_END) / 4]);
  const carpetTex = canvasTex(256, 512, (c, W, H) => {
    c.fillStyle = '#5e0f1f'; c.fillRect(0, 0, W, H);
    c.fillStyle = '#4c0b18';
    for (let y = 0; y < H; y += 64) for (let x = 48; x < W - 48; x += 40) { c.beginPath(); c.moveTo(x + 20, y + 12); c.lineTo(x + 34, y + 32); c.lineTo(x + 20, y + 52); c.lineTo(x + 6, y + 32); c.closePath(); c.fill(); }
    c.fillStyle = '#C9A24A'; c.fillRect(16, 0, 6, H); c.fillRect(W - 22, 0, 6, H);
    c.fillStyle = '#8a6a2a'; c.fillRect(30, 0, 2, H); c.fillRect(W - 32, 0, 2, H);
  }, [1, (Z_FRONT - Z_END - 9) / 3]);

  const M = {
    wall: new THREE.MeshStandardMaterial({ color: 0x22345a, roughness: 0.92, envMapIntensity: 0.22 }),
    wainscot: new THREE.MeshStandardMaterial({ color: 0x172440, roughness: 0.8, envMapIntensity: 0.3 }),
    gold: new THREE.MeshStandardMaterial({ color: 0xd8b062, metalness: 1, roughness: 0.3, envMapIntensity: 1.4 }),
    floor: new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.45, envMapIntensity: 0.45 }),
    carpet: new THREE.MeshStandardMaterial({ map: carpetTex, roughness: 1, envMapIntensity: 0.2 }),
    ceil: new THREE.MeshStandardMaterial({ color: 0x111a2e, roughness: 1, envMapIntensity: 0.15 }),
    mat: new THREE.MeshStandardMaterial({ color: 0xf2eadb, roughness: 0.9, envMapIntensity: 0.5 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x0c1324, roughness: 0.8, envMapIntensity: 0.2 }),
    wood: new THREE.MeshStandardMaterial({ color: 0x5a3622, roughness: 0.5, envMapIntensity: 0.6 }),
    cushion: new THREE.MeshStandardMaterial({ color: 0x7a1428, roughness: 0.85, envMapIntensity: 0.3 }),
    lamp: new THREE.MeshBasicMaterial({ color: 0xfff1c9, toneMapped: false }),
  };
  const glowTex = canvasTex(256, 256, (c, W, H) => {
    const g = c.createRadialGradient(W / 2, H * 0.3, 4, W / 2, H * 0.42, W * 0.55);
    g.addColorStop(0, 'rgba(255,214,150,.65)'); g.addColorStop(0.45, 'rgba(255,190,120,.22)'); g.addColorStop(1, 'rgba(255,180,110,0)');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
  });
  const glowMat = new THREE.MeshBasicMaterial({ map: glowTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });

  // ---------- the hall ----------
  const L = Z_FRONT - Z_END, ZC = (Z_FRONT + Z_END) / 2;
  const clickables = [];
  const floor = plane(HALL_W, L, M.floor); floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, ZC); floor.userData.floor = true; scene.add(floor); clickables.push(floor);
  const carpetLen = L - 9;
  const carpet = plane(2.4, carpetLen, M.carpet); carpet.rotation.x = -Math.PI / 2; carpet.position.set(0, 0.004, Z_FRONT - 1 - carpetLen / 2); carpet.userData.floor = true; scene.add(carpet); clickables.push(carpet);
  for (const sx of [-1, 1]) { const tr = box(0.05, 0.012, carpetLen, M.gold); tr.position.set(sx * 1.225, 0.008, carpet.position.z); scene.add(tr); }

  for (const sx of [-1, 1]) {
    const wall = plane(L, HALL_H, M.wall); wall.rotation.y = -sx * Math.PI / 2; wall.position.set(sx * HALF, HALL_H / 2, ZC); scene.add(wall);
    const wain = plane(L, 1.0, M.wainscot); wain.rotation.y = -sx * Math.PI / 2; wain.position.set(sx * (HALF - 0.005), 0.5, ZC); scene.add(wain);
    const rail = box(0.04, 0.05, L, M.gold); rail.position.set(sx * (HALF - 0.02), 1.0, ZC); scene.add(rail);
    const crown = box(0.1, 0.12, L, M.gold); crown.position.set(sx * (HALF - 0.05), HALL_H - 0.06, ZC); scene.add(crown);
    const base = box(0.03, 0.14, L, M.dark); base.position.set(sx * (HALF - 0.015), 0.07, ZC); scene.add(base);
    const strip = plane(HALF - SKY_HALF, L, M.ceil); strip.rotation.x = Math.PI / 2; strip.position.set(sx * (HALF + SKY_HALF) / 2, HALL_H, ZC); scene.add(strip);
  }
  for (const [z, ry] of [[Z_END, 0], [Z_FRONT, Math.PI]]) {
    const w = plane(HALL_W, HALL_H, M.wall); w.rotation.y = ry; w.position.set(0, HALL_H / 2, z); scene.add(w);
    const wn = plane(HALL_W, 1.0, M.wainscot); wn.rotation.y = ry; wn.position.set(0, 0.5, z + (ry ? -0.005 : 0.005)); scene.add(wn);
    const rl = box(HALL_W, 0.05, 0.04, M.gold); rl.position.set(0, 1.0, z + (ry ? -0.02 : 0.02)); scene.add(rl);
    const cr = box(HALL_W, 0.12, 0.1, M.gold); cr.position.set(0, HALL_H - 0.06, z + (ry ? -0.05 : 0.05)); scene.add(cr);
  }
  // entrance doorway behind the start
  {
    const door = plane(1.9, 3.1, M.dark); door.rotation.y = Math.PI; door.position.set(0, 1.55, Z_FRONT - 0.01); scene.add(door);
    const fr = [[2.2, 0.12, 0, 3.16], [0.12, 3.1, -1.01, 1.55], [0.12, 3.1, 1.01, 1.55]];
    fr.forEach(([w, h, x, y]) => { const b = box(w, h, 0.08, M.gold); b.position.set(x, y, Z_FRONT - 0.04); scene.add(b); });
  }

  // ---------- skylight with stars + fireworks ----------
  const SKW = 128, SKH = 2048;
  const skyBase = document.createElement('canvas'); skyBase.width = SKW; skyBase.height = SKH;
  {
    const c = skyBase.getContext('2d');
    const g = c.createLinearGradient(0, 0, SKW, 0); g.addColorStop(0, '#0a1430'); g.addColorStop(0.5, '#132650'); g.addColorStop(1, '#0a1430');
    c.fillStyle = g; c.fillRect(0, 0, SKW, SKH);
    for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(255,255,255,${rand(0.25, 0.95)})`; const r = Math.random() < 0.1 ? 1.4 : 0.8; c.beginPath(); c.arc(Math.random() * SKW, Math.random() * SKH, r, 0, 6.283); c.fill(); }
  }
  const skyParts = [];
  const twinkles = Array.from({ length: 60 }, () => ({ x: Math.random() * SKW, y: Math.random() * SKH, p: Math.random() * 6.3, s: rand(1, 3) }));
  const skyTex = canvasTex(SKW, SKH, c => c.drawImage(skyBase, 0, 0));
  skyTex.generateMipmaps = false; skyTex.minFilter = THREE.LinearFilter; // updated ~30×/s
  const skyMat = new THREE.MeshBasicMaterial({ map: skyTex, toneMapped: false, fog: false });
  const skylight = plane(SKY_HALF * 2, SKY_LEN, skyMat); skylight.rotation.x = Math.PI / 2; skylight.position.set(0, HALL_H + 0.3, SKY_ZC); scene.add(skylight);
  for (const sx of [-1, 1]) {
    const lip = plane(SKY_LEN, 0.3, M.dark); lip.rotation.y = sx * Math.PI / 2; lip.position.set(-sx * SKY_HALF, HALL_H + 0.15, SKY_ZC); scene.add(lip);
    const rail = box(0.08, 0.08, SKY_LEN, M.gold); rail.position.set(sx * SKY_HALF, HALL_H + 0.02, SKY_ZC); scene.add(rail);
  }
  for (let z = SKY_ZC - SKY_LEN / 2; z <= SKY_ZC + SKY_LEN / 2 + 0.01; z += 2.4) { const m = box(SKY_HALF * 2, 0.05, 0.06, M.gold); m.position.set(0, HALL_H + 0.26, z); scene.add(m); }
  const SKY_FRONT = SKY_ZC + SKY_LEN / 2;
  function skyBurst() {
    const zT = clamp(camera.position.z - rand(3, 13), SKY_ZC - SKY_LEN / 2 + 1, SKY_FRONT - 1);
    const y = (SKY_FRONT - zT) / SKY_LEN * SKH, x = rand(20, SKW - 20);
    const col = ['#FFE08A', '#FFB3C7', '#8CC9C2', '#A9AADB', '#FFD1A6', '#ffffff'][Math.floor(Math.random() * 6)];
    for (let i = 0; i < 70; i++) { const a = Math.random() * 6.283, s = rand(10, 55); skyParts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 0, max: rand(1, 1.8), col }); }
    skyParts.push({ flash: true, x, y, life: 0, max: 0.35 });
  }
  let skyAcc = 0, nextSelfBurst = 2;
  function updateSky(dt, time) {
    skyAcc += dt; if (skyAcc < 1 / 30) return; const sd = skyAcc; skyAcc = 0;
    if (!FX.live()) { nextSelfBurst -= sd; if (nextSelfBurst <= 0) { skyBurst(); nextSelfBurst = rand(2.5, 5.5); } }
    const c = skyTex.userData.c;
    c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.drawImage(skyBase, 0, 0);
    c.fillStyle = '#fff';
    for (const s of twinkles) { c.globalAlpha = 0.3 + 0.7 * Math.abs(Math.sin(time * s.s + s.p)); c.fillRect(s.x, s.y, 2, 2); }
    c.globalCompositeOperation = 'lighter';
    for (let i = skyParts.length - 1; i >= 0; i--) {
      const p = skyParts[i]; p.life += sd;
      if (p.life > p.max) { skyParts.splice(i, 1); continue; }
      const a = 1 - p.life / p.max;
      if (p.flash) { const g = c.createRadialGradient(p.x, p.y, 0, p.x, p.y, 60); g.addColorStop(0, `rgba(255,240,200,${a * 0.8})`); g.addColorStop(1, 'rgba(255,240,200,0)'); c.globalAlpha = 1; c.fillStyle = g; c.fillRect(p.x - 60, p.y - 60, 120, 120); continue; }
      p.vx *= 0.97; p.vy = p.vy * 0.97 + 12 * sd; p.x += p.vx * sd; p.y += p.vy * sd;
      c.globalAlpha = a; c.fillStyle = p.col; c.fillRect(p.x - 1.2, p.y - 1.2, 2.4, 2.4);
    }
    c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
    skyTex.needsUpdate = true;
  }
  FX.onLaunch(fl => { if (active) setTimeout(skyBurst, fl * 1000); });

  // ---------- photos ----------
  const loader = new THREE.TextureLoader();
  const frames = [];
  const plaqueTexs = [];
  function drawPlaque(i) {
    return (c, W, H) => {
      c.fillStyle = '#0f1a2e'; rr(c, 4, 4, W - 8, H - 8, 18); c.fill();
      c.strokeStyle = '#C9A24A'; c.lineWidth = 5; rr(c, 10, 10, W - 20, H - 20, 14); c.stroke();
      c.fillStyle = '#FFE08A'; c.font = '800 50px Poppins, "Hind Siliguri", sans-serif'; c.textBaseline = 'middle'; c.textAlign = 'center';
      c.fillText(num(pad2(i + 1)), 74, H / 2 + 2);
      c.fillStyle = '#C9A24A'; c.fillRect(132, 34, 3, H - 68);
      const p = photos[i], title = p[lang()] || p.en;
      let fs = 40; c.font = `600 ${fs}px Poppins, "Hind Siliguri", sans-serif`;
      while (c.measureText(title).width > W - 180 && fs > 22) { fs -= 2; c.font = `600 ${fs}px Poppins, "Hind Siliguri", sans-serif`; }
      c.textAlign = 'left'; c.fillStyle = '#ffffff';
      c.fillText(title, 156, p.note ? H / 2 - 16 : H / 2 + 3);
      if (p.note) { c.fillStyle = '#8CC9C2'; c.font = '600 28px Poppins, "Hind Siliguri", sans-serif'; c.fillText(num(p.note), 156, H / 2 + 30); }
    };
  }
  const scriptTex = canvasTex(1024, 256, (c, W, H) => {
    c.font = '140px "Great Vibes", cursive'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.shadowColor = 'rgba(255,214,120,.9)'; c.shadowBlur = 24; c.fillStyle = '#FFE08A';
    c.fillText('where it all began', W / 2, H / 2 + 6);
  });

  photos.forEach((p, i) => {
    const side = i % 2 === 0 ? -1 : 1, z = FIRST_Z - i * SPACING, special = i === 0;
    const g = new THREE.Group();
    g.position.set(side * (HALF - 0.01), PHOTO_Y + (special ? 0.1 : 0), z);
    g.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2;
    scene.add(g);
    // normal points out of the wall; "along" = the frame's local +x in world space
    const normal = new THREE.Vector3(-side, 0, 0), along = new THREE.Vector3(0, 0, side < 0 ? -1 : 1);
    frames.push({ i, side, z, g, special, normal, along, w: 1.2, h: 1.6, center: new THREE.Vector3(), spot: new THREE.Vector3(), honuSpot: new THREE.Vector3(), tex: null });
  });
  function buildFrame(f, tex) {
    const a = tex ? tex.image.width / tex.image.height : 0.75;
    let maxW = 1.35, maxH = 1.75; if (a >= 1) { maxW = 2.2; maxH = 1.6; }
    let w = maxW, h = w / a; if (h > maxH) { h = maxH; w = h * a; }
    if (f.special) { w *= 1.25; h *= 1.25; }
    f.w = w; f.h = h; f.tex = tex;
    const g = f.g, mb = 0.07, ft = f.special ? 0.1 : 0.075, dep = 0.075;
    const outW = w + mb * 2 + ft * 2, outH = h + mb * 2 + ft * 2;
    const glow = plane(outW + 1.6, outH + 1.9, glowMat); glow.position.set(0, 0.32, 0.006); g.add(glow);
    const mat = plane(w + mb * 2, h + mb * 2, M.mat); mat.position.z = 0.03; g.add(mat);
    const photo = plane(w, h, new THREE.MeshBasicMaterial({ map: tex, color: tex ? 0xffffff : 0x445566, toneMapped: false }));
    photo.position.z = 0.04; g.add(photo);
    const bars = [
      [outW, ft, 0, h / 2 + mb + ft / 2], [outW, ft, 0, -(h / 2 + mb + ft / 2)],
      [ft, h + mb * 2, -(w / 2 + mb + ft / 2), 0], [ft, h + mb * 2, w / 2 + mb + ft / 2, 0],
    ].map(([bw, bh, x, y]) => { const b = box(bw, bh, dep, M.gold); b.position.set(x, y, dep / 2); g.add(b); return b; });
    // picture light
    const lampLen = Math.min(0.9, w * 0.62);
    const arm = box(0.03, 0.03, 0.2, M.gold); arm.position.set(0, outH / 2 + 0.16, 0.1); g.add(arm);
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, lampLen, 14), M.gold); bar.rotation.z = Math.PI / 2; bar.position.set(0, outH / 2 + 0.16, 0.2); g.add(bar);
    const bulb = box(lampLen * 0.9, 0.012, 0.03, M.lamp); bulb.position.set(0, outH / 2 + 0.13, 0.21); g.add(bulb);
    // plaque
    const pt = canvasTex(512, 170, drawPlaque(f.i)); plaqueTexs.push(pt);
    const plaque = plane(0.66, 0.22, new THREE.MeshBasicMaterial({ map: pt, toneMapped: false }));
    plaque.position.set(0, -(outH / 2 + 0.24), 0.02); g.add(plaque);
    if (f.special) {
      const s = plane(2.2, 0.55, new THREE.MeshBasicMaterial({ map: scriptTex, transparent: true, depthWrite: false, toneMapped: false }));
      s.position.set(0, outH / 2 + 0.6, 0.03); g.add(s);
    }
    [photo, mat, plaque, ...bars].forEach(m => { m.userData.photo = f.i; clickables.push(m); });
    g.updateMatrixWorld(true);
    f.center.copy(g.localToWorld(new THREE.Vector3(0, 0, 0.04)));
    // they stand close to the wall, one on each side, so the camera sees the photo between them
    const stand = f.special ? 1.3 : 1.15, side = Math.max(0.95, w / 2 + 0.3);
    f.spot.copy(f.center).addScaledVector(f.normal, stand).addScaledVector(f.along, -side).setY(0);
    f.honuSpot.copy(f.center).addScaledVector(f.normal, stand).addScaledVector(f.along, side + 0.05).setY(0);
  }
  await Promise.race([
    Promise.all(frames.map((f, i) => new Promise(res => {
      loader.load(photos[i].thumb, tex => { tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = maxAniso; buildFrame(f, tex); res(); },
        undefined, () => { buildFrame(f, null); res(); });
    }))),
    new Promise(r => setTimeout(r, 12000)),
  ]);

  // ---------- entrance sign ----------
  const signTex = canvasTex(768, 1024, (c, W, H) => {
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1B2D4A'); g.addColorStop(1, '#101C31');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.strokeStyle = '#C9A24A'; c.lineWidth = 10; c.strokeRect(22, 22, W - 44, H - 44);
    c.lineWidth = 3; c.strokeRect(42, 42, W - 84, H - 84);
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.shadowColor = 'rgba(255,214,120,.7)'; c.shadowBlur = 20;
    c.fillStyle = '#FFE08A'; c.font = '150px "Great Vibes", cursive'; c.fillText('Our Museum', W / 2, 220);
    c.shadowBlur = 0;
    c.fillStyle = '#C9A24A'; c.fillRect(W / 2 - 120, 318, 240, 3);
    c.beginPath(); c.arc(W / 2, 320, 9, 0, 6.283); c.fill();
    c.fillStyle = '#D7E6EE'; c.font = '600 44px Poppins, "Hind Siliguri", sans-serif';
    let y = 420;
    for (const ln of wrapText(c, t('sign_sub'), W - 160)) { c.fillText(ln, W / 2, y); y += 66; }
    y += 34; c.fillStyle = '#FFB3C7'; c.font = '600 42px Poppins, "Hind Siliguri", sans-serif';
    for (const ln of wrapText(c, t('sign_only'), W - 160)) { c.fillText(ln, W / 2, y); y += 62; }
    c.shadowColor = 'rgba(255,214,120,.6)'; c.shadowBlur = 16;
    c.fillStyle = '#FFE08A'; c.font = '104px "Great Vibes", cursive'; c.fillText('Love, Honu', W / 2, H - 150);
  });
  const sign = new THREE.Group();
  {
    const board = plane(1.25, 1.66, new THREE.MeshBasicMaterial({ map: signTex, toneMapped: false })); board.position.set(0, 1.55, 0.03); sign.add(board);
    const back = box(1.34, 1.76, 0.05, M.gold); back.position.set(0, 1.55, 0); sign.add(back);
    for (const sx of [-1, 1]) { const leg = box(0.05, 0.75, 0.05, M.gold); leg.position.set(sx * 0.5, 0.36, -0.08); leg.rotation.x = 0.12; sign.add(leg); }
    const sg = plane(2.2, 2.6, glowMat); sg.position.set(0, 1.7, -0.05); sign.add(sg);
    sign.position.set(2.45, 0, 1.4); sign.rotation.y = -0.62;
    scene.add(sign);
  }

  // ---------- big screen at the end ----------
  // Two layered "slides" (blurred fill + the photo) that crossfade by opacity.
  // They reuse the photo textures already on the GPU, so nothing is re-uploaded per frame.
  const shows = frames.filter(f => f.tex);
  shows.forEach(f => {
    const cv = document.createElement('canvas'); cv.width = 24; cv.height = 14;
    const c = cv.getContext('2d'), img = f.tex.image, ia = img.width / img.height;
    let cw = 24, ch = 24 / ia; if (ch < 14) { ch = 14; cw = 14 * ia; }
    c.drawImage(img, (24 - cw) / 2, (14 - ch) / 2, cw, ch);
    const bt = new THREE.CanvasTexture(cv);
    bt.colorSpace = THREE.SRGBColorSpace; bt.generateMipmaps = false; bt.minFilter = bt.magFilter = THREE.LinearFilter;
    f.blurTex = bt;
  });
  let scrIdx = 0, scrT = 0, scrFade = 1, scrTop = 1;
  const slides = [];
  function setSlide(s, f) {
    s.bg.material.map = f.blurTex; s.fg.material.map = f.tex;
    const a = f.tex.image.width / f.tex.image.height;
    let w = SCR.w, h = w / a; if (h > SCR.h) { h = SCR.h; w = h * a; }
    s.fg.scale.set(w, h, 1);
  }
  function layer(s, top) { // the incoming slide draws above the outgoing one
    s.bg.renderOrder = top ? 3 : 1; s.fg.renderOrder = top ? 4 : 2;
    s.bg.position.z = top ? 0.064 : 0.06; s.fg.position.z = top ? 0.066 : 0.062;
  }
  function updateScreen(dt) {
    if (shows.length < 2) return;
    scrT += dt;
    if (scrT > 3.6) {
      scrT = 0; scrIdx = (scrIdx + 1) % shows.length; scrFade = 0;
      scrTop = 1 - scrTop;
      const s = slides[scrTop];
      setSlide(s, shows[scrIdx]); s.bg.material.opacity = s.fg.material.opacity = 0;
      layer(s, true); layer(slides[1 - scrTop], false);
    }
    if (scrFade < 1) {
      scrFade = Math.min(1, scrFade + dt / 0.9);
      const s = slides[scrTop]; s.bg.material.opacity = s.fg.material.opacity = scrFade;
    }
  }
  {
    const g = new THREE.Group(); g.position.set(0, SCR.y, Z_END + 0.02); scene.add(g);
    for (let k = 0; k < 2; k++) {
      const mk = (color) => new THREE.MeshBasicMaterial({ color, transparent: true, opacity: k === 1 ? 1 : 0, toneMapped: false, depthWrite: false });
      const s = { bg: plane(SCR.w, SCR.h, mk(0x8a93a6)), fg: plane(1, 1, mk(0xffffff)) };
      g.add(s.bg, s.fg); slides.push(s);
      if (shows.length) setSlide(s, shows[0]);
      layer(s, k === 1);
    }
    const back = box(SCR.w + 0.3, SCR.h + 0.3, 0.06, M.dark); back.position.z = 0.03; g.add(back);
    const ft = 0.12;
    [[SCR.w + ft * 2 + 0.3, ft, 0, SCR.h / 2 + 0.15 + ft / 2], [SCR.w + ft * 2 + 0.3, ft, 0, -(SCR.h / 2 + 0.15 + ft / 2)], [ft, SCR.h + 0.3, -(SCR.w / 2 + 0.15 + ft / 2), 0], [ft, SCR.h + 0.3, SCR.w / 2 + 0.15 + ft / 2, 0]]
      .forEach(([w, h, x, y]) => { const b = box(w, h, 0.1, M.gold); b.position.set(x, y, 0.07); g.add(b); });
    const halo = plane(SCR.w + 3, SCR.h + 2.6, glowMat); halo.position.set(0, 0.2, 0.01); g.add(halo);
  }

  // ---------- bench + balloons ----------
  {
    const seat = box(2.8, 0.1, 0.6, M.wood); seat.position.set(0, 0.45, BENCH_Z); scene.add(seat);
    const cush = box(2.62, 0.07, 0.5, M.cushion); cush.position.set(0, 0.535, BENCH_Z); scene.add(cush);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const leg = box(0.06, 0.42, 0.06, M.gold); leg.position.set(sx * 1.28, 0.2, BENCH_Z + sz * 0.22); scene.add(leg); }
    for (const sx of [-1, 1]) { const rail = box(0.05, 0.05, 0.5, M.gold); rail.position.set(sx * 1.28, 0.12, BENCH_Z); scene.add(rail); }
    [seat, cush].forEach(m => { m.userData.bench = true; clickables.push(m); });
  }
  const balloons = [];
  const BCOLS = [0xff8fb1, 0xffe08a, 0x8cc9c2, 0xa9aadb, 0xe2546b, 0xffd1a6, 0xffb3c7];
  const balloonGeo = new THREE.SphereGeometry(0.2, 22, 16);
  for (const sx of [-1, 1]) {
    const weight = box(0.12, 0.08, 0.12, M.gold); weight.position.set(sx * 1.95, 0.04, BENCH_Z); scene.add(weight);
    for (let k = 0; k < 4; k++) {
      const g = new THREE.Group();
      const col = BCOLS[(k + (sx > 0 ? 3 : 0)) % BCOLS.length];
      const b = new THREE.Mesh(balloonGeo, new THREE.MeshStandardMaterial({ color: col, roughness: 0.3, metalness: 0.05, envMapIntensity: 0.9, emissive: col, emissiveIntensity: 0.12 }));
      b.scale.set(1, 1.18, 1); g.add(b);
      const knot = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.05, 8), b.material); knot.position.y = -0.25; knot.rotation.x = Math.PI; g.add(knot);
      const top = new THREE.Vector3(rand(-0.25, 0.25) + sx * 1.95, 1.65 + k * 0.22 + rand(-0.05, 0.05), BENCH_Z + rand(-0.25, 0.25));
      g.position.copy(top); scene.add(g);
      const geo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, -0.27, 0), new THREE.Vector3(sx * 1.95 - top.x, 0.08 - top.y, BENCH_Z - top.z)]);
      g.add(new THREE.Line(geo, new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55 })));
      balloons.push({ g, base: top.y, ph: Math.random() * 6.3 });
    }
  }

  // ---------- avatars ----------
  const capsule = (r, len, mat) => new THREE.Mesh(new THREE.CapsuleGeometry(r, Math.max(0.01, len), 5, 12), mat);
  function makeAvatar(kind) {
    const isM = kind === 'monu';
    const std = (color, rough = 0.7) => new THREE.MeshStandardMaterial({ color, roughness: rough, envMapIntensity: 0.55 });
    const skin = std(isM ? 0xE8B892 : 0xC68D66, 0.6), hair = std(0x17100e, 0.5);
    const top = std(isM ? 0xB3122E : 0x22365C), bottom = std(isM ? 0xF3E5D2 : 0x2A3145, 0.8), shoe = std(isM ? 0x8E2C3B : 0x18181c, 0.55);
    const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
    const hipY = isM ? 0.86 : 0.92, thL = isM ? 0.4 : 0.43, shL = isM ? 0.42 : 0.45;
    const legs = [];
    for (const sx of [-1, 1]) {
      const hip = new THREE.Group(); hip.position.set(sx * (isM ? 0.085 : 0.1), hipY, 0); body.add(hip);
      const th = capsule(isM ? 0.07 : 0.078, thL - 0.12, bottom); th.position.y = -thL / 2; hip.add(th);
      const knee = new THREE.Group(); knee.position.y = -thL; hip.add(knee);
      const sh = capsule(isM ? 0.058 : 0.066, shL - 0.1, bottom); sh.position.y = -shL / 2; knee.add(sh);
      const foot = box(0.09, 0.06, 0.2, shoe); foot.position.set(0, -shL + 0.01, 0.045); knee.add(foot);
      legs.push({ hip, knee });
    }
    if (isM) {
      const kurti = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.27, 0.72, 22), top); kurti.position.y = hipY + 0.02; body.add(kurti);
      const chest = capsule(0.15, 0.14, top); chest.scale.set(1, 1, 0.78); chest.position.y = 1.27; body.add(chest);
      const trim = new THREE.Mesh(new THREE.CylinderGeometry(0.272, 0.272, 0.04, 22, 1, true), std(0xD8B062, 0.4)); trim.position.y = hipY - 0.32; body.add(trim);
      const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.03, 8, 20, Math.PI), std(0xFFD36B, 0.6)); scarf.position.set(0, 1.35, 0.02); scarf.rotation.set(-1.2, 0, Math.PI); body.add(scarf);
    } else {
      const shirt = capsule(0.18, 0.36, top); shirt.scale.set(1, 1, 0.72); shirt.position.y = 1.22; body.add(shirt);
      const collar = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.018, 6, 16), std(0x1a2a48)); collar.rotation.x = Math.PI / 2; collar.position.y = 1.56; body.add(collar);
    }
    const neckY = isM ? 1.42 : 1.6, headR = isM ? 0.125 : 0.13, headY = isM ? 1.53 : 1.71;
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.1, 10), skin); neck.position.y = neckY; body.add(neck);
    const headG = new THREE.Group(); headG.position.y = neckY; body.add(headG);
    const head = new THREE.Mesh(new THREE.SphereGeometry(headR, 24, 18), skin); head.position.y = headY - neckY; headG.add(head);
    const eyeM = new THREE.MeshBasicMaterial({ color: 0x1a1a1a });
    for (const sx of [-1, 1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.016, 8, 6), eyeM); e.position.set(sx * 0.045, headY - neckY + 0.008, headR * 0.92); headG.add(e); }
    if (isM) {
      const hTop = new THREE.Mesh(new THREE.SphereGeometry(0.135, 24, 18), hair); hTop.position.set(0, headY - neckY + 0.025, -0.03); headG.add(hTop);
      const long = capsule(0.105, 0.52, hair); long.scale.set(1.32, 1, 0.45); long.position.set(0, 1.18 - neckY, -0.1); headG.add(long);
      const bindi = new THREE.Mesh(new THREE.SphereGeometry(0.008, 6, 4), new THREE.MeshBasicMaterial({ color: 0xc8102e })); bindi.position.set(0, headY - neckY + 0.05, headR * 0.97); headG.add(bindi);
    } else {
      const hTop = new THREE.Mesh(new THREE.SphereGeometry(0.138, 24, 18), hair); hTop.scale.set(1, 0.8, 1); hTop.position.set(0, headY - neckY + 0.045, -0.02); headG.add(hTop);
    }
    const arms = [];
    for (const sx of [-1, 1]) {
      const s = new THREE.Group(); s.position.set(sx * (isM ? 0.2 : 0.235), isM ? 1.34 : 1.5, 0); s.rotation.z = sx * 0.09; body.add(s);
      const up = capsule(isM ? 0.046 : 0.056, 0.2, top); up.position.y = -0.15; s.add(up);
      const fo = capsule(isM ? 0.04 : 0.05, 0.18, isM ? skin : top); fo.position.y = -0.4; s.add(fo);
      const hand = new THREE.Mesh(new THREE.SphereGeometry(isM ? 0.045 : 0.052, 12, 10), skin); hand.position.y = -0.54; s.add(hand);
      if (isM && sx === -1) {
        const rose = new THREE.Group(); rose.position.set(0, -0.55, 0.04); rose.rotation.x = -1.1;
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.26, 6), std(0x2f7a3e)); stem.position.y = 0.1; rose.add(stem);
        const bloom = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 10), std(0xC8102E, 0.5)); bloom.scale.set(1, 0.85, 1); bloom.position.y = 0.24; rose.add(bloom);
        const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 6), std(0x3e9b5b)); leaf.scale.set(1, 0.3, 1.8); leaf.position.set(0.02, 0.12, 0); rose.add(leaf);
        s.add(rose);
      }
      arms.push(s);
    }
    scene.add(root);
    return { kind, root, body, legs, arms, headG, headY, pos: root.position, heading: Math.PI, phase: 0, walk: 0, sit: 0, sitTarget: 0, sitDrop: isM ? 0.3 : 0.36, moving: false, speed: 0, target: null, onArrive: null, scripted: false };
  }
  const monu = makeAvatar('monu'), honu = makeAvatar('honu');

  function pose(av, dt) {
    av.walk += ((av.moving ? 1 : 0) - av.walk) * Math.min(1, dt * 8);
    av.sit += clamp(av.sitTarget - av.sit, -dt / 0.85, dt / 0.85);
    if (av.moving) av.phase += dt * av.speed * 4.6;
    const w = av.walk, s = av.sit, ph = av.phase;
    av.legs.forEach((L, k) => {
      const sg = k ? 1 : -1, sw = Math.sin(ph) * sg;
      L.hip.rotation.x = sw * 0.55 * w * (1 - s) - Math.PI / 2 * 0.96 * s;
      L.knee.rotation.x = Math.max(0, sw) * 0.7 * w * (1 - s) + Math.PI / 2 * 0.96 * s;
    });
    av.arms.forEach((A, k) => { const sg = k ? -1 : 1; A.rotation.x = Math.sin(ph) * sg * 0.5 * w * (1 - s) - 0.6 * s; });
    av.body.position.y = Math.abs(Math.sin(ph)) * 0.03 * w - av.sitDrop * s;
    av.headG.rotation.z = (av.kind === 'monu' ? 0.2 : -0.12) * s;
    av.root.rotation.y = av.heading;
  }
  let lastStepSign = 0;
  function stepTo(av, target, speed, dt) {
    const dx = target.x - av.pos.x, dz = target.z - av.pos.z, d = Math.hypot(dx, dz);
    if (d < 0.04) { av.moving = false; return true; }
    const s = Math.min(d, speed * dt);
    av.pos.x += dx / d * s; av.pos.z += dz / d * s;
    av.heading = lerpAngle(av.heading, Math.atan2(dx, dz), Math.min(1, dt * 10));
    av.moving = true; av.speed = speed;
    return false;
  }
  function clampWalk(v) {
    v.x = clamp(v.x, WALK.x0, WALK.x1); v.z = clamp(v.z, WALK.z0, WALK.z1);
    if (Math.abs(v.x) < 1.55 && Math.abs(v.z - BENCH_Z) < 0.42) v.z = v.z > BENCH_Z ? BENCH_Z + 0.42 : BENCH_Z - 0.42;
    const sd = Math.hypot(v.x - sign.position.x, v.z - sign.position.z);
    if (sd < 0.75) { v.x = sign.position.x + (v.x - sign.position.x) / (sd || 1) * 0.75; v.z = sign.position.z + (v.z - sign.position.z) / (sd || 1) * 0.75; }
    return v;
  }

  // ---------- state ----------
  const seen = new Set();
  const camPos = new THREE.Vector3(0, 2, 6.5), camLook = new THREE.Vector3(0, 1.5, -6);
  const dPos = new THREE.Vector3(), dLook = new THREE.Vector3();
  const keys = { f: false, b: false, l: false, r: false };

  function placeAvatars() {
    monu.pos.copy(START); monu.heading = Math.PI; monu.sit = monu.sitTarget = 0; monu.target = null; monu.moving = false;
    honu.pos.set(START.x + 0.75, 0, START.z + 0.25); honu.heading = Math.PI; honu.sit = honu.sitTarget = 0; honu.target = null; honu.scripted = false; honu.moving = false;
  }
  placeAvatars();

  // ---------- UI ----------
  function updateSeen() { ui.seen.textContent = t('m_seen', { n: num(seen.size), total: num(photos.length) }); }
  function renderCard() {
    if (viewIdx < 0) return;
    const p = photos[viewIdx];
    ui.count.textContent = `${num(viewIdx + 1)} / ${num(photos.length)}`;
    ui.title.textContent = p[lang()] || p.en;
    ui.note.textContent = p.note ? num(p.note) : '';
    ui.prev.disabled = viewIdx === 0;
    ui.next.textContent = viewIdx === photos.length - 1 ? t('m_bench') : t('m_next');
  }
  function showView(i) {
    mode = 'view'; viewIdx = i;
    ui.view.hidden = false; renderCard();
    ui.hint.hidden = true;
    if (!seen.has(i)) { seen.add(i); FX.ting(); updateSeen(); }
  }
  function closeView() { if (mode === 'view') mode = 'follow'; ui.view.hidden = true; viewIdx = -1; }
  function walkMonu(target, onArrive, honuTarget) {
    monu.target = clampWalk(target.clone().setY(0)); monu.onArrive = onArrive || null;
    monu.faceTo = null; honu.faceTo = null;
    if (honuTarget) { honu.target = clampWalk(honuTarget.clone().setY(0)); honu.scripted = true; } else honu.scripted = false;
    mode = 'walk';
  }
  function goToPhoto(i) {
    const f = frames[i]; if (!f) return;
    ui.view.hidden = true; viewIdx = -1;
    walkMonu(f.spot, () => {
      // both turn to look at the photo
      monu.faceTo = Math.atan2(f.center.x - f.spot.x, f.center.z - f.spot.z);
      honu.faceTo = Math.atan2(f.center.x - f.honuSpot.x, f.center.z - f.honuSpot.z);
      showView(i);
    }, f.honuSpot);
  }
  function goBench() {
    closeView();
    walkMonu(new THREE.Vector3(-0.45, 0, BENCH_Z + 1.3), () => { mode = 'follow'; }, new THREE.Vector3(0.45, 0, BENCH_Z + 1.4));
  }
  function nearBench() { return Math.hypot(monu.pos.x, monu.pos.z - BENCH_Z) < 3.2; }
  function sitDown() {
    if (mode === 'sitting' || mode === 'sit') return;
    closeView(); ui.sit.hidden = true; ui.hint.hidden = true;
    mode = 'sitting';
    const mSeat = new THREE.Vector3(-0.4, 0, BENCH_Z + 0.5), hSeat = new THREE.Vector3(0.4, 0, BENCH_Z + 0.5);
    monu.target = mSeat; honu.target = hSeat; honu.scripted = true; monu.faceTo = null; honu.faceTo = null;
    monu.onArrive = null;
    const check = () => {
      if (mode !== 'sitting') return;
      if (!monu.target && !honu.target) {
        monu.faceTo = Math.PI; honu.faceTo = Math.PI; // turn to face the big screen
        monu.sitTarget = 1; honu.sitTarget = 1;
        mode = 'sit';
        sitTimers.push(setTimeout(() => { if (mode === 'sit') ui.bubble.hidden = false; }, 1200));
        sitTimers.push(setTimeout(() => { if (mode === 'sit') ui.end.hidden = false; }, 5200));
      } else sitTimers.push(setTimeout(check, 100));
    };
    check();
  }
  function standUp() {
    sitTimers.forEach(clearTimeout); sitTimers = [];
    ui.bubble.hidden = true; ui.end.hidden = true;
    monu.sitTarget = 0; honu.sitTarget = 0; monu.faceTo = null; honu.faceTo = null;
    mode = 'follow'; honu.scripted = false;
    yaw = 0; pitch = 0.26;
  }
  ui.prev.onclick = () => { if (viewIdx > 0) goToPhoto(viewIdx - 1); };
  ui.next.onclick = () => { if (viewIdx < 0) return; if (viewIdx < photos.length - 1) goToPhoto(viewIdx + 1); else goBench(); };
  ui.big.onclick = () => { if (viewIdx < 0) return; ui.lbImg.src = photos[viewIdx].file; ui.lbImg.alt = photos[viewIdx][lang()] || ''; ui.lb.hidden = false; };
  ui.close.onclick = () => closeView();
  ui.sit.onclick = () => sitDown();
  ui.stand.onclick = () => standUp();
  ui.onward.onclick = () => onExit();
  onLang(() => {
    plaqueTexs.forEach(redraw); redraw(signTex);
    updateSeen(); renderCard();
  });

  // ---------- input ----------
  const el = renderer.domElement;
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.16, 0.22, 32), new THREE.MeshBasicMaterial({ color: 0xffe08a, transparent: true, opacity: 0, depthWrite: false, toneMapped: false }));
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.012; scene.add(ring);
  let ringT = 1;
  function tap(x, y) {
    if (!input || mode === 'sitting' || mode === 'sit') return;
    const r = el.getBoundingClientRect();
    ndc.set((x - r.left) / r.width * 2 - 1, -(y - r.top) / r.height * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(clickables, false)[0];
    if (!hit) return;
    ui.hint.hidden = true;
    const o = hit.object;
    if (o.userData.photo != null) goToPhoto(o.userData.photo);
    else if (o.userData.bench) goBench();
    else if (o.userData.floor) {
      closeView();
      walkMonu(hit.point, () => { mode = 'follow'; });
      ring.position.set(monu.target.x, 0.012, monu.target.z); ringT = 0;
    }
  }
  let down = null;
  el.addEventListener('pointerdown', e => {
    if (!input) return;
    down = { x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, t: performance.now(), id: e.pointerId, moved: false };
    try { el.setPointerCapture(e.pointerId); } catch (_) {}
  });
  el.addEventListener('pointermove', e => {
    if (!down || e.pointerId !== down.id) return;
    const dx = e.clientX - down.lx, dy = e.clientY - down.ly; down.lx = e.clientX; down.ly = e.clientY;
    if (!down.moved && Math.hypot(e.clientX - down.x, e.clientY - down.y) > 8) { down.moved = true; if (mode === 'view') closeView(); ui.hint.hidden = true; }
    if (down.moved && mode !== 'sit' && mode !== 'sitting') { yaw -= dx * 0.0065; pitch = clamp(pitch + dy * 0.004, 0.02, 0.85); lastDrag = performance.now(); }
  });
  const up = e => { if (!down || e.pointerId !== down.id) return; const d = down; down = null; if (!d.moved && performance.now() - d.t < 650) tap(e.clientX, e.clientY); };
  el.addEventListener('pointerup', up);
  el.addEventListener('pointercancel', () => { down = null; });
  const keyMap = { KeyW: 'f', ArrowUp: 'f', KeyS: 'b', ArrowDown: 'b', KeyA: 'l', ArrowLeft: 'l', KeyD: 'r', ArrowRight: 'r' };
  addEventListener('keydown', e => {
    if (!active || !input) return;
    const k = keyMap[e.code]; if (!k) return;
    if (mode === 'sit' || mode === 'sitting') return;
    keys[k] = true; e.preventDefault();
  });
  addEventListener('keyup', e => { const k = keyMap[e.code]; if (k) keys[k] = false; });
  addEventListener('blur', () => { keys.f = keys.b = keys.l = keys.r = false; });

  // ---------- resize ----------
  function resize() {
    const w = mount.clientWidth || innerWidth, h = mount.clientHeight || innerHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  addEventListener('resize', resize);

  // ---------- main loop ----------
  const tmp = new THREE.Vector3();
  function update(dt) {
    time += dt;
    // keyboard
    const kbMove = keys.f || keys.b, kbTurn = keys.l || keys.r;
    if (kbTurn) { yaw += (keys.l ? 1 : -1) * 1.9 * dt; lastDrag = performance.now(); }
    if (kbMove && (mode !== 'sit' && mode !== 'sitting')) {
      if (mode === 'view') closeView();
      monu.target = null; monu.faceTo = null; honu.faceTo = null; honu.scripted = false; mode = 'follow';
      const dir = keys.f ? 1 : -1;
      const fx = -Math.sin(yaw) * dir, fz = -Math.cos(yaw) * dir;
      tmp.set(monu.pos.x + fx * 2.3 * dt, 0, monu.pos.z + fz * 2.3 * dt); clampWalk(tmp);
      monu.pos.x = tmp.x; monu.pos.z = tmp.z;
      monu.heading = lerpAngle(monu.heading, Math.atan2(fx, fz), Math.min(1, dt * 10));
      monu.moving = true; monu.speed = 2.3;
    } else if (monu.target) {
      const far = Math.hypot(monu.target.x - monu.pos.x, monu.target.z - monu.pos.z);
      if (stepTo(monu, monu.target, 2.1, dt)) {
        monu.target = null; const cb = monu.onArrive; monu.onArrive = null; if (cb) cb();
      } else if (far > 1 && performance.now() - lastDrag > 2200 && mode === 'walk') {
        yaw = lerpAngle(yaw, monu.heading + Math.PI, Math.min(1, dt * 1.6));
      }
    } else monu.moving = false;
    // footsteps
    if (monu.moving) { const sg = Math.sign(Math.sin(monu.phase)); if (sg !== lastStepSign) { lastStepSign = sg; FX.step(); } }
    // Honu
    if (honu.scripted && honu.target) {
      if (stepTo(honu, honu.target, 2.4, dt)) honu.target = null;
    } else if (!honu.scripted && mode !== 'sit' && mode !== 'sitting') {
      const h = monu.heading;
      tmp.set(monu.pos.x - Math.cos(h) * 0.72 - Math.sin(h) * 0.25, 0, monu.pos.z + Math.sin(h) * 0.72 - Math.cos(h) * 0.25);
      clampWalk(tmp);
      const d = Math.hypot(tmp.x - honu.pos.x, tmp.z - honu.pos.z);
      if (d > 0.15) stepTo(honu, tmp, Math.min(2.8, 0.9 + d * 2), dt);
      else { honu.moving = false; honu.heading = lerpAngle(honu.heading, monu.heading, Math.min(1, dt * 4)); }
    } else if (!honu.target) honu.moving = false;
    for (const av of [monu, honu]) if (av.faceTo != null && !av.target && !av.moving) av.heading = lerpAngle(av.heading, av.faceTo, Math.min(1, dt * 7));
    // keep them apart
    const sep = Math.hypot(honu.pos.x - monu.pos.x, honu.pos.z - monu.pos.z);
    if (sep < 0.45 && sep > 0.0001 && mode !== 'sit') { const k = (0.45 - sep) / sep; honu.pos.x += (honu.pos.x - monu.pos.x) * k; honu.pos.z += (honu.pos.z - monu.pos.z) * k; }
    // sitting: slide onto the seat
    for (const av of [monu, honu]) {
      if (av.sitTarget > 0 || av.sit > 0.001) { av.pos.z = BENCH_Z + 0.5 - 0.48 * av.sit; }
      pose(av, dt);
    }
    // bench button
    ui.sit.hidden = !(input && (mode === 'follow' || mode === 'walk') && !monu.target && nearBench());
    // camera
    const narrow = camera.aspect < 0.8;
    if (mode === 'intro') {
      dPos.set(Math.sin(time * 0.15) * 1.2, 2.1, 6.2); dLook.set(0, 1.7, -8);
    } else if (mode === 'view' && viewIdx >= 0) {
      const f = frames[viewIdx];
      const k = ui.view.hidden ? 0 : clamp((ui.view.offsetHeight + 26) / (mount.clientHeight || innerHeight), 0, 0.45);
      const tanH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      const needH = (f.h + 0.55) / 2 / (tanH * (1 - k)), needW = (f.w + 0.6) / 2 / (tanH * camera.aspect);
      const dist = clamp(Math.max(needH, needW), 1.6, 7.4);
      dPos.copy(f.center).addScaledVector(f.normal, dist); dPos.y += 0.1;
      dLook.copy(f.center); dLook.y -= k * tanH * dist;
    } else if (mode === 'sit' || (mode === 'sitting' && !monu.target && !honu.target)) {
      const back = narrow ? 4.8 : 3.4;
      dPos.set(0, 1.75, BENCH_Z + back); dLook.set(0, 1.85, Z_END);
    } else {
      const D = narrow ? 4.3 : 3.5;
      tmp.set(monu.pos.x, 1.3, monu.pos.z);
      dPos.set(tmp.x + Math.sin(yaw) * Math.cos(pitch) * D, tmp.y + Math.sin(pitch) * D + 0.2, tmp.z + Math.cos(yaw) * Math.cos(pitch) * D);
      dLook.copy(tmp).add(new THREE.Vector3(0, 0.15, 0));
    }
    const ease = 1 - Math.exp(-dt * (mode === 'view' ? 3.2 : 5));
    camPos.lerp(dPos, ease); camLook.lerp(dLook, ease);
    camPos.x = clamp(camPos.x, -HALF + 0.2, HALF - 0.2); camPos.y = clamp(camPos.y, 0.5, HALL_H - 0.2); camPos.z = clamp(camPos.z, Z_END + 0.3, Z_FRONT - 0.25);
    camera.position.copy(camPos); camera.lookAt(camLook);
    // bubble follows Honu's head
    if (!ui.bubble.hidden) {
      honu.headG.getWorldPosition(tmp); tmp.y += 0.5; tmp.project(camera);
      const w = mount.clientWidth, h = mount.clientHeight;
      ui.bubble.style.left = ((tmp.x + 1) / 2 * w) + 'px'; ui.bubble.style.top = ((1 - tmp.y) / 2 * h) + 'px';
    }
    // ambience
    balloons.forEach(b => { b.g.position.y = b.base + Math.sin(time * 1.3 + b.ph) * 0.05; b.g.rotation.z = Math.sin(time * 0.9 + b.ph) * 0.06; });
    if (ringT < 1) { ringT = Math.min(1, ringT + dt * 1.4); ring.material.opacity = (1 - ringT) * 0.9; ring.scale.setScalar(1 + ringT * 1.2); }
    updateSky(dt, time);
    updateScreen(dt);
  }
  function loop(now) {
    if (!active) return;
    raf = requestAnimationFrame(loop);
    const dt = Math.max(0, Math.min(0.1, (now - last) / 1000)); last = now;
    update(dt);
    renderer.render(scene, camera);
  }

  resize();
  updateSeen();
  return {
    start() { if (active) return; active = true; resize(); last = performance.now(); raf = requestAnimationFrame(loop); },
    stop() { active = false; cancelAnimationFrame(raf); keys.f = keys.b = keys.l = keys.r = false; },
    begin() {
      input = true; mode = 'follow'; yaw = 0; pitch = 0.26;
      ui.seen.hidden = false; ui.hint.hidden = false; updateSeen();
      setTimeout(() => { ui.hint.hidden = true; }, 9000);
    },
    reset() {
      sitTimers.forEach(clearTimeout); sitTimers = [];
      input = false; mode = 'intro'; viewIdx = -1; seen.clear(); placeAvatars();
      ['seen', 'hint', 'view', 'sit', 'bubble', 'end'].forEach(k => { ui[k].hidden = true; });
      camPos.set(0, 2, 6.5); camLook.set(0, 1.5, -6);
    },
    // debug helpers
    _debug: { goToPhoto, sitDown, goBench, get mode() { return mode; }, get scrIdx() { return scrIdx; }, camera, monu },
  };
}
