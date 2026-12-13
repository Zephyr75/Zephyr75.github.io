(() => {
  "use strict";

  const CFG = window.PRESENTS || { family: [] };
  const $ = (s) => document.querySelector(s);
  const REVEAL_AT = 0.55;   // fraction of paper scratched before it all falls away
  const BRUSH = 26;         // brush radius in CSS pixels

  // ---------- tiny storage helper (works even if storage is blocked) ----------
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch {} },
    del(k) { try { localStorage.removeItem(k); } catch {} },
  };
  const keyFor = (person, i) => `gift:${person.name}:${i}:${person.presents[i].image}`;

  // ---------- wrapping paper designs ----------
  const PAPERS = [
    { bg: "#c8102e", dark: "#9c0c24", motif: "dots",    motifColor: "#fdf6e3", ribbon: "#f4c542", ribbonDark: "#c99a1e" },
    { bg: "#1f7a4c", dark: "#155b38", motif: "stripes", motifColor: "#2f9a63", ribbon: "#d62839", ribbonDark: "#9e1a28" },
    { bg: "#1d3557", dark: "#12243d", motif: "stars",   motifColor: "#ffd166", ribbon: "#e9ecef", ribbonDark: "#adb5bd" },
    { bg: "#e0a526", dark: "#b8851a", motif: "dots",    motifColor: "#c8102e", ribbon: "#1f7a4c", ribbonDark: "#155b38" },
    { bg: "#6a3d9a", dark: "#4d2a72", motif: "stripes", motifColor: "#7d4fb0", ribbon: "#ff8fab", ribbonDark: "#d6627f" },
    { bg: "#f1faee", dark: "#d8e2dc", motif: "trees",   motifColor: "#2a9d8f", ribbon: "#c8102e", ribbonDark: "#9c0c24" },
  ];

  function star(ctx, x, y, r) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const rr = i % 2 ? r * 0.45 : r;
      ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
    }
    ctx.closePath();
    ctx.fill();
  }

  function tree(ctx, x, y, r) {
    ctx.beginPath();
    ctx.moveTo(x, y - r);
    ctx.lineTo(x + r * 0.7, y + r * 0.6);
    ctx.lineTo(x - r * 0.7, y + r * 0.6);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(x - r * 0.12, y + r * 0.6, r * 0.24, r * 0.3);
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  // Draws a wrapped present filling a w×h canvas (in CSS px; ctx is pre-scaled)
  function drawWrapping(ctx, w, h, paper, name, number) {
    ctx.globalCompositeOperation = "source-over";

    // paper
    ctx.fillStyle = paper.bg;
    ctx.fillRect(0, 0, w, h);

    // motif
    ctx.fillStyle = paper.motifColor;
    const s = Math.max(w, h) / 9;
    if (paper.motif === "stripes") {
      ctx.save();
      ctx.translate(w / 2, h / 2);
      ctx.rotate(-Math.PI / 4);
      for (let x = -h * 1.5; x < h * 1.5; x += s) ctx.fillRect(x, -h * 1.5, s / 2, h * 3);
      ctx.restore();
    } else {
      let row = 0;
      for (let y = -s / 2; y < h + s; y += s * 0.75, row++) {
        for (let x = (row % 2) * (s / 2) - s / 2; x < w + s; x += s) {
          if (paper.motif === "dots") { ctx.beginPath(); ctx.arc(x, y, s * 0.14, 0, Math.PI * 2); ctx.fill(); }
          else if (paper.motif === "stars") star(ctx, x, y, s * 0.2);
          else tree(ctx, x, y, s * 0.22);
        }
      }
    }

    // ribbon
    const rw = w * 0.13;
    const cx = w / 2, cy = h * 0.42;
    const ribbon = (x, y, rwid, rhei, vertical) => {
      const g = vertical ? ctx.createLinearGradient(x, 0, x + rwid, 0) : ctx.createLinearGradient(0, y, 0, y + rhei);
      g.addColorStop(0, paper.ribbonDark);
      g.addColorStop(0.25, paper.ribbon);
      g.addColorStop(0.5, "#ffffffaa");
      g.addColorStop(0.75, paper.ribbon);
      g.addColorStop(1, paper.ribbonDark);
      ctx.fillStyle = g;
      ctx.fillRect(x, y, rwid, rhei);
    };
    ctx.shadowColor = "rgba(0,0,0,.3)"; ctx.shadowBlur = 8;
    ribbon(cx - rw / 2, 0, rw, h, true);
    ribbon(0, cy - rw / 2, w, rw, false);
    ctx.shadowBlur = 0;

    // bow
    const b = w * 0.17;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.shadowColor = "rgba(0,0,0,.35)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3;
    // tails
    ctx.fillStyle = paper.ribbonDark;
    for (const dir of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(dir * b * 0.55, b * 1.2);
      ctx.lineTo(dir * b * 0.3, b * 1.05);
      ctx.lineTo(dir * b * 0.15, b * 1.25);
      ctx.closePath();
      ctx.fill();
    }
    // loops
    for (const dir of [-1, 1]) {
      ctx.fillStyle = paper.ribbon;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(dir * b * 0.5, -b * 1.1, dir * b * 1.45, -b * 0.6, dir * b * 1.1, b * 0.1);
      ctx.bezierCurveTo(dir * b * 0.9, b * 0.45, dir * b * 0.4, b * 0.2, 0, 0);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.fillStyle = paper.ribbonDark;
      ctx.beginPath();
      ctx.moveTo(dir * b * 0.15, -b * 0.05);
      ctx.bezierCurveTo(dir * b * 0.5, -b * 0.6, dir * b * 1.0, -b * 0.4, dir * b * 0.85, 0);
      ctx.bezierCurveTo(dir * b * 0.6, b * 0.05, dir * b * 0.35, 0, dir * b * 0.15, -b * 0.05);
      ctx.fill();
      ctx.shadowBlur = 10;
    }
    // knot
    ctx.fillStyle = paper.ribbon;
    ctx.beginPath(); ctx.ellipse(0, 0, b * 0.28, b * 0.24, 0, 0, Math.PI * 2); ctx.fill();
    ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
    ctx.fillStyle = "rgba(255,255,255,.35)";
    ctx.beginPath(); ctx.ellipse(-b * 0.07, -b * 0.08, b * 0.1, b * 0.06, -0.4, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    // gift tag hanging from the bow
    const tw = w * 0.38, th = w * 0.17;
    const tx = w * 0.06, ty = h * 0.62;
    ctx.strokeStyle = "#fdf6e3"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - b * 0.2, cy + b * 0.2);
    ctx.quadraticCurveTo(w * 0.2, h * 0.55, tx + tw * 0.15, ty + th * 0.3); ctx.stroke();
    ctx.save();
    ctx.translate(tx, ty);
    ctx.rotate(-0.08);
    ctx.shadowColor = "rgba(0,0,0,.35)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3;
    ctx.fillStyle = "#fdf6e3";
    roundRect(ctx, 0, 0, tw, th, 8); ctx.fill();
    ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
    ctx.fillStyle = paper.dark;
    ctx.beginPath(); ctx.arc(tw * 0.12, th * 0.3, th * 0.07, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#5b1a12";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    const fit = (txt, maxSize) => {
      let size = maxSize;
      do { ctx.font = `600 ${size}px Fredoka, system-ui, sans-serif`; size -= 1; }
      while (ctx.measureText(txt).width > tw * 0.78 && size > 8);
    };
    fit(`To: ${name}`, th * 0.32);
    ctx.fillText(`To: ${name}`, tw * 0.55, th * 0.38);
    ctx.font = `400 ${th * 0.22}px Fredoka, system-ui, sans-serif`;
    ctx.fillText(`#${number}`, tw * 0.55, th * 0.72);
    ctx.restore();

    // a little sheen so it looks like shiny paper
    const sheen = ctx.createLinearGradient(0, 0, w, h);
    sheen.addColorStop(0, "rgba(255,255,255,.18)");
    sheen.addColorStop(0.45, "rgba(255,255,255,0)");
    sheen.addColorStop(1, "rgba(0,0,0,.18)");
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, w, h);
  }

  // ---------- state ----------
  let person = null;
  let index = 0;
  let scratch = null;   // current scratch-session state

  const card = $("#card");
  const canvas = card.querySelector(".wrap");
  const ctx = canvas.getContext("2d");
  const photo = card.querySelector(".photo");
  const photoBg = card.querySelector(".photo-bg");

  // ---------- name picker ----------
  function showPicker() {
    person = null;
    $("#gifts").hidden = true;
    $("#pick").hidden = false;
    history.replaceState(null, "", location.pathname);
  }

  function buildPicker() {
    $("#title").textContent = CFG.title || "Merry Christmas!";
    $("#subtitle").textContent = CFG.subtitle || "";
    const wrap = $("#names");
    wrap.innerHTML = "";
    for (const p of CFG.family) {
      const btn = document.createElement("button");
      btn.className = "name-btn";
      const n = p.presents.length;
      btn.innerHTML = `<span class="emoji"></span><span class="label"></span><span class="count"></span>`;
      btn.querySelector(".emoji").textContent = p.emoji || "🎁";
      btn.querySelector(".label").textContent = p.name;
      btn.querySelector(".count").textContent = `${n} present${n === 1 ? "" : "s"}`;
      btn.addEventListener("click", () => openPerson(p));
      wrap.appendChild(btn);
    }
  }

  // ---------- gift screen ----------
  function openPerson(p) {
    person = p;
    $("#pick").hidden = true;
    $("#gifts").hidden = false;
    $("#hello").textContent = `${p.emoji || "🎁"} ${p.name}`;
    const url = new URL(location.href);
    url.searchParams.set("for", p.name);
    history.replaceState(null, "", url);
    // start on the first present that's still wrapped
    const first = p.presents.findIndex((_, i) => !store.get(keyFor(p, i)));
    show(first === -1 ? 0 : first);
    // warm the cache for the others
    p.presents.forEach((g) => { const im = new Image(); im.src = g.image; });
  }

  function isRevealed(i) { return !!store.get(keyFor(person, i)); }

  function show(i) {
    index = i;
    const gift = person.presents[i];
    const revealed = isRevealed(i);

    card.classList.remove("ready", "revealed", "touched", "pop");
    $("#caption").classList.remove("show");
    $("#caption").textContent = gift.caption || "";

    // wrap first, then let the photo show underneath
    paintWrapping();
    photo.src = gift.image;
    photoBg.style.backgroundImage = `url("${gift.image}")`;
    requestAnimationFrame(() => card.classList.add("ready"));

    if (revealed) {
      card.classList.add("revealed");
      $("#caption").classList.add("show");
    }
    updateNav();
  }

  function paintWrapping() {
    const rect = card.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const paper = PAPERS[(CFG.family.indexOf(person) * 2 + index) % PAPERS.length];
    drawWrapping(ctx, rect.width, rect.height, paper, person.name, index + 1);
    scratch = { dpr, w: rect.width, h: rect.height, last: null, lastCheck: 0, done: false };
  }

  function updateNav() {
    const n = person.presents.length;
    $("#prev").disabled = index === 0;
    $("#next").disabled = index === n - 1;
    const dots = $("#dots");
    dots.innerHTML = "";
    person.presents.forEach((_, i) => {
      const d = document.createElement("button");
      d.className = "dot" + (i === index ? " current" : "");
      d.textContent = isRevealed(i) ? "✨" : "🎁";
      d.setAttribute("aria-label", `Present ${i + 1}`);
      d.addEventListener("click", () => show(i));
      dots.appendChild(d);
    });
    const opened = person.presents.filter((_, i) => isRevealed(i)).length;
    $("#counter").textContent =
      opened === n ? (CFG.endMessage || "All unwrapped!") : `Present ${index + 1} of ${n} · ${opened} unwrapped`;
    $("#rewrap").hidden = opened === 0;
  }

  // ---------- scratching ----------
  function pos(e) {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  function scratchTo(p) {
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = BRUSH * 2;
    ctx.beginPath();
    const from = scratch.last || { x: p.x + 0.1, y: p.y };
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    scratch.last = p;
  }

  // Measure how much paper is gone using a tiny copy of the canvas
  const probe = document.createElement("canvas");
  probe.width = 48; probe.height = 64;
  const pctx = probe.getContext("2d", { willReadFrequently: true });
  function clearedFraction() {
    pctx.clearRect(0, 0, probe.width, probe.height);
    pctx.drawImage(canvas, 0, 0, probe.width, probe.height);
    const data = pctx.getImageData(0, 0, probe.width, probe.height).data;
    let clear = 0;
    for (let i = 3; i < data.length; i += 4) if (data[i] < 128) clear++;
    return clear / (probe.width * probe.height);
  }

  function maybeReveal(force) {
    const now = performance.now();
    if (!force && now - scratch.lastCheck < 200) return;
    scratch.lastCheck = now;
    if (clearedFraction() >= REVEAL_AT) reveal();
  }

  function reveal() {
    if (scratch.done) return;
    scratch.done = true;
    revealedAt = performance.now();
    store.set(keyFor(person, index), "1");
    card.classList.add("revealed", "pop");
    $("#caption").classList.add("show");
    if (navigator.vibrate) navigator.vibrate([30, 40, 60]);
    const r = card.getBoundingClientRect();
    confetti(r.left + r.width / 2, r.top + r.height * 0.45);
    updateNav();
  }

  let drawing = false, lastBuzz = 0, revealedAt = 0;
  canvas.addEventListener("pointerdown", (e) => {
    if (scratch.done) return;
    drawing = true;
    card.classList.add("touched");
    canvas.setPointerCapture(e.pointerId);
    scratch.last = null;
    scratchTo(pos(e));
    e.preventDefault();
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!drawing || scratch.done) return;
    const events = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
    for (const ev of events.length ? events : [e]) scratchTo(pos(ev));
    const now = performance.now();
    if (navigator.vibrate && now - lastBuzz > 120) { navigator.vibrate(4); lastBuzz = now; }
    maybeReveal(false);
    e.preventDefault();
  });
  const stop = () => { if (drawing) { drawing = false; scratch.last = null; maybeReveal(true); } };
  canvas.addEventListener("pointerup", stop);
  canvas.addEventListener("pointercancel", stop);
  canvas.addEventListener("contextmenu", (e) => e.preventDefault());

  // ---------- buttons ----------
  $("#back").addEventListener("click", showPicker);
  $("#prev").addEventListener("click", () => index > 0 && show(index - 1));
  $("#next").addEventListener("click", () => index < person.presents.length - 1 && show(index + 1));
  $("#rewrap").addEventListener("click", () => {
    person.presents.forEach((_, i) => store.del(keyFor(person, i)));
    show(0);
  });

  const lb = $("#lightbox");
  // open full screen only on a deliberate tap (not while still rubbing the card)
  let tapStart = null;
  photo.addEventListener("pointerdown", (e) => { tapStart = { x: e.clientX, y: e.clientY, t: performance.now() }; });
  photo.addEventListener("pointermove", (e) => {
    if (tapStart && Math.hypot(e.clientX - tapStart.x, e.clientY - tapStart.y) > 10) tapStart = null;
  });
  photo.addEventListener("pointerup", () => {
    const ok = tapStart && performance.now() - tapStart.t < 500 && performance.now() - revealedAt > 1200;
    tapStart = null;
    if (!ok || !card.classList.contains("revealed")) return;
    lb.querySelector("img").src = photo.src;
    lb.hidden = false;
  });
  lb.addEventListener("click", () => { lb.hidden = true; });

  // Repaint the paper only when the card really changes size (e.g. rotating the phone)
  let lastW = 0;
  new ResizeObserver(() => {
    const w = Math.round(card.getBoundingClientRect().width);
    if (!person || !w || w === lastW) { lastW = w; return; }
    lastW = w;
    if (!isRevealed(index)) show(index);
  }).observe(card);

  // ---------- confetti ----------
  const cf = $("#confetti");
  const cfx = cf.getContext("2d");
  let parts = [], cfRunning = false;
  function confetti(x, y) {
    const colors = ["#ffd166", "#c8102e", "#1f7a4c", "#ffffff", "#ff8fab", "#4cc9f0"];
    for (let i = 0; i < 140; i++) {
      const a = Math.random() * Math.PI * 2;
      const v = 4 + Math.random() * 9;
      parts.push({
        x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 6,
        size: 5 + Math.random() * 6, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4,
        color: colors[(Math.random() * colors.length) | 0], life: 0,
      });
    }
    if (!cfRunning) { cfRunning = true; requestAnimationFrame(tick); }
  }
  function tick() {
    const dpr = window.devicePixelRatio || 1;
    if (cf.width !== innerWidth * dpr) { cf.width = innerWidth * dpr; cf.height = innerHeight * dpr; }
    cfx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cfx.clearRect(0, 0, innerWidth, innerHeight);
    parts = parts.filter((p) => p.life < 160 && p.y < innerHeight + 40);
    for (const p of parts) {
      p.vy += 0.25; p.vx *= 0.985; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life++;
      cfx.save();
      cfx.translate(p.x, p.y); cfx.rotate(p.rot);
      cfx.globalAlpha = Math.max(0, 1 - p.life / 160);
      cfx.fillStyle = p.color;
      cfx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      cfx.restore();
    }
    if (parts.length) requestAnimationFrame(tick);
    else { cfRunning = false; cfx.clearRect(0, 0, innerWidth, innerHeight); }
  }

  // ---------- falling snow ----------
  (function snow() {
    const c = $("#snow"), x = c.getContext("2d");
    let flakes = [];
    function size() {
      const dpr = window.devicePixelRatio || 1;
      c.width = innerWidth * dpr; c.height = innerHeight * dpr;
      x.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round((innerWidth * innerHeight) / 9000);
      flakes = Array.from({ length: n }, () => ({
        x: Math.random() * innerWidth, y: Math.random() * innerHeight,
        r: 0.8 + Math.random() * 2.4, s: 0.3 + Math.random() * 0.9, d: Math.random() * Math.PI * 2,
      }));
    }
    function frame() {
      x.clearRect(0, 0, innerWidth, innerHeight);
      x.fillStyle = "rgba(255,255,255,.75)";
      for (const f of flakes) {
        f.y += f.s; f.d += 0.01; f.x += Math.sin(f.d) * 0.3;
        if (f.y > innerHeight + 5) { f.y = -5; f.x = Math.random() * innerWidth; }
        x.beginPath(); x.arc(f.x, f.y, f.r, 0, Math.PI * 2); x.fill();
      }
      requestAnimationFrame(frame);
    }
    addEventListener("resize", size);
    size(); frame();
  })();

  // ---------- start ----------
  buildPicker();
  const wanted = new URLSearchParams(location.search).get("for");
  const match = wanted && CFG.family.find((p) => p.name.toLowerCase() === wanted.toLowerCase());
  const start = () => (match ? openPerson(match) : showPicker());
  // wait for the fonts so the gift tag text uses them
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(start, start);
})();
