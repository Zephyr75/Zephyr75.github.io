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
  const roundKey = (person) => `round:${person.name}`;
  const keyFor = (person, i) => `gift:${person.name}:${i}:${person.presents[i].image}`;

  // ---------- theme ----------
  const THEMES = window.THEMES;
  const themeName = new URLSearchParams(location.search).get("theme") || CFG.theme || "classic";
  const THEME = THEMES[themeName] || THEMES.classic;
  const T = THEME.text;
  document.body.dataset.theme = THEMES[themeName] ? themeName : "classic";
  const fontLink = document.createElement("link");
  fontLink.rel = "stylesheet";
  fontLink.href = `https://fonts.googleapis.com/css2?${THEME.fonts}&display=swap`;
  document.head.appendChild(fontLink);

  // The screen's real visible height. Firefox for Android counts its toolbar as part of the
  // screen in CSS (100svh is too tall there), so measure it and hand it to the CSS as --svh.
  // Keep the smallest height seen, so the toolbar sliding away never resizes the card mid-scratch;
  // start again when the width changes (the phone was turned).
  let vhWidth = 0, vhMin = Infinity;
  function measureHeight() {
    const vv = window.visualViewport;
    let h = innerHeight;
    if (vv && vv.scale < 1.01) h = Math.min(h, vv.height);
    if (innerWidth !== vhWidth) { vhWidth = innerWidth; vhMin = Infinity; }
    if (h > 200 && h < vhMin) {
      vhMin = h;
      document.documentElement.style.setProperty("--svh", `${h / 100}px`);
    }
  }
  measureHeight();
  addEventListener("resize", measureHeight);
  if (window.visualViewport) visualViewport.addEventListener("resize", measureHeight);

  const initialOf = (p) => (p.initial || p.name.trim()[0] || "?").toUpperCase();

  // ---------- state ----------
  let person = null;
  let index = 0;
  let scratch = null;   // current scratch-session state
  let showToken = 0;    // which present the card is showing (ignores late image loads)

  const card = $("#card");
  const canvas = card.querySelector(".wrap");
  const ctx = canvas.getContext("2d", { willReadFrequently: true }); // software canvas, see themes.js layer()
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
    $("#title").textContent = CFG.title || T.title;
    $("#subtitle").textContent = CFG.subtitle || T.subtitle;
    $("#subtitle").hidden = !$("#subtitle").textContent;
    $("#who").textContent = T.who;
    $("#who").hidden = !T.who;
    if (T.elvish) { $("#elvish").textContent = T.elvish; $("#elvish").hidden = false; }
    $("#back").textContent = T.back;
    $("#rewrap").textContent = T.rewrap;
    $("#hint").textContent = T.hint;
    const wrap = $("#names");
    wrap.innerHTML = "";
    for (const p of CFG.family) {
      const btn = document.createElement("button");
      btn.className = "name-btn";
      const n = p.presents.length;
      btn.innerHTML = `<span class="emoji"></span><span class="initial"></span><span class="label"></span><span class="count"></span>`;
      btn.querySelector(".emoji").textContent = THEME.emoji ? p.emoji || "🎁" : "";
      btn.querySelector(".initial").textContent = initialOf(p);
      btn.querySelector(".label").textContent = p.name;
      btn.querySelector(".count").textContent = T.count(n);
      btn.addEventListener("click", () => openPerson(p));
      wrap.appendChild(btn);
    }
  }

  // ---------- gift screen ----------
  function openPerson(p) {
    person = p;
    $("#pick").hidden = true;
    $("#gifts").hidden = false;
    $("#hello").textContent = T.hello(p);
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
    // the present's name is only written in once it's unwrapped, never while it's still wrapped
    $("#caption").classList.remove("show");
    $("#caption").textContent = "";

    // wrap first, then let the photo show underneath
    paintWrapping();
    // only show the photo once *this* present's picture has loaded, so the previous present's
    // picture never peeks through the paper while the new one is still on its way
    const token = ++showToken;
    const ready = () => {
      if (token !== showToken) return;
      photoBg.style.backgroundImage = `url("${gift.image}")`;
      requestAnimationFrame(() => token === showToken && card.classList.add("ready"));
    };
    photoBg.style.backgroundImage = "none";
    photo.src = gift.image;
    if (photo.complete && photo.naturalWidth) ready();
    else { photo.addEventListener("load", ready, { once: true }); photo.addEventListener("error", ready, { once: true }); }

    if (revealed) {
      card.classList.add("revealed");
      $("#caption").textContent = gift.caption || "";
      $("#caption").classList.add("show");
    }
    updateNav();
  }

  function paintWrapping() {
    const rect = card.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    const round = Number(store.get(roundKey(person))) || 0;   // how many times it's been wrapped again
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.save();
    THEME.draw(ctx, rect.width, rect.height, {
      name: person.name,
      initial: initialOf(person),
      number: index + 1,
      total: person.presents.length,
      round,
      paperIndex: CFG.family.indexOf(person) * 2 + index + round * 3,
      seed: round ? `${person.name}/${index}/${round}` : `${person.name}/${index}`,
    });
    ctx.restore();
    scratch = { dpr, w: rect.width, h: rect.height, last: null, lastCheck: 0, done: false };
  }

  // one labelled button per present (most people have one or two)
  function updateNav() {
    const n = person.presents.length;
    const tabs = $("#tabs");
    tabs.innerHTML = "";
    tabs.hidden = n < 2;
    person.presents.forEach((_, i) => {
      const b = document.createElement("button");
      b.className = "tab" + (i === index ? " current" : "") + (isRevealed(i) ? " open" : "");
      b.innerHTML = `<span class="t-name"></span><span class="t-sub"></span>`;
      b.querySelector(".t-name").textContent = T.tab ? T.tab(i) : `Present ${i + 1}`;
      b.querySelector(".t-sub").textContent = isRevealed(i) ? T.tabOpen || "unwrapped" : T.tabShut || "wrapped";
      if (i === index) b.setAttribute("aria-current", "true");
      b.addEventListener("click", () => i !== index && show(i));
      tabs.appendChild(b);
    });
    const opened = person.presents.filter((_, i) => isRevealed(i)).length;
    $("#counter").textContent =
      opened === n ? (CFG.endMessage || T.done) : T.counter(index, n, opened);
    $("#rewrap").hidden = opened === 0;
  }

  // ---------- scratching ----------
  function pos(e) {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  // Tear the paper: ragged pieces come away along the finger's path.
  function tearPiece(x, y, R, dir) {
    const n = 18 + ((Math.random() * 8) | 0);
    const start = Math.random() * Math.PI * 2;
    const pts = [];
    for (let i = 0; i < n; i++) {
      const a = start + (i / n) * Math.PI * 2 + (Math.random() - 0.5) * 0.25;
      let rr = R * (0.55 + Math.random() * 0.45);
      if (Math.random() < 0.18) rr *= 1.3 + Math.random() * 0.3;   // a jagged tongue
      if (Math.random() < 0.12) rr *= 0.6;                         // a bite
      // stretch a little along the direction of the swipe
      const lx = Math.cos(a) * rr * 1.35, ly = Math.sin(a) * rr * 0.85;
      pts.push([x + lx * Math.cos(dir) - ly * Math.sin(dir), y + lx * Math.sin(dir) + ly * Math.cos(dir)]);
    }
    // just the hole: no rim, no shading
    ctx.globalCompositeOperation = "destination-out";
    ctx.fillStyle = "#000";
    ctx.beginPath();
    pts.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)));
    ctx.closePath();
    ctx.fill();
  }

  // After each swipe, little islands of paper left between the tears are swept away.
  // The canvas is looked at in 2x2-pixel cells; any patch of paper smaller than
  // about one torn piece is cleared.
  function sweepCrumbs() {
    const W = canvas.width, H = canvas.height;
    if (!W || !H) return;
    const img = ctx.getImageData(0, 0, W, H), d = img.data;
    const C = 2, cw = Math.ceil(W / C), ch = Math.ceil(H / C);
    const paper = new Uint8Array(cw * ch);
    for (let cy = 0; cy < ch; cy++)
      for (let cx = 0; cx < cw; cx++) {
        const x = Math.min(cx * C + 1, W - 1), y = Math.min(cy * C + 1, H - 1);
        if (d[(y * W + x) * 4 + 3] > 24) paper[cy * cw + cx] = 1;
      }
    const label = new Int32Array(cw * ch), stack = new Int32Array(cw * ch);
    const minCells = Math.PI * Math.pow(BRUSH * 0.9 * scratch.dpr / C, 2);
    let changed = false, id = 0;
    for (let i = 0; i < paper.length; i++) {
      if (!paper[i] || label[i]) continue;
      id++;
      let top = 0, n = 0;
      const cells = [];
      stack[top++] = i; label[i] = id;
      while (top) {
        const c = stack[--top]; n++;
        if (n <= minCells) cells.push(c);
        const cx = c % cw, cy = (c / cw) | 0;
        for (const [nx, ny] of [[cx + 1, cy], [cx - 1, cy], [cx, cy + 1], [cx, cy - 1]]) {
          if (nx < 0 || ny < 0 || nx >= cw || ny >= ch) continue;
          const k = ny * cw + nx;
          if (paper[k] && !label[k]) { label[k] = id; stack[top++] = k; }
        }
      }
      if (n > minCells) continue;
      changed = true;
      for (const c of cells) { // clear the cell and its neighbours' faint edge pixels
        const cx = (c % cw) * C, cy = ((c / cw) | 0) * C;
        for (let y = Math.max(cy - 1, 0); y < Math.min(cy + C + 1, H); y++)
          for (let x = Math.max(cx - 1, 0); x < Math.min(cx + C + 1, W); x++) {
            const nb = label[((y / C) | 0) * cw + ((x / C) | 0)];
            if (nb === 0 || nb === id) d[(y * W + x) * 4 + 3] = 0;
          }
      }
    }
    if (changed) ctx.putImageData(img, 0, 0);
  }

  function scratchTo(p) {
    ctx.globalAlpha = 1;
    ctx.shadowColor = "transparent";
    const from = scratch.last || p;
    const dx = p.x - from.x, dy = p.y - from.y;
    const dist = Math.hypot(dx, dy);
    const dir = dist > 0.5 ? Math.atan2(dy, dx) : scratch.dir || 0;
    scratch.dir = dir;
    if (!scratch.last) { tearPiece(p.x, p.y, BRUSH * (0.8 + Math.random() * 0.4), dir); scratch.last = p; scratch.carry = 0; return; }
    let t = scratch.carry || 0;
    const step = BRUSH * 0.55;
    while (t <= dist) {
      const k = dist ? t / dist : 0;
      tearPiece(from.x + dx * k, from.y + dy * k, BRUSH * (0.7 + Math.random() * 0.55), dir + (Math.random() - 0.5) * 0.5);
      t += step * (0.7 + Math.random() * 0.6);
    }
    scratch.carry = t - dist;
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
    $("#caption").textContent = person.presents[index].caption || "";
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
  const stop = () => { if (drawing) { drawing = false; scratch.last = null; sweepCrumbs(); maybeReveal(true); } };
  canvas.addEventListener("pointerup", stop);
  canvas.addEventListener("pointercancel", stop);
  canvas.addEventListener("contextmenu", (e) => e.preventDefault());

  // ---------- buttons ----------
  $("#back").addEventListener("click", showPicker);
  $("#rewrap").addEventListener("click", () => {
    person.presents.forEach((_, i) => store.del(keyFor(person, i)));
    store.set(roundKey(person), String((Number(store.get(roundKey(person))) || 0) + 1)); // new paper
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
    const colors = THEME.confetti;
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
    if (!THEME.snow) return;
    addEventListener("resize", size);
    size(); frame();
  })();

  // ---------- start ----------
  buildPicker();
  const wanted = new URLSearchParams(location.search).get("for");
  const match = wanted && CFG.family.find((p) => p.name.toLowerCase() === wanted.toLowerCase());
  const start = () => (match ? openPerson(match) : showPicker());
  // wait (briefly) for the fonts so the gift tags are written in them
  const fontsReady = new Promise((res) => fontLink.addEventListener("load", res, { once: true }))
    .then(() => Promise.all(THEME.load.map((f) => document.fonts.load(f))));
  Promise.race([fontsReady, new Promise((res) => setTimeout(res, 2500))]).then(start, start);
})();
