/* ==========================================================================
   Lilin Kecil — Romantic Gerbera Bouquet (HTML5 Canvas Web Edition)
   Dioptimalkan untuk desktop & HP (portrait maupun landscape) di GitHub Pages.
   ========================================================================== */

(() => {
  "use strict";

  const REF_DURATION = 31.56;
  const KNOT_X = 960;
  const KNOT_Y = 678;

  // ------------------------------------------------------------------------
  // 6 Fase Penyusunan Buket (sinkron dengan audio 31.56 detik)
  // ------------------------------------------------------------------------
  const PHASES = [
    { id: 1, name: "Kertas Buket", start: 0.0, end: 4.4 },
    { id: 2, name: "Gerbera Utama", start: 3.8, end: 9.8 },
    { id: 3, name: "Merangkai Trio", start: 8.9, end: 15.2 },
    { id: 4, name: "Ranting & Baby's Breath", start: 14.3, end: 20.2 },
    { id: 5, name: "Melipat & Mengikat Pita", start: 19.5, end: 26.2 },
    { id: 6, name: "Buket Sempurna", start: 25.4, end: 31.56 },
  ];

  // Lirik terverifikasi dari video referensi yang sinkron dengan audio
  const LYRICS = [
    { time: 0.45, end: 8.35, text: '"Bolehkah kurayakan bersamamu?"', style: "quote" },
    { time: 8.70, end: 14.15, text: "Perihal seribu angan yang t'lah terbenam", style: "lyric" },
    { time: 14.35, end: 19.90, text: "Perkara sajak nada dan irama rumpang", style: "lyric" },
    { time: 20.20, end: 25.20, text: "Senandung tawa bersulang air mata", style: "lyric" },
    { time: 25.45, end: 30.85, text: "Bintang-bintang turut serta merayakan", style: "lyric" },
  ];

  const COLORS = {
    paperOuterLight: [218, 178, 164],
    paperOuterMid: [176, 128, 122],
    paperOuterDark: [118, 78, 78],
    paperTissueLight: [248, 236, 226],
    paperTissueMid: [228, 206, 194],
    paperTissueDark: [182, 156, 148],
    paperEdgeGold: [236, 198, 142],
    ribbonLight: [224, 118, 136],
    ribbonMid: [168, 56, 78],
    ribbonDark: [98, 28, 44],
    ribbonSheen: [252, 196, 200],
  };

  const FLOWER_CONFIGS = [
    {
      name: "Gerbera Pink",
      seed: 101,
      baseX: 1004,
      baseY: 826,
      headX: 820,
      headY: 424,
      tiltDeg: -22,
      faceSquash: 0.84,
      headRadius: 116,
      stemBaseW: 13,
      stemTipW: 8.5,
      entryFrom: [-420, -290],
      entryRotDeg: -26,
      swayPhase: 0.9,
      swayAmp: 0.85,
      layers: [
        { count: 28, lenMul: 1.0, widthMul: 0.15, lag: 0.0, base: [166, 52, 92], mid: [232, 106, 146], tip: [255, 194, 214] },
        { count: 24, lenMul: 0.85, widthMul: 0.134, lag: 0.1, base: [190, 70, 112], mid: [244, 134, 168], tip: [255, 216, 230] },
        { count: 18, lenMul: 0.62, widthMul: 0.114, lag: 0.2, base: [214, 92, 128], mid: [250, 162, 188], tip: [255, 230, 238] },
      ],
      center: { radius: 29, core: [48, 22, 30], mid: [118, 62, 46], ring: [228, 186, 100], glow: [255, 182, 204] },
    },
    {
      name: "Gerbera Putih Krem",
      seed: 202,
      baseX: 962,
      baseY: 838,
      headX: 962,
      headY: 334,
      tiltDeg: -2,
      faceSquash: 0.89,
      headRadius: 134,
      stemBaseW: 14,
      stemTipW: 9.5,
      entryFrom: [0, -340],
      entryRotDeg: -8,
      swayPhase: 0.0,
      swayAmp: 0.72,
      layers: [
        { count: 32, lenMul: 1.0, widthMul: 0.148, lag: 0.0, base: [196, 166, 132], mid: [240, 226, 202], tip: [255, 250, 240] },
        { count: 26, lenMul: 0.85, widthMul: 0.132, lag: 0.1, base: [214, 186, 150], mid: [248, 236, 214], tip: [255, 252, 246] },
        { count: 20, lenMul: 0.63, widthMul: 0.112, lag: 0.19, base: [224, 194, 156], mid: [252, 240, 216], tip: [255, 250, 238] },
      ],
      center: { radius: 34, core: [54, 32, 16], mid: [136, 86, 34], ring: [244, 204, 102], glow: [255, 228, 162] },
    },
    {
      name: "Gerbera Peach",
      seed: 303,
      baseX: 918,
      baseY: 826,
      headX: 1102,
      headY: 430,
      tiltDeg: 21,
      faceSquash: 0.84,
      headRadius: 118,
      stemBaseW: 13,
      stemTipW: 8.5,
      entryFrom: [420, -280],
      entryRotDeg: 26,
      swayPhase: 2.1,
      swayAmp: 0.88,
      layers: [
        { count: 28, lenMul: 1.0, widthMul: 0.15, lag: 0.0, base: [182, 74, 58], mid: [242, 134, 104], tip: [255, 206, 178] },
        { count: 24, lenMul: 0.85, widthMul: 0.134, lag: 0.1, base: [202, 94, 72], mid: [248, 160, 128], tip: [255, 224, 198] },
        { count: 18, lenMul: 0.62, widthMul: 0.114, lag: 0.2, base: [220, 114, 86], mid: [254, 184, 152], tip: [255, 236, 214] },
      ],
      center: { radius: 30, core: [54, 28, 20], mid: [134, 72, 38], ring: [240, 188, 92], glow: [255, 200, 162] },
    },
  ];

  // ------------------------------------------------------------------------
  // Utilitas Matematika & Seeded RNG
  // ------------------------------------------------------------------------
  const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
  const lerp = (a, b, t) => a + (b - a) * t;
  const rgba = (rgb, a = 1) => `rgba(${rgb[0] | 0},${rgb[1] | 0},${rgb[2] | 0},${clamp01(a).toFixed(3)})`;
  const lerpRgb = (c0, c1, t) => {
    const k = clamp01(t);
    return [lerp(c0[0], c1[0], k), lerp(c0[1], c1[1], k), lerp(c0[2], c1[2], k)];
  };
  const easeOutCubic = (x) => {
    const t = clamp01(x);
    return 1 - (1 - t) ** 3;
  };
  const easeInCubic = (x) => {
    const t = clamp01(x);
    return t * t * t;
  };
  const easeInOutCubic = (x) => {
    const t = clamp01(x);
    return t < 0.5 ? 4 * t * t * t : 1 - ((-2 * t + 2) ** 3) / 2;
  };
  const easeOutBackSoft = (x, overshoot = 0.65) => {
    const t = clamp01(x);
    const c3 = overshoot + 1;
    return 1 + c3 * ((t - 1) ** 3) + overshoot * ((t - 1) ** 2);
  };
  const smoothstep = (e0, e1, x) => {
    if (e1 <= e0) return x >= e1 ? 1 : 0;
    const t = clamp01((x - e0) / (e1 - e0));
    return t * t * (3 - 2 * t);
  };
  const rotPt = (x, y, cx, cy, rad) => {
    const dx = x - cx;
    const dy = y - cy;
    const c = Math.cos(rad);
    const s = Math.sin(rad);
    return [cx + dx * c - dy * s, cy + dx * s + dy * c];
  };

  function mulberry32(seed) {
    let a = seed >>> 0;
    return () => {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.round(sec || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function tracePoly(ctx, pts) {
    if (!pts.length) return;
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.closePath();
  }

  // ------------------------------------------------------------------------
  // Pre-render Sprite Kelopak Gerbera (gradasi velvety super halus)
  // ------------------------------------------------------------------------
  const petalSpriteCache = new Map();

  function getPetalSprite(baseRgb, midRgb, tipRgb, toneBucket) {
    const key = `${baseRgb.join(",")}|${midRgb.join(",")}|${tipRgb.join(",")}|${toneBucket}`;
    if (petalSpriteCache.has(key)) return petalSpriteCache.get(key);

    const w = 152;
    const h = 42;
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const g = c.getContext("2d");
    const toneMul = 1 + toneBucket * 0.042;
    const tint = (rgb, m) => [
      Math.min(255, Math.max(0, Math.round(rgb[0] * m))),
      Math.min(255, Math.max(0, Math.round(rgb[1] * m))),
      Math.min(255, Math.max(0, Math.round(rgb[2] * m))),
    ];

    // Bentuk kelopak ray floret khas Gerbera
    g.save();
    g.beginPath();
    g.moveTo(2, h * 0.5 - 4.2);
    g.bezierCurveTo(w * 0.22, h * 0.14, w * 0.66, h * 0.06, w * 0.90, h * 0.22);
    g.quadraticCurveTo(w * 1.0, h * 0.5, w * 0.90, h * 0.78);
    g.bezierCurveTo(w * 0.66, h * 0.94, w * 0.22, h * 0.86, 2, h * 0.5 + 4.2);
    g.closePath();
    g.clip();

    const grad = g.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0.0, rgba(tint(baseRgb, toneMul * 0.94), 1));
    grad.addColorStop(0.46, rgba(tint(midRgb, toneMul), 1));
    grad.addColorStop(1.0, rgba(tint(tipRgb, toneMul * 1.04), 1));
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);

    // Bayangan halus tepi kelopak
    const edgeGrad = g.createLinearGradient(0, 0, 0, h);
    edgeGrad.addColorStop(0.0, "rgba(28,8,16,0.16)");
    edgeGrad.addColorStop(0.24, "rgba(255,255,255,0.08)");
    edgeGrad.addColorStop(0.50, "rgba(35,12,18,0.10)");
    edgeGrad.addColorStop(0.76, "rgba(255,255,255,0.08)");
    edgeGrad.addColorStop(1.0, "rgba(28,8,16,0.16)");
    g.fillStyle = edgeGrad;
    g.fillRect(0, 0, w, h);

    g.restore();
    petalSpriteCache.set(key, c);
    return c;
  }

  // ------------------------------------------------------------------------
  // Data Pra-hitung untuk Bunga, Filler, Bintang, Bokeh & Kelopak Jatuh
  // ------------------------------------------------------------------------
  const FLOWERS = FLOWER_CONFIGS.map((cfg) => {
    const rng = mulberry32(cfg.seed);
    const tiltRad = (cfg.tiltDeg * Math.PI) / 180;
    const petals = [];

    cfg.layers.forEach((layer, layerIdx) => {
      const layerOffset = (layerIdx * Math.PI * 2) / layer.count * 0.5;
      for (let i = 0; i < layer.count; i++) {
        const angle = (i / layer.count) * Math.PI * 2 + layerOffset + (rng() - 0.5) * 0.084;
        const wave = 0.5 + 0.5 * Math.sin(angle * 2 + rng() * 0.7);
        const bucketChoices = [-2, -1, 0, 0, 1, 2];
        const toneBucket = bucketChoices[Math.floor(rng() * bucketChoices.length)];
        petals.push({
          angle,
          layerIdx,
          lenMul: layer.lenMul * (0.92 + rng() * 0.15),
          widthMul: layer.widthMul * (0.9 + rng() * 0.19),
          openDelay: layer.lag + rng() * 0.14 + wave * 0.07,
          flutterPhase: rng() * Math.PI * 2,
          sprite: getPetalSprite(layer.base, layer.mid, layer.tip, toneBucket),
          depthBase: Math.sin(angle + tiltRad * 0.35),
        });
      }
    });

    // Biji/floret Fibonacci sudut emas (137.508°)
    const dots = [];
    const golden = 2.399963229728653;
    const nDots = 96;
    for (let i = 0; i < nDots; i++) {
      const rNorm = Math.sqrt((i + 0.5) / nDots);
      const ang = i * golden + (rng() - 0.5) * 0.14;
      const sizeNorm = (0.062 + rng() * 0.036) * (0.72 + 0.46 * rNorm);
      dots.push({ rNorm, ang, sizeNorm, shimmer: rng() * Math.PI * 2 });
    }

    return { cfg, petals, dots, lastHeadPos: [cfg.headX, cfg.headY], lastBloom: 0 };
  });

  const SPRIGS = [
    { angleDeg: -132, len: 418, curve: -0.22, leaves: 6, delay: 0.0 },
    { angleDeg: -110, len: 468, curve: -0.11, leaves: 7, delay: 0.08 },
    { angleDeg: -70, len: 470, curve: 0.11, leaves: 7, delay: 0.14 },
    { angleDeg: -48, len: 416, curve: 0.22, leaves: 6, delay: 0.2 },
    { angleDeg: -146, len: 356, curve: -0.16, leaves: 5, delay: 0.26 },
    { angleDeg: -34, len: 354, curve: 0.16, leaves: 5, delay: 0.3 },
  ];

  const BABYS_BREATH = (() => {
    const rng = mulberry32(707);
    const centers = [
      [-236, -342, 0.06],
      [-136, -424, 0.14],
      [136, -426, 0.2],
      [236, -338, 0.26],
      [-274, -206, 0.32],
      [276, -204, 0.36],
      [-86, -158, 0.4],
      [88, -162, 0.44],
    ];
    const tones = [
      [255, 250, 244],
      [248, 238, 232],
      [255, 244, 230],
    ];
    return centers.map(([cx, cy, delay]) => {
      const dots = [];
      for (let i = 0; i < 9; i++) {
        const ang = rng() * Math.PI * 2;
        const rad = 8 + rng() * 36;
        dots.push({
          x: cx + Math.cos(ang) * rad,
          y: cy + Math.sin(ang) * rad * 0.85,
          r: 3.4 + rng() * 3.0,
          tone: tones[Math.floor(rng() * tones.length)],
        });
      }
      return { cx, cy, delay, dots };
    });
  })();

  // Ambient stars, bokeh orbs, gold dust, falling blush petals (dalam koordinat normalisasi)
  const rngAtm = mulberry32(42);
  const STARS = Array.from({ length: 58 }, () => ({
    x: 0.04 + rngAtm() * 0.92,
    y: 0.04 + rngAtm() * 0.62,
    r: [0.9, 1.1, 1.5, 2.0, 2.3][Math.floor(rngAtm() * 5)],
    ph: rngAtm() * Math.PI * 2,
    f: 0.8 + rngAtm() * 1.3,
  }));

  const BOKEH = Array.from({ length: 18 }, () => {
    let x = 0.04 + rngAtm() * 0.92;
    const y = 0.06 + rngAtm() * 0.76;
    if (Math.abs(x - 0.5) < 0.14 && Math.abs(y - 0.42) < 0.15) {
      x += rngAtm() < 0.5 ? -0.22 : 0.22;
    }
    const palette = [
      [255, 214, 174],
      [242, 158, 174],
      [214, 132, 146],
      [255, 232, 198],
    ];
    return {
      x,
      y,
      r: 34 + rngAtm() * 62,
      col: palette[Math.floor(rngAtm() * palette.length)],
      a: 0.12 + rngAtm() * 0.12,
      ph: rngAtm() * Math.PI * 2,
      spd: 0.35 + rngAtm() * 0.5,
      drift: 10 + rngAtm() * 16,
    };
  });

  const DUST = Array.from({ length: 48 }, () => ({
    x: 0.04 + rngAtm() * 0.92,
    y: 0.04 + rngAtm() * 0.92,
    vy: 0.012 + rngAtm() * 0.022,
    r: 1.4 + rngAtm() * 3.0,
    ph: rngAtm() * Math.PI * 2,
    f: 1.0 + rngAtm() * 1.4,
    col: rngAtm() < 0.5 ? [255, 234, 192] : [255, 206, 186],
  }));

  const FALLING_PETALS = Array.from({ length: 16 }, () => ({
    x: 0.06 + rngAtm() * 0.88,
    y: -0.05 + rngAtm() * 0.95,
    vy: 0.026 + rngAtm() * 0.032,
    swayAmp: 0.012 + rngAtm() * 0.02,
    swayF: 0.7 + rngAtm() * 0.8,
    rot: rngAtm() * Math.PI * 2,
    rotSpd: (rngAtm() - 0.5) * 1.3,
    ph: rngAtm() * Math.PI * 2,
    scale: 0.75 + rngAtm() * 0.55,
    col: [
      [248, 178, 198],
      [255, 238, 228],
      [252, 192, 168],
    ][Math.floor(rngAtm() * 3)],
  }));

  // ------------------------------------------------------------------------
  // DOM & State
  // ------------------------------------------------------------------------
  const canvas = document.getElementById("scene");
  const ctx = canvas.getContext("2d");
  const audio = document.getElementById("audio");

  const elIntro = document.getElementById("intro");
  const elBtnStart = document.getElementById("btnStart");
  const elLyricText = document.getElementById("lyricText");
  const elLyricRule = document.getElementById("lyricRule");
  const elPlayerBar = document.getElementById("playerBar");
  const elProgTrack = document.getElementById("progressTrack");
  const elPhaseTicks = document.getElementById("phaseTicks");
  const elProgFill = document.getElementById("progressFill");
  const elProgKnob = document.getElementById("progressKnob");
  const elProgTip = document.getElementById("progressTooltip");
  const elBtnPlayPause = document.getElementById("btnPlayPause");
  const elIconPlay = document.getElementById("iconPlay");
  const elIconPause = document.getElementById("iconPause");
  const elBtnRestart = document.getElementById("btnRestart");
  const elTimeLabel = document.getElementById("timeLabel");
  const elPhaseLabel = document.getElementById("phaseLabel");
  const elBtnMute = document.getElementById("btnMute");
  const elIconVolOn = document.getElementById("iconVolOn");
  const elIconVolOff = document.getElementById("iconVolOff");
  const elVolSlider = document.getElementById("volumeSlider");
  const elBtnFs = document.getElementById("btnFullscreen");
  const elIconFsEnter = document.getElementById("iconFsEnter");
  const elIconFsExit = document.getElementById("iconFsExit");
  const elNotice = document.getElementById("audioNotice");

  let viewW = 1280;
  let viewH = 720;
  let dpr = 1;
  let duration = REF_DURATION;
  let started = false;
  let playing = false;
  let draggingSeek = false;
  let motionTime = 0;
  let lastFrameMs = performance.now();
  let lastInteractMs = performance.now();
  let activeLyricText = "";
  let fallbackClock = 0;
  let audioFailed = false;

  // Sembunyikan tombol fullscreen bila tidak didukung (mis. Safari iPhone)
  if (!document.documentElement.requestFullscreen) {
    elBtnFs.style.display = "none";
  }

  function resize() {
    viewW = window.innerWidth;
    viewH = window.innerHeight;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(viewW * dpr);
    canvas.height = Math.round(viewH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener("resize", resize);
  resize();

  function buildPhaseTicks() {
    elPhaseTicks.innerHTML = "";
    PHASES.forEach((p) => {
      if (p.id === 1) return;
      const tick = document.createElement("span");
      tick.className = "phase-tick";
      tick.style.left = `${clamp01(p.start / REF_DURATION) * 100}%`;
      elPhaseTicks.appendChild(tick);
    });
  }
  buildPhaseTicks();

  function getTimelineScale() {
    const r = duration / REF_DURATION;
    return Math.abs(r - 1) > 0.1 ? r : 1;
  }

  function getPhaseProgress(phaseId, t) {
    const p = PHASES[phaseId - 1];
    const s = p.start * getTimelineScale();
    const e = p.end * getTimelineScale();
    return clamp01((t - s) / Math.max(0.001, e - s));
  }

  function getCurrentPhase(t) {
    const sc = getTimelineScale();
    let cur = PHASES[0];
    for (const p of PHASES) {
      if (t >= p.start * sc) cur = p;
    }
    return cur;
  }

  function getSongTime() {
    if (!started) return 0;
    if (audioFailed) return Math.min(duration, fallbackClock);
    return Math.min(duration, audio.currentTime || 0);
  }

  // ------------------------------------------------------------------------
  // Rendering Latar Romantis, Kertas, Filler, Bunga & Pita
  // ------------------------------------------------------------------------
  function drawBackground(atm, mt) {
    const w = viewW;
    const h = viewH;
    const topCol = lerpRgb([10, 7, 14], [22, 11, 20], atm.warmth);
    const botCol = lerpRgb([24, 13, 22], [50, 24, 30], atm.warmth);
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, rgba(topCol, 1));
    bg.addColorStop(1, rgba(botCol, 1));
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Bintang lembut
    const starVis = 0.24 + 0.76 * clamp01(atm.warmth * 0.65 + atm.finale * 0.55);
    for (const s of STARS) {
      const tw = 0.45 + 0.55 * Math.sin(mt * s.f + s.ph);
      const a = 0.68 * tw * starVis;
      if (a < 0.04) continue;
      const sx = s.x * w;
      const sy = s.y * h;
      ctx.fillStyle = `rgba(255,238,224,${a.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
      ctx.fill();
      if (s.r >= 1.9 && tw > 0.68) {
        const arm = s.r * 3.4 * tw;
        ctx.strokeStyle = `rgba(255,236,218,${(a * 0.44).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(sx - arm, sy);
        ctx.lineTo(sx + arm, sy);
        ctx.moveTo(sx, sy - arm);
        ctx.lineTo(sx, sy + arm);
        ctx.stroke();
      }
    }

    // Bokeh fairy-lights (additive blend super halus)
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const bokehVis = 0.48 + 0.52 * clamp01(atm.warmth * 0.8 + atm.finale * 0.4);
    for (const b of BOKEH) {
      const bx = b.x * w + Math.sin(mt * b.spd * 0.6 + b.ph) * b.drift;
      const by = b.y * h + Math.cos(mt * b.spd * 0.45 + b.ph) * b.drift * 0.65;
      const tw = 0.64 + 0.36 * Math.sin(mt * b.spd + b.ph);
      const a = b.a * bokehVis * tw;
      const g = ctx.createRadialGradient(bx, by, b.r * 0.1, bx, by, b.r);
      g.addColorStop(0.0, rgba(b.col, a * 0.55));
      g.addColorStop(0.72, rgba(b.col, a * 0.42));
      g.addColorStop(0.86, rgba(b.col, a * 0.82));
      g.addColorStop(1.0, rgba(b.col, 0));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(bx, by, b.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Cahaya hangat lilin di belakang buket
    const cx = w * 0.5;
    const cy = h * 0.44;
    const maxR = Math.max(w, h) * 0.52;
    const haloGain = (0.28 + 0.24 * atm.bloomWarmth + 0.18 * atm.finale) * atm.candle;
    const hGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, maxR);
    hGrad.addColorStop(0.0, rgba([255, 212, 166], haloGain * 0.65));
    hGrad.addColorStop(0.38, rgba([226, 146, 130], haloGain * 0.38));
    hGrad.addColorStop(1.0, "rgba(88,38,56,0)");
    ctx.fillStyle = hGrad;
    ctx.fillRect(0, 0, w, h);

    // Pantulan hangat di bagian bawah
    const tGrad = ctx.createRadialGradient(cx, h * 0.82, 0, cx, h * 0.82, maxR * 0.72);
    tGrad.addColorStop(0.0, rgba([214, 136, 118], 0.18 * atm.candle));
    tGrad.addColorStop(1.0, "rgba(92,38,52,0)");
    ctx.fillStyle = tGrad;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  }

  function drawVignette() {
    const w = viewW;
    const h = viewH;
    const r = Math.hypot(w, h) * 0.56;
    const v = ctx.createRadialGradient(w * 0.5, h * 0.46, r * 0.44, w * 0.5, h * 0.5, r);
    v.addColorStop(0, "rgba(8,4,8,0)");
    v.addColorStop(1, "rgba(8,4,8,0.70)");
    ctx.fillStyle = v;
    ctx.fillRect(0, 0, w, h);
  }

  function drawPaperPanel(pts, fillRgb, shadowRgb, edgeRgb, alpha, hiEdge) {
    if (alpha <= 0.01) return;
    tracePoly(ctx, pts);
    ctx.fillStyle = rgba(fillRgb, alpha);
    ctx.fill();
    ctx.strokeStyle = rgba(shadowRgb, alpha * 0.68);
    ctx.lineWidth = 1.4;
    ctx.stroke();
    if (hiEdge) {
      const p0 = pts[hiEdge[0]];
      const p1 = pts[hiEdge[1]];
      ctx.beginPath();
      ctx.moveTo(p0[0], p0[1]);
      ctx.lineTo(p1[0], p1[1]);
      ctx.strokeStyle = rgba(edgeRgb, alpha * 0.65);
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }

  function drawBackPaper(progress, ox, oy, warmth) {
    if (progress <= 0.01) return;
    const rise = (1 - progress) * 185;
    const sc = 0.8 + 0.2 * progress;
    const alpha = clamp01(progress * 1.25);
    const kx = KNOT_X + ox;
    const ky = KNOT_Y + oy + rise;
    const pt = (dx, dy) => [kx + dx * sc, ky + dy * sc];

    const outerMid = lerpRgb(COLORS.paperOuterMid, [194, 144, 134], warmth * 0.45);
    const outerLit = lerpRgb(COLORS.paperOuterLight, [232, 192, 174], warmth * 0.42);
    const outerDk = COLORS.paperOuterDark;
    const tissueLt = COLORS.paperTissueLight;
    const tissueMd = COLORS.paperTissueMid;
    const tissueDk = COLORS.paperTissueDark;
    const gold = COLORS.paperEdgeGold;

    // Bayangan lembut mengikuti siluet kertas
    tracePoly(ctx, [pt(-318, -264), pt(-186, -408), pt(-8, -492), pt(186, -404), pt(318, -260), pt(124, 134), pt(-122, 134)]);
    ctx.fillStyle = `rgba(10,4,10,${(0.28 * alpha).toFixed(3)})`;
    ctx.fill();

    // Lembar belakang tengah tinggi
    const cBack = [pt(-170, -432), pt(-8, -504), pt(178, -424), pt(114, -120), pt(56, 134), pt(-58, 134), pt(-114, -120)];
    drawPaperPanel(cBack, outerMid, outerDk, gold, alpha, [0, 1]);
    ctx.beginPath();
    ctx.moveTo(cBack[1][0], cBack[1][1]);
    ctx.lineTo(cBack[2][0], cBack[2][1]);
    ctx.strokeStyle = rgba(gold, alpha * 0.6);
    ctx.lineWidth = 2;
    ctx.stroke();

    // Sayap kiri & kanan
    drawPaperPanel([pt(-338, -268), pt(-194, -412), pt(-28, -310), pt(-10, 42), pt(-88, 148), pt(-176, 48)], outerLit, outerDk, gold, alpha, [0, 1]);
    ctx.beginPath();
    ctx.moveTo(...pt(-194, -412));
    ctx.lineTo(...pt(-32, 34));
    ctx.strokeStyle = rgba(outerDk, alpha * 0.42);
    ctx.lineWidth = 2;
    ctx.stroke();

    drawPaperPanel([pt(338, -262), pt(196, -408), pt(28, -308), pt(10, 42), pt(90, 148), pt(178, 48)], outerMid, outerDk, gold, alpha, [0, 1]);
    ctx.beginPath();
    ctx.moveTo(...pt(196, -408));
    ctx.lineTo(...pt(32, 34));
    ctx.strokeStyle = rgba(outerDk, alpha * 0.42);
    ctx.lineWidth = 2;
    ctx.stroke();

    // Tisu ivory berlipit lembut
    drawPaperPanel([pt(-136, -396), pt(-26, -448), pt(36, -424), pt(138, -390), pt(172, -172), pt(60, 108), pt(-60, 108), pt(-174, -172)], tissueMd, tissueDk, [255, 248, 240], alpha * 0.96, [0, 1]);
    drawPaperPanel([pt(-272, -236), pt(-158, -366), pt(-12, -274), pt(-4, 62), pt(-128, -24)], tissueLt, tissueDk, [255, 250, 244], alpha * 0.94, [0, 1]);
    drawPaperPanel([pt(272, -232), pt(160, -364), pt(12, -274), pt(4, 62), pt(128, -24)], tissueMd, tissueDk, [255, 250, 244], alpha * 0.94, [0, 1]);

    ctx.strokeStyle = rgba(tissueDk, alpha * 0.36);
    ctx.lineWidth = 1.2;
    [[-158, -366], [-26, -448], [160, -364]].forEach(([tx, ty]) => {
      ctx.beginPath();
      ctx.moveTo(...pt(tx, ty));
      ctx.lineTo(...pt(tx * 0.08, -10));
      ctx.stroke();
    });
  }

  function drawFillers(progress, ox, oy, mt, sway) {
    if (progress <= 0.01) return;
    const kx = KNOT_X + ox;
    const ky = KNOT_Y + oy;

    // Ranting eukaliptus
    SPRIGS.forEach((sp, idx) => {
      const p = clamp01((progress - sp.delay) / Math.max(0.25, 1 - sp.delay));
      if (p <= 0.01) return;
      const e = easeOutCubic(p);
      const len = sp.len * e;
      const baseAng = (sp.angleDeg * Math.PI) / 180 + sway * 0.025 + Math.sin(mt * 1.1 + idx) * 0.012;
      const segs = 12;
      const pts = [];
      for (let i = 0; i <= segs; i++) {
        const u = i / segs;
        const ang = baseAng + sp.curve * (u ** 1.6);
        if (i === 0) pts.push([kx, ky - 24]);
        else {
          const st = len / segs;
          const prev = pts[pts.length - 1];
          pts.push([prev[0] + Math.cos(ang) * st, prev[1] + Math.sin(ang) * st]);
        }
      }
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
      ctx.strokeStyle = rgba([66, 98, 76], e * 0.9);
      ctx.lineWidth = 3;
      ctx.stroke();

      for (let k = 0; k < sp.leaves; k++) {
        const u = 0.28 + 0.66 * (k / Math.max(1, sp.leaves - 1));
        const pi = Math.min(segs - 1, Math.max(1, Math.floor(u * segs)));
        const [lx, ly] = pts[pi];
        const tang = Math.atan2(pts[pi + 1][1] - pts[pi - 1][1], pts[pi + 1][0] - pts[pi - 1][0]);
        const ll = (24 - 7 * u) * e;
        const lw = (12 - 3 * u) * e;
        for (const side of [-1, 1]) {
          const la = tang + side * 0.78;
          const dx = Math.cos(la) * ll;
          const dy = Math.sin(la) * ll;
          const px = -Math.sin(la) * lw;
          const py = Math.cos(la) * lw;
          tracePoly(ctx, [
            [lx, ly],
            [lx + dx * 0.45 + px, ly + dy * 0.45 + py],
            [lx + dx, ly + dy],
            [lx + dx * 0.45 - px, ly + dy * 0.45 - py],
          ]);
          ctx.fillStyle = rgba(side > 0 ? [94, 128, 102] : [68, 98, 78], e * 0.94);
          ctx.fill();
        }
      }
    });

    // Rumpun baby's breath mutiara putih
    for (const cl of BABYS_BREATH) {
      const p = clamp01((progress - cl.delay) / Math.max(0.22, 1 - cl.delay));
      if (p <= 0.01) continue;
      const e = easeOutCubic(p);
      const gx = kx + cl.cx * e;
      const gy = ky + cl.cy * e + sway * 4.5;
      ctx.beginPath();
      ctx.moveTo(kx, ky - 40);
      ctx.lineTo(gx, gy);
      ctx.strokeStyle = rgba([118, 146, 118], e * 0.5);
      ctx.lineWidth = 1.2;
      ctx.stroke();

      for (const d of cl.dots) {
        const bx = kx + d.x * e + sway * 5;
        const by = ky + d.y * e + Math.sin(mt * 1.4 + d.x * 0.05) * 2;
        ctx.beginPath();
        ctx.moveTo(gx, gy);
        ctx.lineTo(bx, by);
        ctx.strokeStyle = rgba([132, 158, 126], e * 0.42);
        ctx.lineWidth = 1;
        ctx.stroke();

        const r = d.r * e;
        ctx.fillStyle = rgba([255, 240, 224], e * 0.22);
        ctx.beginPath();
        ctx.arc(bx, by, r * 1.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = rgba(d.tone, e * 0.95);
        ctx.beginPath();
        ctx.arc(bx, by, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = rgba([255, 255, 255], e * 0.98);
        ctx.beginPath();
        ctx.arc(bx - r * 0.25, by - r * 0.25, Math.max(0.8, r * 0.42), 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  function drawFlowerCenter(fl, cx, cy, scale, mt) {
    const c = fl.cfg.center;
    const rx = c.radius * scale;
    const ry = rx * fl.cfg.faceSquash;

    ctx.fillStyle = rgba(c.mid, 1);
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx * 1.18, ry * 1.18, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = rgba(c.core, 1);
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx * 1.02, ry * 1.02, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = rgba(c.mid, 0.55);
    ctx.beginPath();
    ctx.ellipse(cx, cy - ry * 0.03, rx * 0.62, ry * 0.62, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = rgba(c.core, 1);
    ctx.beginPath();
    ctx.ellipse(cx, cy - ry * 0.04, rx * 0.42, ry * 0.42, 0, 0, Math.PI * 2);
    ctx.fill();

    for (const d of fl.dots) {
      const dx = Math.cos(d.ang) * rx * 1.08 * d.rNorm;
      const dy = Math.sin(d.ang) * ry * 1.08 * d.rNorm;
      const dr = Math.max(1.0, rx * d.sizeNorm);
      let col;
      if (d.rNorm > 0.68) {
        const tw = 0.86 + 0.14 * Math.sin(mt * 3 + d.shimmer);
        col = lerpRgb(c.mid, c.ring, (d.rNorm - 0.56) / 0.44).map((v) => Math.min(255, v * tw));
      } else if (d.rNorm > 0.34) {
        col = lerpRgb(c.core, c.mid, (d.rNorm - 0.25) / 0.55);
      } else {
        col = lerpRgb(c.core, [14, 9, 7], 0.35);
      }
      ctx.fillStyle = rgba(col, 0.94);
      ctx.beginPath();
      ctx.ellipse(cx + dx, cy + dy, dr, dr * (0.76 + 0.24 * fl.cfg.faceSquash), 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawFlowerInBouquet(fl, placeRaw, placeEase, bloomAmt, ox, oy, atm, mt, sway) {
    if (placeRaw <= 0.01) return;
    const cfg = fl.cfg;
    const alphaIn = clamp01(placeRaw * 2.2);
    const inv = 1 - placeEase;
    const [ex, ey] = cfg.entryFrom;

    const thX = cfg.headX + ox;
    const thY = cfg.headY + oy;
    const tbX = cfg.baseX + ox;
    const tbY = cfg.baseY + oy;

    const hx = thX + ex * inv + sway * 7 * cfg.swayAmp;
    const hy = thY + ey * inv;
    const bx = tbX + ex * inv * 0.65;
    const by = tbY + ey * inv * 0.65;
    const tilt = ((cfg.tiltDeg + cfg.entryRotDeg * inv) * Math.PI) / 180 + sway * 0.032;

    fl.lastHeadPos = [hx, hy];
    fl.lastBloom = bloomAmt;

    ctx.save();
    ctx.globalAlpha = alphaIn;

    // 1. Tangkai menuju titik simpul pita
    const cxCtrl = (bx + hx) * 0.5 + (thX - KNOT_X) * 0.06;
    const cyCtrl = (by + hy) * 0.5 - 12;
    const steps = 18;
    const leftPts = [];
    const rightPts = [];
    const litPts = [];
    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      const iu = 1 - u;
      const px = iu * iu * bx + 2 * iu * u * cxCtrl + u * u * hx;
      const py = iu * iu * by + 2 * iu * u * cyCtrl + u * u * hy;
      const dx = 2 * iu * (cxCtrl - bx) + 2 * u * (hx - cxCtrl);
      const dy = 2 * iu * (cyCtrl - by) + 2 * u * (hy - cyCtrl);
      const ln = Math.max(0.001, Math.hypot(dx, dy));
      const nx = -dy / ln;
      const ny = dx / ln;
      const hw = lerp(cfg.stemBaseW, cfg.stemTipW, u) * 0.5;
      leftPts.push([px + nx * hw, py + ny * hw]);
      rightPts.push([px - nx * hw, py - ny * hw]);
      litPts.push([px + nx * hw * 0.45, py + ny * hw * 0.45]);
    }
    tracePoly(ctx, leftPts.concat(rightPts.slice().reverse()));
    ctx.fillStyle = "rgba(52,90,50,1)";
    ctx.fill();
    ctx.strokeStyle = "rgba(28,54,30,0.92)";
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(litPts[0][0], litPts[0][1]);
    for (let i = 1; i < litPts.length; i++) ctx.lineTo(litPts[i][0], litPts[i][1]);
    ctx.strokeStyle = "rgba(108,138,80,0.58)";
    ctx.lineWidth = 2;
    ctx.stroke();

    // 2. Soft glow di belakang bunga
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const gr = cfg.center.radius * 4.2;
    const gPulse = 0.88 + 0.12 * Math.sin(mt * 2.1);
    const gg = ctx.createRadialGradient(hx, hy, 0, hx, hy, gr);
    gg.addColorStop(0, rgba(cfg.center.glow, (0.16 + 0.18 * atm.finale) * gPulse));
    gg.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = gg;
    ctx.beginPath();
    ctx.arc(hx, hy, gr, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 3. Kelopak berlapis (back -> center -> front -> center crisp)
    const scale = 0.88 + 0.12 * Math.min(1.05, placeEase);
    const headR = cfg.headRadius * scale;
    const wind = sway * cfg.swayAmp;

    const drawPetalItem = (p) => {
      const denom = Math.max(0.2, 1 - p.openDelay);
      const openT = easeOutCubic(clamp01((bloomAmt - p.openDelay) / denom));
      if (openT <= 0.02) return;
      const flutter = (Math.sin(mt * 1.85 + p.flutterPhase) * 0.015 + wind * 0.016) * openT;
      const theta = p.angle + tilt * 0.35 + flutter;
      const dxR = Math.cos(theta);
      const dyR = Math.sin(theta) * cfg.faceSquash;
      const proj = Math.hypot(dxR, dyR);
      if (proj < 0.001) return;

      const budVec = rotPt(Math.cos(theta) * 0.34, -0.94, 0, 0, tilt);
      const dirX = lerp(budVec[0], dxR / proj, openT);
      const dirY = lerp(budVec[1], dyR / proj, openT);
      const dLn = Math.hypot(dirX, dirY);
      const ux = dirX / dLn;
      const uy = dirY / dLn;

      const len = headR * p.lenMul * lerp(0.32, 0.54 + 0.46 * proj, openT);
      const wid = headR * p.widthMul * lerp(0.46, 1.0, openT);
      const innerR = headR * (0.145 + 0.03 * (1 - p.layerIdx * 0.35));
      const oxP = hx + lerp(Math.cos(theta) * innerR * 0.32, dxR * innerR, openT);
      const oyP = hy + lerp(-innerR * 0.12, dyR * innerR, openT);

      const mx = oxP + ux * len * 0.46;
      const my = oyP + uy * len * 0.46;
      ctx.save();
      ctx.translate(mx, my);
      ctx.rotate(Math.atan2(uy, ux));
      ctx.drawImage(p.sprite, -len * 0.5, -wid * 0.5, len, wid);
      ctx.restore();
    };

    for (let li = 0; li < 3; li++) {
      for (const p of fl.petals) if (p.layerIdx === li && p.depthBase < 0) drawPetalItem(p);
    }
    drawFlowerCenter(fl, hx, hy, scale, mt);
    for (let li = 0; li < 3; li++) {
      for (const p of fl.petals) if (p.layerIdx === li && p.depthBase >= 0) drawPetalItem(p);
    }
    drawFlowerCenter(fl, hx, hy, scale * 0.96, mt);

    ctx.restore();
  }

  function drawFrontPaper(foldL, foldR, ox, oy, warmth) {
    if (foldL <= 0.01 && foldR <= 0.01) return;
    const kx = KNOT_X + ox;
    const ky = KNOT_Y + oy;
    const gold = COLORS.paperEdgeGold;
    const outerLit = lerpRgb(COLORS.paperOuterLight, [238, 198, 180], warmth * 0.4);
    const outerMid = lerpRgb(COLORS.paperOuterMid, [198, 146, 136], warmth * 0.42);
    const outerDk = COLORS.paperOuterDark;

    if (foldL > 0.01) {
      const a = clamp01(foldL * 1.4);
      const ang = ((-58 * (1 - foldL)) * Math.PI) / 180;
      const sx = -120 * (1 - foldL);
      const pts = [
        [kx - 216, ky - 160],
        [kx - 30, ky - 102],
        [kx + 22, ky + 10],
        [kx - 14, ky + 146],
        [kx - 116, ky + 162],
        [kx - 184, ky + 48],
      ].map(([x, y]) => {
        const r = rotPt(x, y, kx - 52, ky + 148, ang);
        return [r[0] + sx, r[1]];
      });
      drawPaperPanel([[pts[0][0] + 6, pts[0][1] - 18], [pts[1][0] - 8, pts[1][1] - 14], pts[1], pts[0]], COLORS.paperTissueLight, COLORS.paperTissueDark, [255, 250, 244], a * 0.92);
      drawPaperPanel(pts, outerLit, outerDk, gold, a * 0.97, [0, 1]);
      ctx.beginPath();
      ctx.moveTo(pts[1][0], pts[1][1]);
      ctx.lineTo(pts[3][0], pts[3][1]);
      ctx.strokeStyle = rgba(outerDk, a * 0.36);
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    if (foldR > 0.01) {
      const a = clamp01(foldR * 1.4);
      const ang = ((58 * (1 - foldR)) * Math.PI) / 180;
      const sx = 120 * (1 - foldR);
      const pts = [
        [kx + 216, ky - 156],
        [kx + 22, ky - 98],
        [kx - 28, ky + 12],
        [kx + 12, ky + 146],
        [kx + 114, ky + 162],
        [kx + 184, ky + 48],
      ].map(([x, y]) => {
        const r = rotPt(x, y, kx + 52, ky + 148, ang);
        return [r[0] + sx, r[1]];
      });
      drawPaperPanel([[pts[0][0] - 6, pts[0][1] - 18], [pts[1][0] + 8, pts[1][1] - 14], pts[1], pts[0]], COLORS.paperTissueMid, COLORS.paperTissueDark, [255, 250, 244], a * 0.92);
      drawPaperPanel(pts, outerMid, outerDk, gold, a * 0.98, [0, 1]);
      ctx.beginPath();
      ctx.moveTo(pts[1][0], pts[1][1]);
      ctx.lineTo(pts[3][0], pts[3][1]);
      ctx.strokeStyle = rgba(outerDk, a * 0.4);
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    if (foldR > 0.45) {
      const sa = clamp01((foldR - 0.45) / 0.55);
      const skirt = [
        [kx - 28, ky - 4],
        [kx + 28, ky - 4],
        [kx + 118, ky + 158],
        [kx + 46, ky + 172],
        [kx - 4, ky + 154],
        [kx - 52, ky + 172],
        [kx - 118, ky + 156],
      ];
      drawPaperPanel(skirt, outerLit, outerDk, gold, sa * 0.96, [2, 3]);
    }
  }

  function drawRibbon(band, bowEase, bowRaw, ox, oy, mt, sway) {
    if (band <= 0.01) return;
    const kx = KNOT_X + ox;
    const ky = KNOT_Y + oy;
    const rl = COLORS.ribbonLight;
    const rm = COLORS.ribbonMid;
    const rd = COLORS.ribbonDark;
    const rs = COLORS.ribbonSheen;

    const hw = 54 * band;
    const bh = 26;
    const ba = clamp01(band * 1.4);
    tracePoly(ctx, [
      [kx - hw, ky - bh * 0.52],
      [kx + hw, ky - bh * 0.52],
      [kx + hw * 0.92, ky + bh * 0.52],
      [kx - hw * 0.92, ky + bh * 0.52],
    ]);
    ctx.fillStyle = rgba(rm, ba);
    ctx.fill();
    ctx.strokeStyle = rgba(rd, ba * 0.9);
    ctx.lineWidth = 1.4;
    ctx.stroke();

    tracePoly(ctx, [
      [kx - hw * 0.94, ky - bh * 0.34],
      [kx + hw * 0.94, ky - bh * 0.34],
      [kx + hw * 0.92, ky - bh * 0.02],
      [kx - hw * 0.92, ky - bh * 0.02],
    ]);
    ctx.fillStyle = rgba(rl, band * 0.76);
    ctx.fill();

    if (bowRaw <= 0.02) return;
    const b = Math.max(0.05, bowEase);
    const a = clamp01(bowRaw * 1.4);
    const tailSway = sway * 14 + Math.sin(mt * 1.6) * 6.5;

    // Ekor pita
    for (const side of [-1, 1]) {
      const tLen = 198 * clamp01(bowRaw * 1.15);
      const wave = tailSway * (0.7 + 0.3 * side);
      const pL = [];
      const pR = [];
      const mid = [];
      const segs = 14;
      for (let i = 0; i <= segs; i++) {
        const u = i / segs;
        const cx = kx + side * (16 + 78 * (u ** 1.18)) + wave * (u ** 1.7);
        const cy = ky + 6 + tLen * u;
        const tw = (13 + 9 * u) * Math.min(1, b);
        pL.push([cx - tw, cy]);
        pR.push([cx + tw, cy]);
        mid.push([cx, cy]);
      }
      const notch = [(pL[segs][0] + pR[segs][0]) * 0.5, pL[segs][1] - 18 * Math.min(1, bowRaw)];
      tracePoly(ctx, pL.concat([notch], pR.reverse()));
      ctx.fillStyle = rgba(rm, a);
      ctx.fill();
      ctx.strokeStyle = rgba(rd, a * 0.85);
      ctx.lineWidth = 1.4;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(mid[0][0], mid[0][1]);
      for (let i = 1; i < mid.length; i++) ctx.lineTo(mid[i][0], mid[i][1]);
      ctx.strokeStyle = rgba(rl, a * 0.65);
      ctx.lineWidth = 3;
      ctx.stroke();
    }

    // Loop kiri & kanan
    for (const side of [-1, 1]) {
      const ang = ((side * 16 + sway * 1.8) * Math.PI) / 180;
      const lw = 104 * b;
      const lh = 56 * b;
      const outer = [
        [kx, ky - 6],
        [kx + side * lw * 0.52, ky - lh * 0.96],
        [kx + side * lw, ky - lh * 0.34],
        [kx + side * lw * 0.96, ky + lh * 0.36],
        [kx + side * lw * 0.44, ky + lh * 0.58],
        [kx, ky + 10],
      ].map(([x, y]) => rotPt(x, y, kx, ky, ang));
      tracePoly(ctx, outer);
      ctx.fillStyle = rgba(rm, a);
      ctx.fill();

      const hole = [
        [kx + side * 12, ky - 2],
        [kx + side * lw * 0.54, ky - lh * 0.36],
        [kx + side * lw * 0.72, ky + lh * 0.04],
        [kx + side * lw * 0.42, ky + lh * 0.22],
      ].map(([x, y]) => rotPt(x, y, kx, ky, ang));
      tracePoly(ctx, hole);
      ctx.fillStyle = rgba(rd, a * 0.82);
      ctx.fill();

      const sheen = [
        [kx + side * 18, ky - 14],
        [kx + side * lw * 0.52, ky - lh * 0.76],
        [kx + side * lw * 0.8, ky - lh * 0.36],
        [kx + side * lw * 0.5, ky - lh * 0.42],
      ].map(([x, y]) => rotPt(x, y, kx, ky, ang));
      tracePoly(ctx, sheen);
      ctx.fillStyle = rgba(rs, a * 0.48);
      ctx.fill();

      tracePoly(ctx, outer);
      ctx.strokeStyle = rgba(rd, a * 0.9);
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }

    // Simpul tengah
    const krx = 22 * Math.min(1.08, b);
    const kry = 20 * Math.min(1.08, b);
    ctx.fillStyle = rgba(rd, a);
    ctx.beginPath();
    ctx.ellipse(kx, ky + 2, krx * 1.08, kry * 1.08, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = rgba(rm, a);
    ctx.beginPath();
    ctx.ellipse(kx, ky, krx, kry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = rgba(rl, a * 0.82);
    ctx.beginPath();
    ctx.ellipse(kx - 3, ky - 5, krx * 0.62, kry * 0.38, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = rgba(rs, a * 0.58);
    ctx.beginPath();
    ctx.ellipse(kx - 4, ky - 7, krx * 0.3, kry * 0.16, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawParticlesAndPetals(atm, mt, dt, advancing) {
    const w = viewW;
    const h = viewH;

    // Debu emas melayang naik
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const dustVis = 0.38 + 0.62 * atm.awake + 0.2 * atm.finale;
    for (const p of DUST) {
      if (advancing) {
        p.y -= p.vy * dt * (1 + 0.2 * atm.finale);
        p.x += Math.sin(mt * 0.8 + p.ph) * 0.008 * dt;
        if (p.y < -0.04) {
          p.y = 0.96;
          p.x = 0.05 + Math.random() * 0.9;
        }
      }
      const tw = 0.45 + 0.55 * Math.sin(mt * p.f + p.ph);
      const yFade = clamp01((1 - p.y) / 0.14) * clamp01(p.y / 0.14);
      const a = 0.68 * tw * yFade * dustVis;
      if (a < 0.03) continue;
      const px = p.x * w;
      const py = p.y * h;
      const g = ctx.createRadialGradient(px, py, 0, px, py, p.r * 3.4);
      g.addColorStop(0, rgba([255, 250, 238], a));
      g.addColorStop(0.45, rgba(p.col, a * 0.48));
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(px, py, p.r * 3.4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Kelopak jatuh lembut pada fase 5-6
    const pVis = clamp01(atm.bloomWarmth * 0.68 + atm.finale * 0.85);
    for (const fp of FALLING_PETALS) {
      if (advancing) {
        fp.y += fp.vy * dt;
        fp.x += Math.sin(fp.ph) * fp.swayAmp * dt;
        fp.ph += fp.swayF * dt;
        fp.rot += fp.rotSpd * dt;
        if (fp.y > 1.06) {
          fp.y = -0.06;
          fp.x = 0.06 + Math.random() * 0.88;
        }
      }
      if (pVis <= 0.04) continue;
      const yFade = clamp01((0.96 - fp.y) / 0.14) * clamp01((fp.y + 0.04) / 0.12);
      const a = 0.78 * pVis * yFade;
      if (a < 0.04) continue;
      ctx.save();
      ctx.translate(fp.x * w, fp.y * h);
      ctx.rotate(fp.rot);
      ctx.scale(fp.scale, fp.scale);
      ctx.fillStyle = rgba(fp.col, a);
      ctx.beginPath();
      ctx.ellipse(0, 0, 11, 5.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  // ------------------------------------------------------------------------
  // Sinkronisasi Lirik & UI
  // ------------------------------------------------------------------------
  function updateLyrics(t) {
    if (!started) {
      elLyricText.style.opacity = "0";
      elLyricRule.style.opacity = "0";
      return;
    }
    let found = null;
    for (const entry of LYRICS) {
      if (t >= entry.time && t <= entry.end) {
        found = entry;
        break;
      }
    }
    if (!found) {
      elLyricText.style.opacity = "0";
      elLyricRule.style.opacity = "0";
      return;
    }

    const dur = Math.max(0.2, found.end - found.time);
    const fi = Math.min(0.65, dur * 0.35);
    const fo = Math.min(0.6, dur * 0.35);
    let alpha = 1;
    if (t < found.time + fi) alpha = easeOutCubic((t - found.time) / fi);
    else if (t > found.end - fo) alpha = easeOutCubic((found.end - t) / fo);

    const prog = (t - found.time) / dur;
    const lift = (1 - easeOutCubic(Math.min(1, prog / 0.18))) * 12;
    const drop = easeInCubic(Math.max(0, (prog - 0.84) / 0.16)) * 5;

    if (activeLyricText !== found.text) {
      activeLyricText = found.text;
      elLyricText.textContent = found.text;
      elLyricText.className = found.style === "quote" ? "lyric-text quote" : "lyric-text";
    }
    elLyricText.style.opacity = alpha.toFixed(3);
    elLyricText.style.transform = `translateY(${(lift + drop).toFixed(1)}px)`;

    if (found.style === "lyric") {
      elLyricRule.style.width = `${Math.round(Math.min(180, viewW * 0.3) * alpha)}px`;
      elLyricRule.style.opacity = (alpha * 0.52).toFixed(3);
    } else {
      elLyricRule.style.opacity = "0";
    }
  }

  function updateUI(t, phase) {
    const pct = clamp01(t / Math.max(0.01, duration)) * 100;
    if (!draggingSeek) {
      elProgFill.style.width = `${pct}%`;
      elProgKnob.style.left = `${pct}%`;
      elProgTrack.setAttribute("aria-valuenow", String(Math.round(pct)));
    }
    elTimeLabel.textContent = `${formatTime(t)} / ${formatTime(duration)}`;
    elPhaseLabel.textContent = `Fase ${phase.id} · ${phase.name}`;

    elIconPlay.hidden = playing;
    elIconPause.hidden = !playing;
    elIconVolOn.hidden = audio.muted || audio.volume <= 0.01;
    elIconVolOff.hidden = !elIconVolOn.hidden;

    if (started) {
      const idle = performance.now() - lastInteractMs;
      elPlayerBar.classList.add("visible");
      elPlayerBar.classList.toggle("dimmed", playing && !draggingSeek && idle > 4200);
    }
  }

  // ------------------------------------------------------------------------
  // Kontrol Audio
  // ------------------------------------------------------------------------
  function showNotice(msg) {
    elNotice.textContent = msg;
    elNotice.hidden = false;
  }

  function startExperience() {
    if (started) return;
    started = true;
    lastInteractMs = performance.now();
    motionTime = 0;
    fallbackClock = 0;
    elIntro.classList.add("hidden");
    elPlayerBar.classList.add("visible");
    audio.volume = Number(elVolSlider.value) || 0.9;
    audio.currentTime = 0;
    const pr = audio.play();
    if (pr && typeof pr.then === "function") {
      pr.then(() => {
        playing = true;
      }).catch(() => {
        audioFailed = true;
        playing = true;
        showNotice("Audio tidak dapat diputar otomatis — animasi berjalan dengan timer.");
      });
    } else {
      playing = true;
    }
  }

  function togglePlayPause() {
    lastInteractMs = performance.now();
    if (!started) {
      startExperience();
      return;
    }
    if (audioFailed) {
      if (fallbackClock >= duration - 0.05) fallbackClock = 0;
      playing = !playing;
      return;
    }
    if (audio.ended || getSongTime() >= duration - 0.05) {
      restart();
      return;
    }
    if (audio.paused) {
      audio.play().then(() => (playing = true)).catch(() => {});
    } else {
      audio.pause();
      playing = false;
    }
  }

  function restart() {
    lastInteractMs = performance.now();
    motionTime = 0;
    fallbackClock = 0;
    if (!audioFailed) {
      audio.currentTime = 0;
      audio.play().then(() => (playing = true)).catch(() => {});
    } else {
      playing = true;
    }
  }

  function seekToRatio(r) {
    lastInteractMs = performance.now();
    const target = clamp01(r) * duration;
    if (!audioFailed) {
      try {
        audio.currentTime = target;
      } catch (_) {}
    } else {
      fallbackClock = target;
    }
    elProgFill.style.width = `${clamp01(r) * 100}%`;
    elProgKnob.style.left = `${clamp01(r) * 100}%`;
    elProgTip.style.left = `${clamp01(r) * 100}%`;
    elProgTip.textContent = formatTime(target);
  }

  audio.addEventListener("loadedmetadata", () => {
    if (isFinite(audio.duration) && audio.duration > 1) duration = audio.duration;
  });
  audio.addEventListener("play", () => (playing = true));
  audio.addEventListener("pause", () => {
    if (!audioFailed) playing = false;
  });
  audio.addEventListener("ended", () => {
    playing = false;
  });
  audio.addEventListener("error", () => {
    audioFailed = true;
    showNotice("File audio gagal dimuat. Pastikan assets/audio/lilin_kecil.mp3 ikut ter-upload.");
  });

  elBtnStart.addEventListener("click", startExperience);
  elBtnPlayPause.addEventListener("click", togglePlayPause);
  elBtnRestart.addEventListener("click", restart);
  elBtnMute.addEventListener("click", () => {
    lastInteractMs = performance.now();
    audio.muted = !audio.muted;
  });
  elVolSlider.addEventListener("input", () => {
    lastInteractMs = performance.now();
    audio.volume = Number(elVolSlider.value);
    if (audio.volume > 0.01) audio.muted = false;
  });
  elBtnFs.addEventListener("click", () => {
    lastInteractMs = performance.now();
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  });
  document.addEventListener("fullscreenchange", () => {
    const fs = Boolean(document.fullscreenElement);
    elIconFsEnter.hidden = fs;
    elIconFsExit.hidden = !fs;
  });

  // Pointer / Touch Seek Bar
  function ratioFromClientX(clientX) {
    const rect = elProgTrack.getBoundingClientRect();
    return clamp01((clientX - rect.left) / Math.max(1, rect.width));
  }
  elProgTrack.addEventListener("pointerdown", (e) => {
    draggingSeek = true;
    elProgTrack.classList.add("dragging");
    elProgTrack.setPointerCapture?.(e.pointerId);
    seekToRatio(ratioFromClientX(e.clientX));
  });
  elProgTrack.addEventListener("pointermove", (e) => {
    const r = ratioFromClientX(e.clientX);
    elProgTip.style.left = `${r * 100}%`;
    elProgTip.textContent = formatTime(r * duration);
    if (draggingSeek) seekToRatio(r);
  });
  elProgTrack.addEventListener("pointerup", (e) => {
    draggingSeek = false;
    elProgTrack.classList.remove("dragging");
    elProgTrack.releasePointerCapture?.(e.pointerId);
  });
  elProgTrack.addEventListener("pointercancel", () => {
    draggingSeek = false;
    elProgTrack.classList.remove("dragging");
  });

  // Aktivitas user agar control bar muncul kembali
  ["pointermove", "pointerdown", "touchstart"].forEach((evt) => {
    window.addEventListener(evt, () => (lastInteractMs = performance.now()), { passive: true });
  });

  // Keyboard shortcuts desktop
  window.addEventListener("keydown", (e) => {
    if (e.code === "Space") {
      e.preventDefault();
      togglePlayPause();
    } else if (e.key === "r" || e.key === "R") {
      if (started) restart();
    } else if (e.key === "m" || e.key === "M") {
      audio.muted = !audio.muted;
      lastInteractMs = performance.now();
    } else if (e.key === "f" || e.key === "F") {
      if (document.documentElement.requestFullscreen) {
        if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
        else document.exitFullscreen().catch(() => {});
      }
    }
  });

  // ------------------------------------------------------------------------
  // Frame Loop Utama
  // ------------------------------------------------------------------------
  function frame(nowMs) {
    const dt = Math.min(0.05, Math.max(0, (nowMs - lastFrameMs) / 1000));
    lastFrameMs = nowMs;

    const advancing = !started || playing;
    if (advancing) motionTime += dt;
    if (started && audioFailed && playing) {
      fallbackClock = Math.min(duration, fallbackClock + dt);
      if (fallbackClock >= duration) playing = false;
    }

    const t = getSongTime();
    const phase = getCurrentPhase(t);

    const p1 = easeOutCubic(getPhaseProgress(1, t));
    const p2 = getPhaseProgress(2, t);
    const p3 = getPhaseProgress(3, t);
    const p4 = getPhaseProgress(4, t);
    const p5 = getPhaseProgress(5, t);
    const p6 = smoothstep(0, 1, getPhaseProgress(6, t));

    const atm = {
      warmth: clamp01(0.14 + smoothstep(0, duration * 0.82, t) * 0.4 + easeInOutCubic(p5) * 0.26 + p6 * 0.2),
      awake: started ? p1 : 0.45,
      candle: clamp01(0.32 + p1 * 0.28 + easeInOutCubic(p5) * 0.22 + p6 * 0.16 + Math.sin(motionTime * 2.8) * 0.035),
      bloomWarmth: easeInOutCubic(p5),
      finale: p6,
    };

    drawBackground(atm, motionTime);

    // Hanya gambar buket setelah tombol MULAI ditekan (intro bersih & romantis)
    if (started) {
      const sway = Math.sin(motionTime * 0.92) * 0.68 + Math.sin(motionTime * 0.43 + 1.1) * 0.32;
      const floatY = Math.sin(motionTime * 1.15) * (4 + 3.5 * p6);
      const ox = sway * (4 + 4.5 * p6);
      const oy = floatY * (0.35 + 0.65 * p6);

      // Framing adaptif (portrait HP maupun landscape desktop!)
      const isPortrait = viewH > viewW * 1.05;
      const targetScale = isPortrait
        ? Math.min((viewW * 0.92) / 700, (viewH * 0.62) / 760)
        : Math.min((viewW * 0.62) / 740, (viewH * 0.70) / 740);
      const centerX = viewW * 0.5;
      const centerY = isPortrait ? viewH * 0.42 : viewH * 0.43;

      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.scale(targetScale, targetScale);
      ctx.translate(-KNOT_X, -515);

      drawBackPaper(p1, ox, oy, atm.warmth);
      drawFillers(easeOutCubic(p4), ox, oy, motionTime, sway);

      const states = [
        { raw: clamp01(p3 / 0.72), ease: easeOutBackSoft(clamp01(p3 / 0.72), 0.5), bloom: 0.74 + 0.26 * easeOutCubic(clamp01(p3 / 0.72)) },
        { raw: clamp01(p2 / 0.85), ease: easeOutBackSoft(clamp01(p2 / 0.85), 0.55), bloom: 0.76 + 0.24 * easeOutCubic(p2) },
        { raw: clamp01((p3 - 0.24) / 0.74), ease: easeOutBackSoft(clamp01((p3 - 0.24) / 0.74), 0.5), bloom: 0.74 + 0.26 * easeOutCubic(clamp01((p3 - 0.24) / 0.74)) },
      ];
      for (const idx of [1, 0, 2]) {
        const st = states[idx];
        drawFlowerInBouquet(FLOWERS[idx], st.raw, st.ease, st.bloom, ox, oy, atm, motionTime, sway);
      }

      drawFrontPaper(easeInOutCubic(clamp01(p5 / 0.54)), easeInOutCubic(clamp01((p5 - 0.08) / 0.54)), ox, oy, atm.warmth);
      drawRibbon(
        easeInOutCubic(clamp01((p5 - 0.36) / 0.34)),
        easeOutBackSoft(clamp01((p5 - 0.58) / 0.42), 0.75),
        clamp01((p5 - 0.58) / 0.42),
        ox,
        oy,
        motionTime,
        sway
      );

      ctx.restore();
    }

    drawParticlesAndPetals(atm, motionTime, dt, advancing);
    drawVignette();

    updateLyrics(t);
    updateUI(t, phase);

    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
})();
