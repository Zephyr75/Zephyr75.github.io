// ============================================================
//  Looks for the presents page. Pick one in presents.js with
//  theme: "shire" | "hill" | "woodcut" | "classic"
//  (or try one out by adding ?theme=hill to the address)
// ============================================================
(() => {
  "use strict";

  // ---------- small drawing toolkit ----------
  function rng(seed) { // deterministic so the same gift always looks the same
    let a = 0;
    for (const c of String(seed)) a = (Math.imul(a ^ c.charCodeAt(0), 2654435761) + 0x9e3779b9) | 0;
    return () => {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const lerp = (a, b, t) => a + (b - a) * t;

  function fibres(ctx, w, h, r, n, colors, len) {
    ctx.save();
    ctx.lineCap = "round";
    for (let i = 0; i < n; i++) {
      const x = r() * w, y = r() * h, a = r() * Math.PI, l = (0.3 + r()) * len;
      ctx.strokeStyle = colors[(r() * colors.length) | 0];
      ctx.lineWidth = 0.4 + r() * 0.8;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + Math.cos(a) * l * 0.5 + (r() - 0.5) * 3, y + Math.sin(a) * l * 0.5 + (r() - 0.5) * 3, x + Math.cos(a) * l, y + Math.sin(a) * l);
      ctx.stroke();
    }
    ctx.restore();
  }

  function speckle(ctx, w, h, r, n, color, maxR) {
    ctx.save();
    ctx.fillStyle = color;
    for (let i = 0; i < n; i++) {
      ctx.beginPath();
      ctx.arc(r() * w, r() * h, r() * maxR + 0.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function blotches(ctx, w, h, r, n, color) {
    ctx.save();
    for (let i = 0; i < n; i++) {
      const x = r() * w, y = r() * h, R = (0.15 + r() * 0.35) * Math.max(w, h);
      const g = ctx.createRadialGradient(x, y, 0, x, y, R);
      g.addColorStop(0, color);
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    }
    ctx.restore();
  }

  function creases(ctx, w, h, r, n) {
    ctx.save();
    for (let i = 0; i < n; i++) {
      const vertical = r() > 0.5;
      const a = vertical ? [r() * w, -10] : [-10, r() * h];
      const b = vertical ? [a[0] + (r() - 0.5) * w * 0.5, h + 10] : [w + 10, a[1] + (r() - 0.5) * h * 0.4];
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = "rgba(255,255,255,.13)";
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
      ctx.strokeStyle = "rgba(0,0,0,.13)";
      ctx.beginPath(); ctx.moveTo(a[0] + 1.2, a[1] + 1.2); ctx.lineTo(b[0] + 1.2, b[1] + 1.2); ctx.stroke();
    }
    ctx.restore();
  }

  function vignette(ctx, w, h, strength) {
    const g = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.35, w / 2, h / 2, Math.max(w, h) * 0.75);
    g.addColorStop(0, "rgba(0,0,0,0)");
    g.addColorStop(1, `rgba(40,20,5,${strength})`);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }

  // A twisted cord from (x1,y1) to (x2,y2). stripes: [colorA, colorB] for baker's twine
  function cord(ctx, x1, y1, x2, y2, o, r) {
    const L = Math.hypot(x2 - x1, y2 - y1);
    const ang = Math.atan2(y2 - y1, x2 - x1);
    const W = o.width;
    const ph = r() * 10, amp = o.wobble ?? 1.2;
    const wob = (x) => Math.sin(x * 0.02 + ph) * amp + Math.sin(x * 0.07 + ph * 2) * amp * 0.4;
    ctx.save();
    ctx.translate(x1, y1);
    ctx.rotate(ang);
    // shadow + body
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.shadowColor = "rgba(0,0,0,.35)";
    ctx.shadowBlur = W * 0.8;
    ctx.shadowOffsetY = W * 0.35;
    ctx.strokeStyle = o.base;
    ctx.lineWidth = W;
    ctx.beginPath();
    for (let x = 0; x <= L; x += 4) x === 0 ? ctx.moveTo(x, wob(x)) : ctx.lineTo(x, wob(x));
    ctx.stroke();
    ctx.shadowColor = "transparent";
    // twist
    const step = W * 0.75;
    for (let x = 0, k = 0; x < L; x += step, k++) {
      const y = wob(x);
      ctx.lineWidth = o.stripes ? W * 0.42 : Math.max(0.6, W * 0.16);
      ctx.strokeStyle = o.stripes ? o.stripes[k % 2] : o.dark;
      ctx.beginPath();
      ctx.moveTo(x - W * 0.25, y - W * 0.42);
      ctx.lineTo(x + W * 0.25, y + W * 0.42);
      ctx.stroke();
    }
    // light along the top
    ctx.strokeStyle = o.light || "rgba(255,255,255,.25)";
    ctx.lineWidth = Math.max(0.5, W * 0.15);
    ctx.beginPath();
    for (let x = 0; x <= L; x += 4) x === 0 ? ctx.moveTo(x, wob(x) - W * 0.25) : ctx.lineTo(x, wob(x) - W * 0.25);
    ctx.stroke();
    ctx.restore();
  }

  // A cord bow: two loops and two tails
  function cordBow(ctx, x, y, s, o, r) {
    const loop = (dir) => {
      const pts = [];
      for (let t = 0; t <= 1.0001; t += 0.04) {
        const a = t * Math.PI * 2;
        const lx = dir * (s * 0.55 + Math.cos(a + Math.PI) * s * 0.55);
        const ly = Math.sin(a) * s * 0.28 - (dir > 0 ? s * 0.08 : s * 0.02);
        const rot = dir * -0.35;
        pts.push([x + lx * Math.cos(rot) - ly * Math.sin(rot), y + lx * Math.sin(rot) + ly * Math.cos(rot)]);
      }
      for (let i = 0; i < pts.length - 1; i++) cord(ctx, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], { ...o, wobble: 0 }, r);
    };
    cord(ctx, x, y, x - s * 0.35, y + s * 1.0, o, r);
    cord(ctx, x, y, x + s * 0.5, y + s * 0.9, o, r);
    loop(-1);
    loop(1);
    ctx.save();
    ctx.fillStyle = o.base;
    ctx.shadowColor = "rgba(0,0,0,.35)"; ctx.shadowBlur = 4;
    ctx.beginPath(); ctx.ellipse(x, y, o.width * 1.3, o.width * 1.1, 0.3, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function waxSeal(ctx, x, y, R, o, r) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate((r() - 0.5) * 0.5);
    const ph = [r() * 6, r() * 6, r() * 6];
    const edge = (a) => R * (1 + 0.05 * Math.sin(a * 5 + ph[0]) + 0.035 * Math.sin(a * 9 + ph[1]) + 0.02 * Math.sin(a * 17 + ph[2]));
    ctx.beginPath();
    for (let i = 0; i <= 64; i++) {
      const a = (i / 64) * Math.PI * 2;
      const e = edge(a);
      i === 0 ? ctx.moveTo(Math.cos(a) * e, Math.sin(a) * e) : ctx.lineTo(Math.cos(a) * e, Math.sin(a) * e);
    }
    ctx.closePath();
    ctx.shadowColor = "rgba(0,0,0,.45)";
    ctx.shadowBlur = R * 0.25;
    ctx.shadowOffsetY = R * 0.08;
    const g = ctx.createRadialGradient(-R * 0.3, -R * 0.35, R * 0.1, 0, 0, R * 1.1);
    g.addColorStop(0, o.light);
    g.addColorStop(0.6, o.color);
    g.addColorStop(1, o.dark);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.shadowColor = "transparent";
    // pressed ring
    ctx.lineWidth = R * 0.07;
    ctx.strokeStyle = o.dark;
    ctx.beginPath(); ctx.arc(0, 0, R * 0.7, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,.18)";
    ctx.beginPath(); ctx.arc(R * 0.02, R * 0.03, R * 0.74, Math.PI * 0.1, Math.PI * 0.9); ctx.stroke();
    // little leaves around the ring
    ctx.fillStyle = o.dark;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx.save();
      ctx.translate(Math.cos(a) * R * 0.84, Math.sin(a) * R * 0.84);
      ctx.rotate(a + Math.PI / 2);
      ctx.beginPath(); ctx.ellipse(0, 0, R * 0.035, R * 0.075, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    // embossed letter
    ctx.font = `${R * 0.9}px ${o.font}`;
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillStyle = "rgba(0,0,0,.45)"; ctx.fillText(o.letter, R * 0.03, R * 0.09);
    ctx.fillStyle = "rgba(255,255,255,.22)"; ctx.fillText(o.letter, -R * 0.03, R * 0.02);
    ctx.fillStyle = o.color; ctx.fillText(o.letter, 0, R * 0.055);
    ctx.restore();
  }

  function hollyLeaf(ctx, len, wid, o) {
    const n = 4, pts = [];
    for (let i = 0; i <= n; i++) pts.push(i / n);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    // upper edge, spikes outwards, curved notches inwards
    for (let i = 1; i <= n; i++) {
      const t0 = pts[i - 1], t1 = pts[i];
      const env = (t) => Math.sin(Math.PI * t) * wid;
      const tm = (t0 + t1) / 2;
      ctx.quadraticCurveTo(tm * len, -env(tm) * 0.55, t1 * len, -(env(t1) + (i < n ? wid * 0.18 : 0)));
    }
    for (let i = n; i >= 1; i--) {
      const t0 = pts[i], t1 = pts[i - 1];
      const env = (t) => Math.sin(Math.PI * t) * wid;
      const tm = (t0 + t1) / 2;
      ctx.quadraticCurveTo(tm * len, env(tm) * 0.55, t1 * len, env(t1) + (i > 1 ? wid * 0.18 : 0));
    }
    ctx.closePath();
    const g = ctx.createLinearGradient(0, -wid, 0, wid);
    g.addColorStop(0, o.leafLight);
    g.addColorStop(1, o.leaf);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.lineWidth = 0.8;
    ctx.strokeStyle = o.leafDark;
    ctx.stroke();
    ctx.strokeStyle = o.leafLight;
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(2, 0); ctx.quadraticCurveTo(len * 0.5, -wid * 0.08, len * 0.92, 0); ctx.stroke();
  }

  function holly(ctx, x, y, s, rot, o) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.shadowColor = "rgba(0,0,0,.35)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2;
    for (const [a, l] of [[-2.5, 1], [-0.6, 0.92], [1.6, 0.8]]) {
      ctx.save(); ctx.rotate(a); hollyLeaf(ctx, s * l, s * 0.3, o); ctx.restore();
    }
    for (const [bx, by] of [[0, -s * 0.08], [s * 0.12, s * 0.06], [-s * 0.1, s * 0.08]]) {
      const br = s * 0.09;
      const g = ctx.createRadialGradient(bx - br * 0.35, by - br * 0.35, br * 0.1, bx, by, br);
      g.addColorStop(0, o.berryLight);
      g.addColorStop(1, o.berry);
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2); ctx.fill();
      ctx.shadowColor = "transparent";
      ctx.fillStyle = "rgba(0,0,0,.5)";
      ctx.beginPath(); ctx.arc(bx + br * 0.3, by + br * 0.3, br * 0.12, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  function fitFont(ctx, text, maxW, size, fam, weight = "") {
    do { ctx.font = `${weight} ${size}px ${fam}`; size -= 1; } while (ctx.measureText(text).width > maxW && size > 8);
  }

  // A luggage-style label hanging from (ax, ay)
  function tag(ctx, ax, ay, x, y, w, h, rot, o, r) {
    const hx = x + Math.cos(rot) * w * 0.13 - Math.sin(rot) * h * 0.5;
    const hy = y + Math.sin(rot) * w * 0.13 + Math.cos(rot) * h * 0.5;
    ctx.save();
    ctx.strokeStyle = o.string;
    ctx.lineWidth = 1.4;
    ctx.shadowColor = "rgba(0,0,0,.3)"; ctx.shadowBlur = 2; ctx.shadowOffsetY = 1;
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.bezierCurveTo(ax - 10, ay + 30, hx + 20, hy - 30, hx, hy);
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    const c = h * 0.28;
    ctx.beginPath();
    ctx.moveTo(c, 0); ctx.lineTo(w, 0); ctx.lineTo(w, h); ctx.lineTo(c, h); ctx.lineTo(0, h - c); ctx.lineTo(0, c);
    ctx.closePath();
    ctx.shadowColor = "rgba(0,0,0,.4)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3;
    ctx.fillStyle = o.paper;
    ctx.fill();
    ctx.shadowColor = "transparent";
    ctx.save(); ctx.clip();
    fibres(ctx, w, h, r, 60, ["rgba(90,60,20,.12)", "rgba(255,255,255,.2)"], 8);
    ctx.restore();
    if (o.border) {
      ctx.strokeStyle = o.border; ctx.lineWidth = 1.5;
      ctx.beginPath();
      const i = 5;
      ctx.moveTo(c + i * 0.6, i); ctx.lineTo(w - i, i); ctx.lineTo(w - i, h - i); ctx.lineTo(c + i * 0.6, h - i); ctx.lineTo(i, h - c); ctx.lineTo(i, c);
      ctx.closePath(); ctx.stroke();
    }
    // reinforced hole
    ctx.fillStyle = o.ring;
    ctx.beginPath(); ctx.arc(w * 0.13, h * 0.5, h * 0.13, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = o.hole;
    ctx.beginPath(); ctx.arc(w * 0.13, h * 0.5, h * 0.06, 0, Math.PI * 2); ctx.fill();
    // writing
    ctx.fillStyle = o.ink;
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    fitFont(ctx, o.line1, w * 0.68, h * 0.38, o.font, o.weight || "");
    ctx.fillText(o.line1, w * 0.6, h * 0.42);
    if (o.line2) {
      ctx.font = `${h * 0.2}px ${o.font2 || o.font}`;
      ctx.globalAlpha = 0.8;
      ctx.fillText(o.line2, w * 0.6, h * 0.76);
    }
    ctx.restore();
    return { hx, hy };
  }

  // ======================================================
  //  THEME 1 · "Shire" — brown paper, twine, wax seal, holly
  // ======================================================
  const SHIRE_PAPERS = [
    { kind: "kraft", base: "#a47b52", seal: ["#8c1c1c", "#5e0f10", "#b3392f"] },
    { kind: "map",   base: "#d8c193", seal: ["#2f4a2c", "#1b2e1a", "#4c6b45"] },
    { kind: "kraft", base: "#8a6443", seal: ["#a8802a", "#6e5216", "#cfa94a"] },
    { kind: "kraft", base: "#b89470", seal: ["#2f4a2c", "#1b2e1a", "#4c6b45"] },
    { kind: "map",   base: "#cfb487", seal: ["#8c1c1c", "#5e0f10", "#b3392f"] },
  ];

  function mapMarks(ctx, w, h, r) {
    ctx.save();
    const ink = "rgba(70,48,25,.55)";
    ctx.strokeStyle = ink; ctx.fillStyle = ink; ctx.lineCap = "round";
    // coastline-ish contour lines
    for (let k = 0; k < 3; k++) {
      const cx = w * (0.25 + r() * 0.5), cy = h * (0.25 + r() * 0.5), R = Math.min(w, h) * (0.35 + k * 0.08);
      const ph = [r() * 6, r() * 6];
      ctx.lineWidth = k === 0 ? 1.4 : 0.7;
      ctx.setLineDash(k === 2 ? [3, 4] : []);
      ctx.beginPath();
      for (let i = 0; i <= 90; i++) {
        const a = (i / 90) * Math.PI * 2;
        const rr = R * (1 + 0.18 * Math.sin(a * 3 + ph[0]) + 0.08 * Math.sin(a * 7 + ph[1]));
        i ? ctx.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 1.2) : ctx.moveTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 1.2);
      }
      ctx.stroke();
    }
    ctx.setLineDash([]);
    // hills
    const hx = w * (0.15 + r() * 0.2), hy = h * (0.15 + r() * 0.15);
    for (let i = 0; i < 7; i++) {
      const x = hx + (i % 4) * 22 + r() * 6, y = hy + Math.floor(i / 4) * 16 + r() * 4;
      ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.moveTo(x - 9, y); ctx.quadraticCurveTo(x, y - 12, x + 9, y); ctx.stroke();
      ctx.lineWidth = 0.6;
      for (let j = 0; j < 3; j++) { ctx.beginPath(); ctx.moveTo(x + 1 + j * 2.5, y - 6 + j * 2); ctx.lineTo(x + 3 + j * 2.5, y - 1); ctx.stroke(); }
    }
    // trees
    const tx = w * (0.55 + r() * 0.25), ty = h * (0.68 + r() * 0.15);
    for (let i = 0; i < 12; i++) {
      const x = tx + (r() - 0.5) * 70, y = ty + (r() - 0.5) * 40;
      ctx.lineWidth = 0.9;
      ctx.beginPath(); ctx.arc(x, y - 5, 3.5, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x, y - 1.5); ctx.lineTo(x, y + 3); ctx.stroke();
    }
    // a dotted path wandering across
    ctx.lineWidth = 1.2; ctx.setLineDash([1, 5]);
    ctx.beginPath(); ctx.moveTo(-5, h * (0.3 + r() * 0.4));
    ctx.bezierCurveTo(w * 0.3, h * r(), w * 0.6, h * r(), w + 5, h * (0.3 + r() * 0.4));
    ctx.stroke(); ctx.setLineDash([]);
    // compass
    const cx = w * 0.82, cy = h * 0.14, R = Math.min(w, h) * 0.07;
    ctx.lineWidth = 0.8;
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, R * 0.8, 0, Math.PI * 2); ctx.stroke();
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2 - Math.PI / 2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * R * 1.25, cy + Math.sin(a) * R * 1.25);
      ctx.lineTo(cx + Math.cos(a + 0.5) * R * 0.25, cy + Math.sin(a + 0.5) * R * 0.25);
      ctx.lineTo(cx + Math.cos(a - 0.5) * R * 0.25, cy + Math.sin(a - 0.5) * R * 0.25);
      ctx.closePath();
      i === 0 ? ctx.fill() : ctx.stroke();
    }
    ctx.font = `italic ${R * 0.6}px "IM Fell English", serif`;
    ctx.textAlign = "center";
    ctx.fillText("N", cx, cy - R * 1.45);
    ctx.restore();
  }

  function drawShire(ctx, w, h, g) {
    const r = rng(g.seed);
    const p = SHIRE_PAPERS[g.paperIndex % SHIRE_PAPERS.length];
    ctx.fillStyle = p.base;
    ctx.fillRect(0, 0, w, h);
    blotches(ctx, w, h, r, 5, p.kind === "map" ? "rgba(120,80,30,.18)" : "rgba(60,35,10,.18)");
    fibres(ctx, w, h, r, 900, ["rgba(60,35,15,.18)", "rgba(255,235,200,.16)", "rgba(40,25,10,.12)"], 14);
    speckle(ctx, w, h, r, 220, "rgba(50,30,10,.25)", 0.8);
    if (p.kind === "map") mapMarks(ctx, w, h, r);
    creases(ctx, w, h, r, 4);
    vignette(ctx, w, h, 0.35);

    const kx = w * (0.52 + (r() - 0.5) * 0.08), ky = h * (0.4 + (r() - 0.5) * 0.06);
    const tw = { width: Math.max(3.5, w * 0.012), base: "#cdb68c", dark: "rgba(90,65,30,.6)", light: "rgba(255,245,220,.45)" };
    cord(ctx, kx + (r() - 0.5) * 20, -10, kx + (r() - 0.5) * 20, h + 10, tw, r);
    cord(ctx, kx + (r() - 0.5) * 20, -10, kx + (r() - 0.5) * 20, h + 10, tw, r);
    cord(ctx, -10, ky + (r() - 0.5) * 16, w + 10, ky + (r() - 0.5) * 16, tw, r);
    cord(ctx, -10, ky + (r() - 0.5) * 16, w + 10, ky + (r() - 0.5) * 16, tw, r);

    holly(ctx, kx - w * 0.05, ky - h * 0.03, w * 0.2, -0.5 + r() * 0.3, {
      leaf: "#24451f", leafDark: "#132a10", leafLight: "#3f6b34", berry: "#8f1414", berryLight: "#e0473b",
    });
    cordBow(ctx, kx, ky, w * 0.1, tw, r);
    waxSeal(ctx, kx + w * 0.02, ky + w * 0.01, w * 0.1, {
      color: p.seal[0], dark: p.seal[1], light: p.seal[2], letter: g.initial, font: '"IM Fell English", Georgia, serif',
    }, r);

    tag(ctx, kx - w * 0.04, ky + w * 0.06, w * 0.08, h * 0.66, w * 0.46, w * 0.2, -0.12 + r() * 0.08, {
      paper: "#efe3c8", ink: "#2b1d10", ring: "#cbb48a", hole: "#5c4126", string: "#cdb68c",
      font: '"La Belle Aurore", "Segoe Script", cursive', line1: `for ${g.name}`,
      font2: '"IM Fell English", Georgia, serif', line2: `parcel no. ${g.number}`,
    }, r);
  }

  // ======================================================
  //  THEME 2 · "Under the Hill" — embroidered cloth, velvet ribbon
  // ======================================================
  const HILL_CLOTHS = [
    { base: "#2d4a33", thread: "#d9b25c", ribbon: "#7a1f24", ribbonDark: "#4d1115", ribbonLight: "#a5373a" },
    { base: "#6a2327", thread: "#e3c27a", ribbon: "#2b4a31", ribbonDark: "#18301d", ribbonLight: "#3f6b47" },
    { base: "#8a6a2b", thread: "#f0e2bf", ribbon: "#2b4a31", ribbonDark: "#18301d", ribbonLight: "#3f6b47" },
    { base: "#263b4a", thread: "#d9b25c", ribbon: "#7a1f24", ribbonDark: "#4d1115", ribbonLight: "#a5373a" },
  ];

  function stitch(ctx, x1, y1, x2, y2, thread) {
    ctx.strokeStyle = "rgba(0,0,0,.35)";
    ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(x1 + 0.6, y1 + 0.8); ctx.lineTo(x2 + 0.6, y2 + 0.8); ctx.stroke();
    ctx.strokeStyle = thread;
    ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,.35)";
    ctx.lineWidth = 0.6;
    ctx.beginPath(); ctx.moveTo(x1, y1 - 0.4); ctx.lineTo(x2, y2 - 0.4); ctx.stroke();
  }

  function stitchedLine(ctx, pts, thread, len = 7, gap = 4) {
    for (let i = 0; i < pts.length - 1; i++) {
      const [ax, ay] = pts[i], [bx, by] = pts[i + 1];
      const L = Math.hypot(bx - ax, by - ay);
      for (let d = 0; d < L - 1; d += len + gap) {
        const t0 = d / L, t1 = Math.min(1, (d + len) / L);
        stitch(ctx, lerp(ax, bx, t0), lerp(ay, by, t0), lerp(ax, bx, t1), lerp(ay, by, t1), thread);
      }
    }
  }

  function snowflakeStitch(ctx, x, y, s, thread) {
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      stitch(ctx, x, y, x + Math.cos(a) * s, y + Math.sin(a) * s, thread);
      const bx = x + Math.cos(a) * s * 0.6, by = y + Math.sin(a) * s * 0.6;
      stitch(ctx, bx, by, bx + Math.cos(a + 0.7) * s * 0.3, by + Math.sin(a + 0.7) * s * 0.3, thread);
      stitch(ctx, bx, by, bx + Math.cos(a - 0.7) * s * 0.3, by + Math.sin(a - 0.7) * s * 0.3, thread);
    }
  }

  function leafStitch(ctx, x, y, s, a, thread) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(a);
    const pts = [];
    for (let t = 0; t <= 1.001; t += 0.125) pts.push([t * s, -Math.sin(Math.PI * t) * s * 0.3]);
    for (let t = 1; t >= -0.001; t -= 0.125) pts.push([t * s, Math.sin(Math.PI * t) * s * 0.3]);
    for (let i = 0; i < pts.length - 1; i++) stitch(ctx, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], thread);
    stitch(ctx, 0, 0, s * 0.85, 0, thread);
    ctx.restore();
  }

  function velvetBand(ctx, x, y, w, h, c, vertical) {
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,.45)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3;
    ctx.fillStyle = c.ribbon;
    ctx.fillRect(x, y, w, h);
    ctx.shadowColor = "transparent";
    const g = vertical ? ctx.createLinearGradient(x, 0, x + w, 0) : ctx.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, c.ribbonDark);
    g.addColorStop(0.2, "rgba(0,0,0,0)");
    g.addColorStop(0.45, "rgba(255,255,255,.08)");
    g.addColorStop(0.8, "rgba(0,0,0,0)");
    g.addColorStop(1, c.ribbonDark);
    ctx.fillStyle = g;
    ctx.fillRect(x, y, w, h);
    ctx.restore();
  }

  function velvetBow(ctx, cx, cy, b, c) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.shadowColor = "rgba(0,0,0,.45)"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 4;
    ctx.fillStyle = c.ribbonDark;
    for (const dir of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(dir * b * 0.2, b * 0.7, dir * b * 0.6, b * 1.25);
      ctx.lineTo(dir * b * 0.35, b * 1.1);
      ctx.lineTo(dir * b * 0.28, b * 1.32);
      ctx.quadraticCurveTo(dir * b * 0.05, b * 0.7, 0, 0);
      ctx.fill();
    }
    for (const dir of [-1, 1]) {
      const g = ctx.createRadialGradient(dir * b * 0.7, -b * 0.25, b * 0.05, dir * b * 0.6, -b * 0.1, b * 0.9);
      g.addColorStop(0, c.ribbonLight);
      g.addColorStop(1, c.ribbon);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(dir * b * 0.4, -b * 0.95, dir * b * 1.35, -b * 0.75, dir * b * 1.05, b * 0.12);
      ctx.bezierCurveTo(dir * b * 0.85, b * 0.4, dir * b * 0.35, b * 0.25, 0, 0);
      ctx.fill();
      ctx.shadowColor = "transparent";
      ctx.fillStyle = "rgba(0,0,0,.28)";
      ctx.beginPath();
      ctx.moveTo(dir * b * 0.12, -b * 0.03);
      ctx.bezierCurveTo(dir * b * 0.45, -b * 0.5, dir * b * 0.95, -b * 0.4, dir * b * 0.82, 0);
      ctx.bezierCurveTo(dir * b * 0.55, b * 0.04, dir * b * 0.3, 0, dir * b * 0.12, -b * 0.03);
      ctx.fill();
      ctx.shadowColor = "rgba(0,0,0,.45)";
    }
    ctx.fillStyle = c.ribbon;
    ctx.beginPath(); ctx.roundRect ? ctx.roundRect(-b * 0.22, -b * 0.2, b * 0.44, b * 0.4, b * 0.1) : ctx.rect(-b * 0.22, -b * 0.2, b * 0.44, b * 0.4); ctx.fill();
    ctx.restore();
  }

  function drawHill(ctx, w, h, g) {
    const r = rng(g.seed);
    const c = HILL_CLOTHS[g.paperIndex % HILL_CLOTHS.length];
    ctx.fillStyle = c.base;
    ctx.fillRect(0, 0, w, h);
    // weave
    ctx.save();
    for (let y = 0; y < h; y += 2.2) { ctx.fillStyle = `rgba(0,0,0,${0.05 + r() * 0.05})`; ctx.fillRect(0, y, w, 1); }
    for (let x = 0; x < w; x += 2.2) { ctx.fillStyle = `rgba(255,255,255,${0.02 + r() * 0.035})`; ctx.fillRect(x, 0, 1, h); }
    ctx.restore();
    fibres(ctx, w, h, r, 400, ["rgba(255,255,255,.07)", "rgba(0,0,0,.12)"], 6);
    blotches(ctx, w, h, r, 3, "rgba(0,0,0,.14)");
    // embroidered border
    const m = 16;
    stitchedLine(ctx, [[m, m], [w - m, m], [w - m, h - m], [m, h - m], [m, m]], c.thread, 6, 4);
    stitchedLine(ctx, [[m + 8, m + 8], [w - m - 8, m + 8], [w - m - 8, h - m - 8], [m + 8, h - m - 8], [m + 8, m + 8]], c.thread, 2, 5);
    for (const [x, y, a] of [[m + 22, m + 22, 0.8], [w - m - 22, m + 22, 2.35], [w - m - 22, h - m - 22, -2.35], [m + 22, h - m - 22, -0.8]]) {
      leafStitch(ctx, x, y, 22, a, c.thread);
      leafStitch(ctx, x, y, 16, a + 0.9, c.thread);
      leafStitch(ctx, x, y, 16, a - 0.9, c.thread);
    }
    // scattered snowflakes
    for (let i = 0; i < 9; i++) {
      const x = w * (0.12 + r() * 0.76), y = h * (0.1 + r() * 0.8);
      if (Math.abs(x - w / 2) < w * 0.12 || Math.abs(y - h * 0.42) < h * 0.08) continue;
      snowflakeStitch(ctx, x, y, 7 + r() * 6, c.thread);
    }
    // velvet ribbon + bow
    const rw = w * 0.12, cx = w / 2, cy = h * 0.42;
    velvetBand(ctx, cx - rw / 2, 0, rw, h, c, true);
    velvetBand(ctx, 0, cy - rw / 2, w, rw, c, false);
    velvetBow(ctx, cx, cy, w * 0.17, c);
    vignette(ctx, w, h, 0.4);

    tag(ctx, cx - w * 0.03, cy + w * 0.05, w * 0.07, h * 0.64, w * 0.46, w * 0.2, -0.09 + r() * 0.06, {
      paper: "#efe3c8", ink: "#2a1c10", ring: c.thread, hole: "#3a2a1a", string: c.thread, border: "rgba(90,60,30,.35)",
      font: '"La Belle Aurore", "Segoe Script", cursive', line1: `for ${g.name}`,
      font2: '"Cormorant Garamond", Georgia, serif', line2: `— no. ${g.number} —`,
    }, r);
  }

  // ======================================================
  //  THEME 3 · "Woodcut" — two-colour block-printed paper
  // ======================================================
  const WOOD = { paper: "#f1e6cc", red: "#b2382c", green: "#26402f" };

  function layer(w, h) {
    const c = document.createElement("canvas");
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    c.width = Math.ceil(w * dpr); c.height = Math.ceil(h * dpr);
    // software canvas: Firefox's GPU canvas turned the detailed icons into spiky blobs
    const x = c.getContext("2d", { willReadFrequently: true });
    x.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { c, x };
  }

  function roughen(x, w, h, r, n) { // knock tiny holes out of the ink, like a worn block
    x.save();
    x.globalCompositeOperation = "destination-out";
    for (let i = 0; i < n; i++) {
      const px = r() * w, py = r() * h;
      x.globalAlpha = 0.4 + r() * 0.6;
      x.beginPath();
      if (r() < 0.7) x.arc(px, py, 0.3 + r() * 1.1, 0, Math.PI * 2);
      else { x.ellipse(px, py, 0.4, 2 + r() * 5, r() * Math.PI, 0, Math.PI * 2); }
      x.fill();
    }
    x.restore();
  }

  const MOTIFS = {
    tree(x, cx, cy, s) {
      for (let i = 0; i < 3; i++) {
        const top = cy - s * 0.55 + i * s * 0.3, wid = s * (0.28 + i * 0.12);
        x.beginPath(); x.moveTo(cx, top); x.lineTo(cx + wid, top + s * 0.42); x.lineTo(cx - wid, top + s * 0.42); x.closePath(); x.fill();
      }
      x.fillRect(cx - s * 0.06, cy + s * 0.43, s * 0.12, s * 0.15);
    },
    mushroom(x, cx, cy, s) {
      x.beginPath(); x.ellipse(cx, cy, s * 0.42, s * 0.32, 0, Math.PI, 0); x.closePath(); x.fill();
      x.beginPath(); x.moveTo(cx - s * 0.12, cy); x.quadraticCurveTo(cx - s * 0.16, cy + s * 0.3, cx - s * 0.14, cy + s * 0.38);
      x.lineTo(cx + s * 0.14, cy + s * 0.38); x.quadraticCurveTo(cx + s * 0.16, cy + s * 0.3, cx + s * 0.12, cy); x.fill();
      x.save(); x.globalCompositeOperation = "destination-out";
      for (const [dx, dy, rr] of [[-0.2, -0.12, 0.06], [0.05, -0.22, 0.05], [0.22, -0.08, 0.055], [-0.02, -0.05, 0.04]]) {
        x.beginPath(); x.arc(cx + dx * s, cy + dy * s, rr * s, 0, Math.PI * 2); x.fill();
      }
      x.restore();
    },
    star(x, cx, cy, s) {
      x.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? s * 0.16 : s * 0.4;
        x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr);
      }
      x.closePath(); x.fill();
    },
    door(x, cx, cy, s) {
      x.lineWidth = s * 0.09;
      x.beginPath(); x.arc(cx, cy, s * 0.36, 0, Math.PI * 2); x.stroke();
      x.beginPath(); x.arc(cx, cy, s * 0.07, 0, Math.PI * 2); x.fill();
      x.lineWidth = s * 0.03;
      for (const dx of [-0.18, 0.18]) {
        const half = Math.sqrt(0.27 * 0.27 - dx * dx) * s;
        x.beginPath(); x.moveTo(cx + dx * s, cy - half); x.lineTo(cx + dx * s, cy + half); x.stroke();
      }
    },
    sprig(x, cx, cy, s) {
      x.lineWidth = s * 0.05;
      x.beginPath(); x.moveTo(cx - s * 0.35, cy + s * 0.25); x.quadraticCurveTo(cx, cy, cx + s * 0.35, cy - s * 0.25); x.stroke();
      for (let i = 0; i < 4; i++) {
        const t = 0.2 + i * 0.2, px = cx - s * 0.35 + t * s * 0.7, py = cy + s * 0.25 - t * s * 0.5;
        for (const side of [-1, 1]) {
          x.beginPath(); x.ellipse(px + side * s * 0.06, py - s * 0.08 * side, s * 0.04, s * 0.11, 0.6 + side * 0.9, 0, Math.PI * 2); x.fill();
        }
      }
    },
  };

  const WOOD_SETS = [
    [["tree", "green"], ["mushroom", "red"], ["star", "red"], ["door", "green"]],
    [["sprig", "green"], ["star", "red"], ["tree", "green"], ["mushroom", "red"]],
    [["door", "red"], ["tree", "green"], ["star", "green"], ["mushroom", "red"]],
  ];

  function drawWoodcut(ctx, w, h, g) {
    const r = rng(g.seed);
    const set = WOOD_SETS[g.paperIndex % WOOD_SETS.length];
    ctx.fillStyle = WOOD.paper;
    ctx.fillRect(0, 0, w, h);
    fibres(ctx, w, h, r, 500, ["rgba(120,90,40,.12)", "rgba(255,255,255,.3)"], 10);
    blotches(ctx, w, h, r, 3, "rgba(150,110,50,.1)");

    const inks = { red: layer(w, h), green: layer(w, h) };
    inks.red.x.fillStyle = inks.red.x.strokeStyle = WOOD.red;
    inks.green.x.fillStyle = inks.green.x.strokeStyle = WOOD.green;
    const s = w / 4.2;
    let row = 0;
    for (let y = s * 0.4; y < h + s; y += s * 0.95, row++) {
      let col = 0;
      for (let x = (row % 2 ? s * 0.5 : 0) + s * 0.25; x < w + s; x += s, col++) {
        const [motif, color] = set[(col + row * 2) % set.length];
        const L = inks[color];
        L.x.save();
        L.x.translate(x + (r() - 0.5) * 3, y + (r() - 0.5) * 3);
        L.x.rotate((r() - 0.5) * 0.12);
        MOTIFS[motif](L.x, 0, 0, s * 0.62);
        L.x.restore();
      }
    }
    for (const k of ["red", "green"]) roughen(inks[k].x, w, h, r, 2600);
    ctx.save();
    ctx.globalAlpha = 0.92;
    ctx.drawImage(inks.green.c, 0, 0, w, h);
    ctx.drawImage(inks.red.c, 1.5, -1, w, h); // a little out of register, like a real print
    ctx.restore();

    // baker's twine
    const tw = { width: Math.max(3, w * 0.011), base: "#f4ede0", stripes: [WOOD.red, "#f4ede0"], light: "rgba(255,255,255,.3)", wobble: 1 };
    const kx = w * 0.5, ky = h * 0.43;
    cord(ctx, kx - 4, -10, kx + 3, h + 10, tw, r);
    cord(ctx, kx + 5, -10, kx - 2, h + 10, tw, r);
    cord(ctx, -10, ky - 3, w + 10, ky + 4, tw, r);
    cord(ctx, -10, ky + 5, w + 10, ky - 1, tw, r);
    cordBow(ctx, kx, ky, w * 0.11, tw, r);

    tag(ctx, kx - w * 0.02, ky + w * 0.05, w * 0.1, h * 0.65, w * 0.46, w * 0.2, -0.07 + r() * 0.06, {
      paper: "#f7f0de", ink: WOOD.green, ring: WOOD.red, hole: "#5a3a2a", string: WOOD.red, border: WOOD.red,
      font: '"Alegreya SC", Georgia, serif', weight: "800", line1: `${g.name}`,
      font2: '"Alegreya", Georgia, serif', line2: `no. ${g.number}`,
    }, r);
  }

  // ======================================================
  //  THEME 4 · "A Long-Awaited Christmas" — woodcut print + Middle-earth
  //  Three variations: awaited (cream), awaited-gold (green & gold), awaited-map
  // ======================================================
  const ELVISH = "t$7T z7T8t#8"; // "merry christmas" in Tengwar (Tengwar Annatar key bindings)
  const TENGWAR = '"Tengwar Annatar"';

  const cut = (x, fn) => { x.save(); x.globalCompositeOperation = "destination-out"; fn(); x.restore(); };

  Object.assign(MOTIFS, {
    ring(x, cx, cy, s) { // a plain gold band, seen at a slant
      x.beginPath(); x.ellipse(cx, cy, s * 0.4, s * 0.27, -0.3, 0, Math.PI * 2); x.fill();
      cut(x, () => {
        x.beginPath(); x.ellipse(cx + s * 0.01, cy + s * 0.02, s * 0.29, s * 0.17, -0.3, 0, Math.PI * 2); x.fill();
        x.lineWidth = s * 0.025; x.lineCap = "round";
        x.beginPath(); x.ellipse(cx, cy, s * 0.35, s * 0.225, -0.3, Math.PI * 1.1, Math.PI * 1.55); x.stroke();
      });
    },
    leaf(x, cx, cy, s) { // a leaf-shaped cloak brooch
      x.save(); x.translate(cx, cy); x.rotate(-0.6);
      x.beginPath(); x.moveTo(0, -s * 0.45);
      x.bezierCurveTo(s * 0.28, -s * 0.25, s * 0.28, s * 0.2, 0, s * 0.38);
      x.bezierCurveTo(-s * 0.28, s * 0.2, -s * 0.28, -s * 0.25, 0, -s * 0.45); x.fill();
      x.fillRect(-s * 0.025, s * 0.34, s * 0.05, s * 0.14);
      cut(x, () => {
        x.lineWidth = s * 0.035; x.lineCap = "round";
        x.beginPath(); x.moveTo(0, -s * 0.33); x.lineTo(0, s * 0.3); x.stroke();
        for (let i = 0; i < 4; i++) {
          const y = -s * 0.2 + i * s * 0.13;
          x.beginPath(); x.moveTo(0, y + s * 0.06); x.lineTo(s * 0.14, y - s * 0.02); x.stroke();
          x.beginPath(); x.moveTo(0, y + s * 0.06); x.lineTo(-s * 0.14, y - s * 0.02); x.stroke();
        }
      });
      x.restore();
    },
    pipe(x, cx, cy, s) {
      x.lineCap = "round";
      x.beginPath();
      x.moveTo(cx - s * 0.16, cy - s * 0.05); x.lineTo(cx - s * 0.13, cy + s * 0.18);
      x.quadraticCurveTo(cx - s * 0.02, cy + s * 0.28, cx + s * 0.06, cy + s * 0.18);
      x.lineTo(cx + s * 0.08, cy - s * 0.05); x.closePath(); x.fill();
      x.lineWidth = s * 0.06;
      x.beginPath(); x.moveTo(cx + s * 0.05, cy + s * 0.14); x.quadraticCurveTo(cx + s * 0.25, cy + s * 0.22, cx + s * 0.42, cy + s * 0.02); x.stroke();
      x.lineWidth = s * 0.035;
      x.beginPath(); x.moveTo(cx - s * 0.05, cy - s * 0.12);
      x.bezierCurveTo(cx - s * 0.2, cy - s * 0.25, cx + s * 0.08, cy - s * 0.3, cx - s * 0.06, cy - s * 0.45); x.stroke();
      x.beginPath(); x.arc(cx + s * 0.06, cy - s * 0.42, s * 0.05, 0, Math.PI * 1.5); x.stroke();
    },
    tankard(x, cx, cy, s) {
      x.fillRect(cx - s * 0.2, cy - s * 0.18, s * 0.34, s * 0.48);
      x.lineWidth = s * 0.07;
      x.beginPath(); x.arc(cx + s * 0.16, cy + s * 0.06, s * 0.12, -Math.PI / 2, Math.PI / 2); x.stroke();
      for (const [dx, r] of [[-0.14, 0.09], [-0.03, 0.11], [0.09, 0.09]]) { x.beginPath(); x.arc(cx + dx * s, cy - s * 0.2, r * s, 0, Math.PI * 2); x.fill(); }
      cut(x, () => { for (const dx of [-0.1, 0.0, 0.1]) x.fillRect(cx + dx * s - s * 0.015, cy - s * 0.04, s * 0.03, s * 0.28); });
    },
    mountain(x, cx, cy, s) {
      x.beginPath(); x.moveTo(cx - s * 0.48, cy + s * 0.3); x.lineTo(cx - s * 0.05, cy - s * 0.4); x.lineTo(cx + s * 0.18, cy - s * 0.05);
      x.lineTo(cx + s * 0.28, cy - s * 0.18); x.lineTo(cx + s * 0.5, cy + s * 0.3); x.closePath(); x.fill();
      cut(x, () => {
        x.beginPath(); x.moveTo(cx - s * 0.2, cy - s * 0.15); x.lineTo(cx - s * 0.05, cy - s * 0.36); x.lineTo(cx + s * 0.08, cy - s * 0.17);
        x.lineTo(cx + s * 0.02, cy - s * 0.2); x.lineTo(cx - s * 0.06, cy - s * 0.12); x.lineTo(cx - s * 0.12, cy - s * 0.19); x.closePath(); x.fill();
        x.lineWidth = s * 0.025;
        for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(cx + s * (0.05 + i * 0.08), cy - s * 0.02 + i * s * 0.04); x.lineTo(cx + s * (0.1 + i * 0.08), cy + s * 0.25); x.stroke(); }
      });
    },
    sword(x, cx, cy, s) {
      x.save(); x.translate(cx, cy); x.rotate(0.5);
      x.beginPath(); x.moveTo(0, -s * 0.48); x.lineTo(s * 0.05, -s * 0.38); x.lineTo(s * 0.045, s * 0.12); x.lineTo(-s * 0.045, s * 0.12); x.lineTo(-s * 0.05, -s * 0.38); x.closePath(); x.fill();
      x.fillRect(-s * 0.17, s * 0.12, s * 0.34, s * 0.05);
      x.fillRect(-s * 0.03, s * 0.17, s * 0.06, s * 0.2);
      x.beginPath(); x.arc(0, s * 0.4, s * 0.05, 0, Math.PI * 2); x.fill();
      cut(x, () => { x.lineWidth = s * 0.015; x.beginPath(); x.moveTo(0, -s * 0.36); x.lineTo(0, s * 0.08); x.stroke(); });
      x.restore();
    },
    lantern(x, cx, cy, s) {
      x.lineWidth = s * 0.04;
      x.beginPath(); x.arc(cx, cy - s * 0.38, s * 0.07, 0, Math.PI * 2); x.stroke();
      x.beginPath(); x.moveTo(cx - s * 0.12, cy - s * 0.3); x.lineTo(cx + s * 0.12, cy - s * 0.3); x.lineTo(cx + s * 0.2, cy - s * 0.2); x.lineTo(cx - s * 0.2, cy - s * 0.2); x.closePath(); x.fill();
      x.fillRect(cx - s * 0.18, cy - s * 0.2, s * 0.36, s * 0.46);
      x.fillRect(cx - s * 0.22, cy + s * 0.26, s * 0.44, s * 0.07);
      cut(x, () => {
        x.fillRect(cx - s * 0.13, cy - s * 0.14, s * 0.26, s * 0.34);
      });
      x.fillRect(cx - s * 0.015, cy - s * 0.14, s * 0.03, s * 0.34);
      x.beginPath(); x.moveTo(cx - s * 0.06, cy + s * 0.12); x.quadraticCurveTo(cx - s * 0.06, cy - s * 0.02, cx, cy - s * 0.08); x.quadraticCurveTo(cx + s * 0.06, cy - s * 0.02, cx + s * 0.06, cy + s * 0.12); x.closePath(); x.fill();
    },
    acorn(x, cx, cy, s) {
      x.beginPath(); x.ellipse(cx, cy + s * 0.08, s * 0.18, s * 0.25, 0, 0, Math.PI * 2); x.fill();
      x.beginPath(); x.ellipse(cx, cy - s * 0.1, s * 0.24, s * 0.13, 0, Math.PI, 0); x.lineTo(cx + s * 0.24, cy - s * 0.06); x.lineTo(cx - s * 0.24, cy - s * 0.06); x.fill();
      x.fillRect(cx - s * 0.02, cy - s * 0.32, s * 0.04, s * 0.12);
      cut(x, () => { x.lineWidth = s * 0.02;
        for (let i = -2; i <= 2; i++) { x.beginPath(); x.moveTo(cx + i * s * 0.08 - s * 0.05, cy - s * 0.18); x.lineTo(cx + i * s * 0.08 + s * 0.05, cy - s * 0.07); x.stroke(); }
        x.beginPath(); x.moveTo(cx - s * 0.24, cy - s * 0.055); x.lineTo(cx + s * 0.24, cy - s * 0.055); x.stroke();
      });
    },
    candle(x, cx, cy, s) {
      x.fillRect(cx - s * 0.08, cy - s * 0.1, s * 0.16, s * 0.42);
      x.fillRect(cx - s * 0.18, cy + s * 0.3, s * 0.36, s * 0.06);
      x.beginPath(); x.moveTo(cx, cy - s * 0.42); x.quadraticCurveTo(cx + s * 0.1, cy - s * 0.22, cx, cy - s * 0.16); x.quadraticCurveTo(cx - s * 0.1, cy - s * 0.22, cx, cy - s * 0.42); x.fill();
      cut(x, () => { x.fillRect(cx - s * 0.04, cy - s * 0.06, s * 0.025, s * 0.3); });
    },
    elvish(x, cx, cy, s) {
      x.font = `${s * 0.3}px ${TENGWAR}`;
      x.textAlign = "center"; x.textBaseline = "middle";
      x.fillText(ELVISH, cx, cy);
    },
  });

  const AWAITED = {
    awaited: {
      paper: "#f1e6cc", inks: { red: "#b2382c", green: "#26402f", gold: "#b8862b" },
      twine: { base: "#f4ede0", stripes: ["#b2382c", "#f4ede0"] },
      sets: [
        [["tree", "green"], ["ring", "gold"], ["mushroom", "red"], ["door", "green"], ["star", "red"], ["leaf", "green"], ["pipe", "red"], ["holly", "green"]],
        [["mountain", "green"], ["candle", "red"], ["acorn", "green"], ["ring", "gold"], ["lantern", "red"], ["tree", "green"], ["tankard", "red"], ["star", "gold"]],
        [["sword", "green"], ["star", "red"], ["door", "red"], ["leaf", "green"], ["ring", "gold"], ["mushroom", "red"], ["sprig", "green"], ["pipe", "green"]],
      ],
      tag: { paper: "#f7f0de", ink: "#26402f", ring: "#b2382c", hole: "#5a3a2a", string: "#b2382c", border: "#b2382c" },
    },
    "awaited-gold": {
      paper: "#1f3528", inks: { cream: "#efe3c6", gold: "#c9a14a", red: "#b2382c" },
      twine: { base: "#d9bd7c", dark: "rgba(80,55,10,.6)", light: "rgba(255,240,200,.45)" },
      sets: [
        [["tree", "cream"], ["ring", "gold"], ["star", "gold"], ["door", "cream"], ["leaf", "gold"], ["mushroom", "red"], ["lantern", "cream"], ["holly", "cream"]],
        [["mountain", "cream"], ["star", "gold"], ["candle", "cream"], ["ring", "gold"], ["acorn", "cream"], ["pipe", "gold"], ["tree", "cream"], ["star", "red"]],
      ],
      tag: { paper: "#efe3c6", ink: "#1f3528", ring: "#c9a14a", hole: "#3a2a1a", string: "#d9bd7c", border: "#c9a14a" },
      seal: ["#8c1c1c", "#5e0f10", "#b3392f"],
    },
  };
  MOTIFS.holly = (x, cx, cy, s) => { // printed holly: two leaves, three berries
    for (const a of [-0.5, 0.5 + Math.PI]) {
      x.save(); x.translate(cx, cy); x.rotate(a);
      x.beginPath(); x.moveTo(0, 0);
      x.bezierCurveTo(s * 0.12, -s * 0.18, s * 0.32, -s * 0.16, s * 0.42, 0);
      x.bezierCurveTo(s * 0.32, s * 0.16, s * 0.12, s * 0.18, 0, 0); x.fill();
      x.restore();
    }
    cut(x, () => { for (const [dx, dy] of [[0, -0.07], [0.07, 0.04], [-0.07, 0.05]]) { x.beginPath(); x.arc(cx + dx * s, cy + dy * s, s * 0.075, 0, Math.PI * 2); x.fill(); } });
    for (const [dx, dy] of [[0, -0.07], [0.07, 0.04], [-0.07, 0.05]]) { x.beginPath(); x.arc(cx + dx * s, cy + dy * s, s * 0.05, 0, Math.PI * 2); x.fill(); }
  };

  function printMotifs(ctx, w, h, r, inks, set, scale, wear) {
    const L = {};
    for (const [k, c] of Object.entries(inks)) { L[k] = layer(w, h); L[k].x.fillStyle = L[k].x.strokeStyle = c; }
    const s = w / scale;
    let row = 0;
    for (let y = s * 0.45; y < h + s; y += s * 0.95, row++) {
      let col = 0;
      for (let x = (row % 2 ? s * 0.5 : 0) + s * 0.25; x < w + s; x += s, col++) {
        const [motif, color] = set[(col + row * 3) % set.length];
        const t = L[color];
        t.x.save();
        t.x.translate(x + (r() - 0.5) * 4, y + (r() - 0.5) * 4);
        t.x.rotate((r() - 0.5) * 0.25);
        MOTIFS[motif](t.x, 0, 0, s * 0.66);
        t.x.restore();
      }
    }
    let shift = 0;
    for (const k of Object.keys(inks)) {
      roughen(L[k].x, w, h, r, wear);
      ctx.save(); ctx.globalAlpha = 0.93;
      ctx.drawImage(L[k].c, shift * 1.2, -shift * 0.8, w, h);
      ctx.restore();
      shift++;
    }
  }

  // the ring, hung on the string where it's knotted
  function hangingRing(ctx, x, y, R) {
    ctx.save();
    ctx.translate(x, y);
    ctx.shadowColor = "rgba(0,0,0,.45)"; ctx.shadowBlur = R * 0.4; ctx.shadowOffsetY = R * 0.15;
    const g = ctx.createLinearGradient(-R, -R, R, R);
    g.addColorStop(0, "#f7dc8a"); g.addColorStop(0.35, "#c99a33"); g.addColorStop(0.6, "#8a6418"); g.addColorStop(0.85, "#e8c66a"); g.addColorStop(1, "#9c7320");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(0, 0, R, R * 0.92, 0.2, 0, Math.PI * 2);
    ctx.ellipse(0, R * 0.02, R * 0.74, R * 0.66, 0.2, 0, Math.PI * 2, true);
    ctx.fill("evenodd");
    ctx.shadowColor = "transparent";
    ctx.strokeStyle = "rgba(255,250,220,.75)"; ctx.lineWidth = R * 0.06; ctx.lineCap = "round";
    ctx.beginPath(); ctx.ellipse(0, 0, R * 0.87, R * 0.8, 0.2, Math.PI * 1.05, Math.PI * 1.45); ctx.stroke();
    ctx.restore();
  }

  function elvishFrame(ctx, w, h, color, size) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.font = `${size}px ${TENGWAR}`;
    ctx.textBaseline = "middle";
    const unit = ctx.measureText(ELVISH + "  ").width;
    const side = (len) => { let t = ""; while (ctx.measureText(t).width < len) t += ELVISH + "  "; return t; };
    const m = size * 1.1;
    const edges = [[0, m, 0, w], [w - m, 0, Math.PI / 2, h], [w, h - m, Math.PI, w], [m, h, -Math.PI / 2, h]];
    for (const [x, y, a, len] of edges) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(a);
      ctx.beginPath(); ctx.rect(m * 1.25, -m, len - m * 2.5, m * 2); ctx.clip();
      ctx.fillText(side(len), m * 1.4, 0);
      ctx.restore();
    }
    for (const [x, y] of [[m, m], [w - m, m], [w - m, h - m], [m, h - m]]) MOTIFS.star(ctx, x, y, m * 1.5);
    ctx.restore();
  }

  function mapPrint(ctx, w, h, r, ink, accent) {
    const L = layer(w, h), A = layer(w, h);
    const x = L.x, a = A.x;
    x.fillStyle = x.strokeStyle = ink;
    a.fillStyle = a.strokeStyle = accent;
    // mountain range across the top
    for (let i = 0; i < 6; i++) MOTIFS.mountain(x, w * (0.18 + i * 0.12) + (r() - 0.5) * 10, h * (0.2 + (i % 2) * 0.05), w * (0.16 + r() * 0.06));
    // woods: a large one on the left, a small copse by home
    const woods = [[0.14, 0.5], [0.22, 0.53], [0.3, 0.5], [0.38, 0.54], [0.18, 0.58], [0.27, 0.6], [0.35, 0.61], [0.12, 0.61],
                   [0.62, 0.68], [0.68, 0.72], [0.6, 0.76]];
    for (const [tx, ty] of woods) MOTIFS.tree(x, w * (tx + (r() - 0.5) * 0.02), h * (ty + (r() - 0.5) * 0.015), w * 0.075);
    // home, and one road winding up to the mountain
    const home = [w * 0.82, h * 0.72], peak = [w * 0.7, h * 0.27];
    MOTIFS.door(a, home[0], home[1], w * 0.16);
    a.lineWidth = w * 0.012; a.setLineDash([2, 9]); a.lineCap = "round";
    a.beginPath(); a.moveTo(home[0], home[1] - w * 0.08);
    a.bezierCurveTo(w * 0.9, h * 0.55, w * 0.66, h * 0.48, w * 0.78, h * 0.38);
    a.quadraticCurveTo(w * 0.84, h * 0.32, peak[0] + w * 0.03, peak[1] + h * 0.03); a.stroke(); a.setLineDash([]);
    MOTIFS.star(a, peak[0], peak[1], w * 0.09);
    // compass
    const cx = w * 0.14, cy = h * 0.32, R = w * 0.065;
    a.lineWidth = 1.6; a.beginPath(); a.arc(cx, cy, R, 0, Math.PI * 2); a.stroke();
    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI) / 4 - Math.PI / 2, len = i % 2 ? R * 0.7 : R * 1.3;
      a.beginPath(); a.moveTo(cx + Math.cos(ang) * len, cy + Math.sin(ang) * len);
      a.lineTo(cx + Math.cos(ang + 0.4) * R * 0.2, cy + Math.sin(ang + 0.4) * R * 0.2);
      a.lineTo(cx + Math.cos(ang - 0.4) * R * 0.2, cy + Math.sin(ang - 0.4) * R * 0.2); a.closePath(); a.fill();
    }
    roughen(x, w, h, r, 2200); roughen(a, w, h, r, 900);
    ctx.save(); ctx.globalAlpha = 0.9;
    ctx.drawImage(L.c, 0, 0, w, h); ctx.drawImage(A.c, 1.5, -1, w, h);
    ctx.restore();
  }

  function drawAwaited(ctx, w, h, g, variant) {
    const r = rng(g.seed);
    const V = AWAITED[variant] || AWAITED.awaited;
    ctx.fillStyle = variant === "awaited-map" ? "#f1e6cc" : V.paper;
    ctx.fillRect(0, 0, w, h);
    const dark = variant === "awaited-gold";
    fibres(ctx, w, h, r, 500, dark ? ["rgba(0,0,0,.25)", "rgba(255,255,255,.06)"] : ["rgba(120,90,40,.12)", "rgba(255,255,255,.3)"], 10);
    blotches(ctx, w, h, r, 3, dark ? "rgba(0,0,0,.25)" : "rgba(150,110,50,.1)");

    if (variant === "awaited-map") {
      mapPrint(ctx, w, h, r, "#26402f", "#b2382c");
      elvishFrame(ctx, w, h, "#26402f", Math.max(12, w * 0.045));
    } else {
      const sets = V.sets;
      printMotifs(ctx, w, h, r, V.inks, sets[g.paperIndex % sets.length], 4.2, dark ? 1800 : 2600);
    }
    vignette(ctx, w, h, dark ? 0.35 : 0.12);

    const kx = w * 0.5, ky = h * 0.43;
    const tw = variant === "awaited-gold"
      ? { width: Math.max(3.5, w * 0.012), ...V.twine }
      : { width: Math.max(3, w * 0.011), base: "#f4ede0", stripes: ["#b2382c", "#f4ede0"], light: "rgba(255,255,255,.3)", wobble: 1 };
    cord(ctx, kx - 4, -10, kx + 3, h + 10, tw, r);
    cord(ctx, kx + 5, -10, kx - 2, h + 10, tw, r);
    cord(ctx, -10, ky - 3, w + 10, ky + 4, tw, r);
    cord(ctx, -10, ky + 5, w + 10, ky - 1, tw, r);
    cordBow(ctx, kx, ky, w * 0.11, tw, r);

    if (variant === "awaited-gold") {
      holly(ctx, kx - w * 0.05, ky - h * 0.02, w * 0.19, -0.5, {
        leaf: "#2c4a2a", leafDark: "#132a10", leafLight: "#4a7040", berry: "#8f1414", berryLight: "#e0473b",
      });
      waxSeal(ctx, kx + w * 0.015, ky + w * 0.01, w * 0.095, {
        color: V.seal[0], dark: V.seal[1], light: V.seal[2], letter: g.initial, font: '"IM Fell English", Georgia, serif',
      }, r);
    } else if (variant !== "awaited-map") {
      // the ring, threaded on the string
      ctx.save(); ctx.strokeStyle = "#b2382c"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(kx + 2, ky + 4); ctx.quadraticCurveTo(kx + w * 0.1, ky + w * 0.08, kx + w * 0.14, ky + w * 0.13); ctx.stroke();
      ctx.restore();
      hangingRing(ctx, kx + w * 0.145, ky + w * 0.18, w * 0.065);
    }

    const T = V.tag || AWAITED.awaited.tag;
    tag(ctx, kx - w * 0.02, ky + w * 0.05, w * 0.08, h * 0.64, w * 0.48, w * 0.21, -0.07 + r() * 0.06, {
      ...T,
      font: '"IM Fell English", Georgia, serif', weight: "italic", line1: `for ${g.name}`,
      font2: TENGWAR, line2: ELVISH,
    }, r);
  }

  // ======================================================
  //  THEME 4c · the live "map" theme: five different wrapping papers,
  //  every picture on them is a game-icons.net icon (see icons.js)
  // ======================================================
  // icons.js holds plain absolute M/L/C/Q/Z paths; they are drawn with ordinary canvas calls
  // (no Path2D), because some phone browsers garbled the cached Path2D shapes.
  const PATHS = {};
  function iconOps(name) {
    if (PATHS[name]) return PATHS[name];
    return (PATHS[name] = ICONS[name].map((d) => {
      const ops = [];
      const t = d.match(/[MLCQZ]|-?[\d.]+(?:e-?\d+)?/g);
      let cmd = "M";
      for (let i = 0; i < t.length;) {
        if (/[MLCQZ]/.test(t[i])) cmd = t[i++];
        const n = { M: 2, L: 2, C: 6, Q: 4, Z: 0 }[cmd];
        ops.push([cmd, t.slice(i, i + n).map(Number)]);
        i += n;
        if (cmd === "M") cmd = "L";
        if (cmd === "Z") cmd = "M";
      }
      return ops;
    }));
  }
  function icon(x, name, cx, cy, s, rot = 0) {
    if (!window.ICONS || !ICONS[name]) return;
    x.save();
    x.translate(cx, cy);
    if (rot) x.rotate(rot);
    x.scale(s / 512, s / 512);
    x.translate(-256, -256);
    for (const ops of iconOps(name)) {
      x.beginPath();
      for (const [c, a] of ops) {
        if (c === "M") x.moveTo(a[0], a[1]);
        else if (c === "L") x.lineTo(a[0], a[1]);
        else if (c === "C") x.bezierCurveTo(a[0], a[1], a[2], a[3], a[4], a[5]);
        else if (c === "Q") x.quadraticCurveTo(a[0], a[1], a[2], a[3]);
        else x.closePath();
      }
      x.fill();
    }
    x.restore();
  }

  const INK = { red: "#b2382c", green: "#26402f", cream: "#f3ead6", dark: "#16261b" };

  function inkLayers(w, h, colors) {
    const L = {};
    for (const [k, c] of Object.entries(colors)) { L[k] = layer(w, h); L[k].x.fillStyle = L[k].x.strokeStyle = c; }
    return L;
  }
  function pressInk(ctx, L, w, h, r, wear) {
    let shift = 0;
    for (const k of Object.keys(L)) {
      roughen(L[k].x, w, h, r, wear);
      ctx.save(); ctx.globalAlpha = 0.93;
      ctx.drawImage(L[k].c, shift * 1.2, -shift * 0.8, w, h);
      ctx.restore();
      shift++;
    }
  }
  function iconPattern(ctx, w, h, r, inks, list, perRow) {
    const L = inkLayers(w, h, inks);
    const s = w / perRow;
    let row = 0;
    for (let y = s * 0.5; y < h + s * 0.5; y += s * 0.92, row++) {
      let col = 0;
      for (let x = (row % 2 ? s * 0.5 : 0) + s * 0.3; x < w + s; x += s, col++) {
        const [name, color] = list[(col + row * 3) % list.length];
        icon(L[color].x, name, x + (r() - 0.5) * 4, y + (r() - 0.5) * 4, s * 0.58, (r() - 0.5) * 0.35);
      }
    }
    pressInk(ctx, L, w, h, r, 1600);
  }

  // corners get a star; the Elvish runs between them without touching
  function elvishBorder(ctx, w, h, color, accent, size) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.font = `${size}px ${TENGWAR}`;
    ctx.textBaseline = "middle";
    const m = size * 1.1, gap = size * 2.4;
    const run = (len) => { let t = ""; while (ctx.measureText(t + ELVISH).width < len) t += (t ? "   " : "") + ELVISH; return t; };
    for (const [x, y, a, len] of [[0, m, 0, w], [w - m, 0, Math.PI / 2, h], [w, h - m, Math.PI, w], [m, h, -Math.PI / 2, h]]) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(a);
      const avail = len - gap * 2, t = run(avail), tw = ctx.measureText(t).width;
      ctx.fillText(t, gap + (avail - tw) / 2, 0);
      ctx.restore();
    }
    ctx.fillStyle = accent;
    for (const [x, y] of [[m, m], [w - m, m], [w - m, h - m], [m, h - m]]) icon(ctx, "polar-star", x, y, size * 1.7);
    ctx.restore();
  }

  function mapPaper(ctx, w, h, r) {
    const L = inkLayers(w, h, { green: INK.green, red: INK.red });
    const g = L.green.x, a = L.red.x;
    // the mountains, and what lives there
    icon(g, "peaks", w * 0.32, h * 0.21, w * 0.24);
    icon(g, "peaks", w * 0.52, h * 0.17, w * 0.27);
    icon(g, "peaks", w * 0.7, h * 0.22, w * 0.21);
    icon(a, "dragon-head", w * 0.84, h * 0.15, w * 0.12, 0.1);
    // castle in the west, a wood below it
    icon(g, "castle", w * 0.18, h * 0.34, w * 0.15);
    for (const [tx, ty] of [[0.13, 0.5], [0.22, 0.48], [0.31, 0.51], [0.17, 0.57], [0.26, 0.58], [0.36, 0.57]]) icon(g, "pine-tree", w * tx, h * ty, w * 0.085);
    // home, in the hills
    icon(g, "hills", w * 0.66, h * 0.79, w * 0.13);
    icon(a, "hobbit-dwelling", w * 0.82, h * 0.74, w * 0.17);
    // one road: home → signpost → bridge → the mountain
    a.lineWidth = w * 0.012; a.lineCap = "round"; a.setLineDash([1, w * 0.028]);
    a.beginPath();
    a.moveTo(w * 0.78, h * 0.67);
    a.bezierCurveTo(w * 0.7, h * 0.62, w * 0.62, h * 0.6, w * 0.66, h * 0.52);
    a.bezierCurveTo(w * 0.7, h * 0.45, w * 0.74, h * 0.38, w * 0.62, h * 0.3);
    a.stroke(); a.setLineDash([]);
    icon(a, "direction-signs", w * 0.6, h * 0.6, w * 0.08);
    icon(g, "stone-bridge", w * 0.69, h * 0.34, w * 0.09);
    icon(a, "compass", w * 0.85, h * 0.57, w * 0.11);
    pressInk(ctx, L, w, h, r, 1400);
    elvishBorder(ctx, w, h, INK.green, INK.red, Math.max(12, w * 0.044));
  }

  function elvishPaper(ctx, w, h, r) {
    const L = inkLayers(w, h, { green: INK.green, red: INK.red });
    const size = w * 0.07;
    L.green.x.font = `${size}px ${TENGWAR}`;
    L.green.x.textBaseline = "middle";
    for (let i = -8, row = 0; i < 16; i++, row++) {
      const x0 = -w * 0.6 + (row % 2) * size * 2.5, y0 = i * size * 2.9;
      L.green.x.save(); L.green.x.translate(x0, y0); L.green.x.rotate(0.35);
      let t = ""; for (let k = 0; k < 6; k++) t += ELVISH + "    ";
      L.green.x.fillText(t, 0, 0);
      L.green.x.restore();
    }
    for (let i = 0; i < 9; i++) icon(L.red.x, "polar-star", r() * w, r() * h, w * (0.07 + r() * 0.03));
    pressInk(ctx, L, w, h, r, 1200);
  }

  const MAP_DESIGNS = [
    { name: "map", paper: "#f1e6cc", draw: mapPaper,
      twine: { stripes: [INK.red, "#f4ede0"], base: "#f4ede0" }, knot: [0.5, 0.43] },
    { name: "second breakfast", paper: "#efe2c4",
      draw: (c, w, h, r) => iconPattern(c, w, h, r, { green: INK.green, red: INK.red },
        [["teapot", "green"], ["bread", "red"], ["cheese-wedge", "green"], ["honey-jar", "red"], ["smoking-pipe", "green"], ["mushrooms", "red"], ["beer-stein", "green"], ["pie-slice", "red"], ["acorn", "green"], ["sausage", "red"]], 4.3),
      twine: { base: "#d8c49a", dark: "rgba(90,65,30,.55)", light: "rgba(255,245,220,.4)" }, knot: [0.42, 0.38] },
    { name: "yule", paper: "#a93a2e",
      draw: (c, w, h, r) => iconPattern(c, w, h, r, { cream: INK.cream, green: INK.dark },
        [["pine-tree", "cream"], ["snowflake-1", "green"], ["present", "cream"], ["ringing-bell", "green"], ["candy-canes", "cream"], ["polar-star", "green"], ["snowman", "cream"], ["candles", "green"], ["gingerbread-man", "cream"], ["deer", "green"]], 4.2),
      twine: { stripes: [INK.green, "#f4ede0"], base: "#f4ede0" }, knot: [0.58, 0.46] },
    { name: "wizards & elves", paper: "#22392b",
      draw: (c, w, h, r) => iconPattern(c, w, h, r, { cream: INK.cream, red: "#c4493b" },
        [["pointy-hat", "cream"], ["oak-leaf", "red"], ["wizard-staff", "cream"], ["harp", "cream"], ["polar-star", "red"], ["elf-helmet", "cream"], ["scroll-unfurled", "cream"], ["lantern", "red"], ["broadsword", "cream"], ["eagle-head", "cream"], ["quill", "red"], ["crown", "cream"]], 4.2),
      twine: { stripes: [INK.red, "#f4ede0"], base: "#f4ede0" }, knot: [0.46, 0.5] },
    { name: "elvish letters", paper: "#f1e6cc", draw: elvishPaper,
      twine: { stripes: [INK.green, "#f4ede0"], base: "#f4ede0" }, knot: [0.55, 0.36] },
  ];

  // each person gets the five papers in their own shuffled order (the same order on every visit),
  // and always at least one map (the best one) somewhere among their presents;
  // past five presents it shuffles again, never repeating a paper twice in a row
  const ORDERS = {};
  function paperOrder(name, total, round) {
    const n = Math.max(1, Math.min(total || 5, 5));
    const key = `${name}/${n}/${round || 0}`;
    if (ORDERS[key]) return ORDERS[key];
    const r = rng(`${name}/papers`), out = [];
    while (out.length < 60) {
      const deck = MAP_DESIGNS.map((_, i) => i);
      for (let i = deck.length - 1; i > 0; i--) { const j = (r() * (i + 1)) | 0; [deck[i], deck[j]] = [deck[j], deck[i]]; }
      if (out.length && deck[0] === out[out.length - 1]) deck.push(deck.shift());
      out.push(...deck);
    }
    // the map is design 0: if it would only come after their last present, swap it in
    const m = out.indexOf(0);
    if (m >= n) { const k = (r() * n) | 0; [out[k], out[m]] = [out[m], out[k]]; }
    // wrapped again: the map moves on to the next present and the others take the next papers along,
    // so every present gets a different paper than last time. A lone present starts on the map,
    // then gets each of the other papers in turn, and comes back round to the map.
    if (round && n === 1) {
      out[0] = [0, ...out.slice(0, 5).filter((d) => d !== 0)][round % 5];
    } else if (round) {
      const others = out.slice(0, 5).filter((d) => d !== 0);
      const mapAt = (out.indexOf(0) + round) % n;
      let k = round;
      for (let i = 0; i < n; i++) out[i] = i === mapAt ? 0 : others[k++ % others.length];
    }
    return (ORDERS[key] = out);
  }

  const MAP_TWINES = [
    { stripes: [INK.red, "#f4ede0"], base: "#f4ede0" },
    { stripes: [INK.green, "#f4ede0"], base: "#f4ede0" },
    { base: "#d8c49a", dark: "rgba(90,65,30,.55)", light: "rgba(255,245,220,.4)" },
  ];

  function drawMapTheme(ctx, w, h, g) {
    const r = rng(g.seed);
    const D = MAP_DESIGNS[paperOrder(g.name, g.total, g.round)[(g.number - 1) % 60]];
    const dark = D.paper === "#22392b" || D.paper === "#a93a2e";
    ctx.fillStyle = D.paper;
    ctx.fillRect(0, 0, w, h);
    fibres(ctx, w, h, r, 500, dark ? ["rgba(0,0,0,.2)", "rgba(255,255,255,.07)"] : ["rgba(120,90,40,.12)", "rgba(255,255,255,.3)"], 10);
    blotches(ctx, w, h, r, 3, dark ? "rgba(0,0,0,.2)" : "rgba(150,110,50,.1)");
    D.draw(ctx, w, h, r);
    vignette(ctx, w, h, dark ? 0.3 : 0.12);

    // the knot and the string move a little each time it's wrapped again
    const kx = w * (D.knot[0] + (r() - 0.5) * 0.12), ky = h * (D.knot[1] + (r() - 0.5) * 0.1);
    const twine = D.name === "map" ? MAP_TWINES[(r() * MAP_TWINES.length) | 0] : D.twine;
    const tw = { width: Math.max(3, w * 0.011), light: "rgba(255,255,255,.3)", wobble: 1, ...twine };
    cord(ctx, kx - 4, -10, kx + 3, h + 10, tw, r);
    cord(ctx, kx + 5, -10, kx - 2, h + 10, tw, r);
    cord(ctx, -10, ky - 3, w + 10, ky + 4, tw, r);
    cord(ctx, -10, ky + 5, w + 10, ky - 1, tw, r);
    cordBow(ctx, kx, ky, w * 0.11, tw, r);

    const tx = Math.min(Math.max(kx - w * 0.42, w * 0.06), w * 0.46);
    tag(ctx, kx - w * 0.02, ky + w * 0.05, tx, h * 0.64, w * 0.48, w * 0.21, -0.07 + r() * 0.06, {
      paper: "#f7f0de", ink: INK.green, ring: INK.red, hole: "#5a3a2a", string: tw.stripes ? tw.stripes[0] : tw.base, border: INK.red,
      font: '"IM Fell English", Georgia, serif', weight: "italic", line1: `pour ${g.name}`,
      font2: TENGWAR, line2: ELVISH,
    }, r);
  }

  // ======================================================
  //  The original bright look
  // ======================================================
  const PAPERS = [
    { bg: "#c8102e", dark: "#9c0c24", motif: "dots",    motifColor: "#fdf6e3", ribbon: "#f4c542", ribbonDark: "#c99a1e" },
    { bg: "#1f7a4c", dark: "#155b38", motif: "stripes", motifColor: "#2f9a63", ribbon: "#d62839", ribbonDark: "#9e1a28" },
    { bg: "#1d3557", dark: "#12243d", motif: "stars",   motifColor: "#ffd166", ribbon: "#e9ecef", ribbonDark: "#adb5bd" },
    { bg: "#e0a526", dark: "#b8851a", motif: "dots",    motifColor: "#c8102e", ribbon: "#1f7a4c", ribbonDark: "#155b38" },
    { bg: "#6a3d9a", dark: "#4d2a72", motif: "stripes", motifColor: "#7d4fb0", ribbon: "#ff8fab", ribbonDark: "#d6627f" },
    { bg: "#f1faee", dark: "#d8e2dc", motif: "trees",   motifColor: "#2a9d8f", ribbon: "#c8102e", ribbonDark: "#9c0c24" },
  ];

  function drawClassic(ctx, w, h, g) {
    const paper = PAPERS[g.paperIndex % PAPERS.length];
    ctx.fillStyle = paper.bg;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = paper.motifColor;
    const s = Math.max(w, h) / 9;
    if (paper.motif === "stripes") {
      ctx.save(); ctx.translate(w / 2, h / 2); ctx.rotate(-Math.PI / 4);
      for (let x = -h * 1.5; x < h * 1.5; x += s) ctx.fillRect(x, -h * 1.5, s / 2, h * 3);
      ctx.restore();
    } else {
      let row = 0;
      for (let y = -s / 2; y < h + s; y += s * 0.75, row++) {
        for (let x = (row % 2) * (s / 2) - s / 2; x < w + s; x += s) {
          if (paper.motif === "dots") { ctx.beginPath(); ctx.arc(x, y, s * 0.14, 0, Math.PI * 2); ctx.fill(); }
          else if (paper.motif === "stars") { ctx.save(); MOTIFS.star(ctx, x, y, s * 0.5); ctx.restore(); }
          else { ctx.save(); MOTIFS.tree(ctx, x, y, s * 0.4); ctx.restore(); }
        }
      }
    }
    const c = { ribbon: paper.ribbon, ribbonDark: paper.ribbonDark, ribbonLight: "#ffffff" };
    const rw = w * 0.13, cx = w / 2, cy = h * 0.42;
    velvetBand(ctx, cx - rw / 2, 0, rw, h, c, true);
    velvetBand(ctx, 0, cy - rw / 2, w, rw, c, false);
    velvetBow(ctx, cx, cy, w * 0.17, c);
    const r = rng(g.seed);
    tag(ctx, cx - w * 0.03, cy + w * 0.05, w * 0.07, h * 0.64, w * 0.4, w * 0.17, -0.08, {
      paper: "#fdf6e3", ink: "#5b1a12", ring: paper.dark, hole: "#333", string: "#fdf6e3",
      font: "Fredoka, system-ui, sans-serif", weight: "600", line1: `To: ${g.name}`, line2: `#${g.number}`,
    }, r);
  }

  // ======================================================
  window.THEMES = {
    shire: {
      fonts: "family=IM+Fell+English:ital@0;1&family=La+Belle+Aurore",
      load: ['32px "IM Fell English"', 'italic 20px "IM Fell English"', '30px "La Belle Aurore"'],
      draw: drawShire,
      snow: false,
      confetti: ["#8c1c1c", "#2f4a2c", "#c9a24a", "#e9dcbc", "#6b4a2b"],
      text: {
        title: "A Long-Expected Christmas",
        subtitle: "Your parcels are waiting at home, wrapped in brown paper and tied with string. You may peek early. Just this once.",
        who: "Whose name is on the list?",
        count: (n) => `${n} parcel${n === 1 ? "" : "s"}`,
        hello: (p) => `Parcels for ${p.name}`,
        hint: "Rub away the paper",
        back: "← the list",
        counter: (i, n, opened) => `parcel ${i + 1} of ${n} · ${opened} opened`,
        done: "Every parcel opened. See you very soon.",
        rewrap: "wrap them up again",
      },
    },
    hill: {
      fonts: "family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=La+Belle+Aurore",
      load: ['600 32px "Cormorant Garamond"', 'italic 500 20px "Cormorant Garamond"', '30px "La Belle Aurore"'],
      draw: drawHill,
      snow: true,
      confetti: ["#d9b25c", "#7a1f24", "#2d4a33", "#f0e2bf"],
      text: {
        title: "Merry Yule from under the Hill",
        subtitle: "The presents are waiting at home by the fire. Knock on your door to have a look.",
        who: "Who's knocking?",
        count: (n) => `${n} present${n === 1 ? "" : "s"}`,
        hello: (p) => `${p.name}'s presents`,
        hint: "Rub to unwrap",
        back: "← doors",
        counter: (i, n, opened) => `${i + 1} of ${n} · ${opened} unwrapped`,
        done: "All unwrapped. The kettle's on, see you soon.",
        rewrap: "wrap them up again",
      },
    },
    woodcut: {
      fonts: "family=Alegreya:ital@0;1&family=Alegreya+SC:wght@700;800",
      load: ['800 32px "Alegreya SC"', '20px "Alegreya"', 'italic 20px "Alegreya"'],
      draw: drawWoodcut,
      snow: false,
      confetti: [WOOD.red, WOOD.green, "#f1e6cc"],
      text: {
        title: "Merry Christmas",
        subtitle: "& a very happy second breakfast. Your presents are waiting at home, but you may unwrap them here first.",
        who: "Find your name",
        count: (n) => `${n} present${n === 1 ? "" : "s"}`,
        hello: (p) => `For ${p.name}`,
        hint: "Scratch to unwrap",
        back: "← names",
        counter: (i, n, opened) => `No. ${i + 1} of ${n} · ${opened} unwrapped`,
        done: "All unwrapped! See you very soon.",
        rewrap: "wrap them up again",
      },
    },
    awaited: {
      fonts: "family=IM+Fell+English:ital@0;1&family=Alegreya:ital@0;1&family=Alegreya+SC:wght@700;800",
      load: ['italic 32px "IM Fell English"', '32px "IM Fell English"', '800 32px "Alegreya SC"', '20px "Alegreya"', '30px "Tengwar Annatar"'],
      draw: (c, w, h, g) => drawAwaited(c, w, h, g, "awaited"),
      snow: false,
      confetti: ["#b2382c", "#26402f", "#b8862b", "#f1e6cc"],
      text: {
        title: "Un Noël depuis longtemps attendu",
        subtitle: "Tes cadeaux t’attendent à la maison. Tu peux les déballer ici en avance, rien que pour cette fois.",
        elvish: ELVISH,
        who: "Qui frappe à la porte ?",
        count: (n) => `${n} cadeau${n === 1 ? "" : "x"}`,
        hello: (p) => `pour ${p.name}`,
        hint: "Gratte pour déballer",
        back: "← portes",
        counter: () => "",
        done: "Tout est déballé ! À très vite.",
        rewrap: "remballer",
        tab: (i) => `Cadeau ${i + 1}`,
        tabOpen: "déballé",
        tabShut: "à gratter",
      },
    },
    "awaited-gold": {
      fonts: "family=IM+Fell+English:ital@0;1&family=Alegreya:ital@0;1&family=Alegreya+SC:wght@700;800",
      load: ['italic 32px "IM Fell English"', '32px "IM Fell English"', '800 32px "Alegreya SC"', '20px "Alegreya"', '30px "Tengwar Annatar"'],
      draw: (c, w, h, g) => drawAwaited(c, w, h, g, "awaited-gold"),
      snow: true,
      confetti: ["#c9a14a", "#efe3c6", "#b2382c"],
      text: {
        title: "Un Noël depuis longtemps attendu",
        subtitle: "Tes cadeaux t’attendent à la maison. Tu peux les déballer ici en avance, rien que pour cette fois.",
        elvish: ELVISH,
        who: "Qui frappe à la porte ?",
        count: (n) => `${n} cadeau${n === 1 ? "" : "x"}`,
        hello: (p) => `pour ${p.name}`,
        hint: "Gratte pour déballer",
        back: "← portes",
        counter: () => "",
        done: "Tout est déballé ! À très vite.",
        rewrap: "remballer",
        tab: (i) => `Cadeau ${i + 1}`,
        tabOpen: "déballé",
        tabShut: "à gratter",
      },
    },
    "awaited-map": {
      fonts: "family=IM+Fell+English:ital@0;1&family=Alegreya:ital@0;1&family=Alegreya+SC:wght@700;800",
      load: ['italic 32px "IM Fell English"', '32px "IM Fell English"', '800 32px "Alegreya SC"', '20px "Alegreya"', '30px "Tengwar Annatar"'],
      draw: drawMapTheme,
      snow: false,
      confetti: ["#b2382c", "#26402f", "#c9a14a", "#f1e6cc"],
      text: {
        title: "Un Noël depuis longtemps attendu",
        subtitle: "Tes cadeaux t’attendent à la maison. Tu peux les déballer ici en avance, rien que pour cette fois.",
        elvish: ELVISH,
        who: "Qui frappe à la porte ?",
        count: (n) => `${n} cadeau${n === 1 ? "" : "x"}`,
        hello: (p) => `pour ${p.name}`,
        hint: "Gratte pour déballer",
        back: "← portes",
        counter: () => "",
        done: "Tout est déballé ! À très vite.",
        rewrap: "remballer",
        tab: (i) => `Cadeau ${i + 1}`,
        tabOpen: "déballé",
        tabShut: "à gratter",
      },
    },
    classic: {
      fonts: "family=Fredoka:wght@400;600;700&family=Mountains+of+Christmas:wght@700",
      load: ['600 20px Fredoka', '700 40px "Mountains of Christmas"'],
      draw: drawClassic,
      snow: true,
      emoji: true,
      confetti: ["#ffd166", "#c8102e", "#1f7a4c", "#ffffff", "#ff8fab", "#4cc9f0"],
      text: {
        title: "Merry Christmas!",
        subtitle: "Your presents are waiting at home… but you can unwrap them now",
        who: "Who are you?",
        count: (n) => `${n} present${n === 1 ? "" : "s"}`,
        hello: (p) => `${p.emoji || "🎁"} ${p.name}`,
        hint: "👆 Scratch to unwrap!",
        back: "‹ Back",
        counter: (i, n, opened) => `Present ${i + 1} of ${n} · ${opened} unwrapped`,
        done: "All unwrapped! See you very soon ❤️",
        rewrap: "🎀 Wrap them up again",
      },
    },
  };
})();
