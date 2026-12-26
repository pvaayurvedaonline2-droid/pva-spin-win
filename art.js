/* Drawings, label fitting, sound and confetti. */
window.PVA = window.PVA || {};
(() => {
  const html = htm.bind(React.createElement);
  const G = '#d99a2b', GL = '#f7d57e', GD = '#9a6112', D = '#0b3325', L = '#5f9443', C = '#fff6df';

  // Gift pictures, each in a 64 x 64 box
  const ICONS = {
    tea: html`<g>
      <path d="M24 17c-4-4 4-6 0-11M34 17c-4-4 4-6 0-11" fill="none" stroke=${GL} strokeWidth="3" strokeLinecap="round"/>
      <path d="M46 28h6a7 7 0 0 1 0 15h-7" fill="none" stroke=${GD} strokeWidth="5"/>
      <path d="M10 23h38v13c0 11-8 17-19 17S10 47 10 36z" fill=${C}/><path d="M37 23h11v13c0 11-8 17-19 17 8-4 8-17 8-30z" fill="#e6cf9c"/>
      <ellipse cx="29" cy="23" rx="19" ry="4" fill="#a8641c"/><path d="M20 42c0-8 6-11 13-11 0 8-5 12-13 11z" fill=${L}/>
      <path d="M8 54h42l-4 5H12z" fill=${G}/></g>`,
    kit: html`<g><path d="M20 22c0-14 24-14 24 0" fill="none" stroke=${GD} strokeWidth="5"/>
      <rect x="6" y="20" width="52" height="37" rx="5" fill=${G}/><path d="M42 20h11a5 5 0 0 1 5 5v27a5 5 0 0 1-5 5H42z" fill="#b87a1c"/>
      <rect x="6" y="33" width="52" height="5" fill=${GL}/><circle cx="32" cy="37" r="12" fill=${C}/>
      <path d="M32 45c-9-5-7-13 0-17 7 4 9 12 0 17z" fill=${L}/><path d="M32 46V33" stroke=${D} strokeWidth="1.6"/></g>`,
    soap: html`<g><path d="M8 34l10-11h36l4 11v13a5 5 0 0 1-5 5H13a5 5 0 0 1-5-5z" fill="#4c7f37"/>
      <path d="M8 34l10-11h36l4 11z" fill="#a9cb74"/><rect x="8" y="34" width="50" height="18" rx="4" fill="#77a94c"/>
      <path d="M24 46c0-7 7-9 16-9-1 8-8 11-16 9z" fill=${C}/>
      <circle cx="17" cy="14" r="6" fill=${C}/><circle cx="30" cy="10" r="4" fill=${C}/><circle cx="42" cy="15" r="3" fill=${C}/></g>`,
    oil: html`<g><rect x="26" y="4" width="13" height="10" rx="2" fill=${GD}/><path d="M27 14h11v7c8 4 11 9 11 16v17a6 6 0 0 1-6 6H22a6 6 0 0 1-6-6V37c0-7 3-12 11-16z" fill="#c98420"/>
      <path d="M38 21c8 4 11 9 11 16v17a6 6 0 0 1-6 6h-6c5-10 4-28 1-39z" fill="#99590f"/>
      <rect x="16" y="35" width="33" height="17" fill=${C}/><path d="M32.500 38c6 6 5 11 0 12-5-1-6-6 0-12z" fill=${L}/>
      <path d="M21 32c1-3 3-5 6-6" stroke=${GL} strokeWidth="3" fill="none" strokeLinecap="round"/></g>`,
    lamp: html`<g><path d="M32 2c7 8 6 13 0 15-6-2-7-7 0-15z" fill="#f08a1d"/><path d="M32 8c3 4 3 7 0 8-3-1-3-4 0-8z" fill="#fff1b0"/>
      <path d="M8 20h48c-2 9-11 13-24 13S10 29 8 20z" fill=${G}/><path d="M36 20h20c-2 9-11 13-24 13 4-3 5-8 4-13z" fill="#a96d17"/>
      <rect x="28" y="32" width="8" height="18" fill=${G}/><ellipse cx="32" cy="40" rx="8" ry="4" fill=${GL}/>
      <path d="M22 50h20l8 10H14z" fill=${G}/><path d="M35 50h7l8 10H38z" fill="#a96d17"/><path d="M8 20h48" stroke=${GL} strokeWidth="3" strokeLinecap="round"/></g>`,
    voucher: html`<g><path d="M4 16h56v11a6 6 0 0 0 0 12v11H4V39a6 6 0 0 0 0-12z" fill=${C}/><path d="M42 16h18v11a6 6 0 0 0 0 12v11H42z" fill=${G}/>
      <path d="M42 18v31" stroke=${D} strokeWidth="2" strokeDasharray="3 3"/>
      <path d="M23 42c-12-6-9-15 0-20 9 5 12 14 0 20z" fill=${L}/><path d="M23 44V29" stroke=${D} strokeWidth="1.800"/>
      <path d="M51 27v12M45 33h12" stroke=${C} strokeWidth="4" strokeLinecap="round"/></g>`,
    gift: html`<g><path d="M32 18C18 18 16 4 25 5c5 1 7 8 7 13 0-5 2-12 7-13 9-1 7 13-7 13z" fill="none" stroke=${GL} strokeWidth="4"/>
      <rect x="10" y="28" width="44" height="30" rx="3" fill="#2f7a52"/><rect x="6" y="18" width="52" height="12" rx="3" fill="#49986a"/>
      <rect x="27" y="18" width="10" height="40" fill=${GL}/></g>`,
  };
  const ICON_NAMES = { tea: 'Tea cup', kit: 'Kit box', soap: 'Soap bar', oil: 'Oil bottle', lamp: 'Brass lamp', voucher: 'Voucher', gift: 'Gift box' };
  const Icon = ({ name, size = 40 }) => html`<svg viewBox="0 0 64 64" width=${size} height=${size} aria-hidden="true" className="gicon">${ICONS[name] || ICONS.gift}</svg>`;

  // Slice colours: [fill, label]
  const TONES = [['#fff0cc', D], ['#1c6a48', C], ['#e9b143', D], ['#0f4632', C], ['#bcd07f', D], ['#a2541a', C]];
  const tone = (i, n) => TONES[i === n - 1 && n > 1 && i % 6 === 0 ? 3 : i % 6];

  // A palm frond: curved stem with paired leaflets
  function frond(len, bend, n) {
    const leaf = [], P = t => [len * t, -bend * Math.sin(t * Math.PI * 0.55)];
    for (let i = 1; i <= n; i++) {
      const t = i / (n + 1), [x, y] = P(t), l = len * 0.44 * Math.sin(Math.PI * (0.16 + t * 0.78)) + 14;
      for (const s of [-1, 1]) {
        const a = s * (1.12 - t * 0.55), dx = Math.cos(a) * l, dy = Math.sin(a) * l + l * 0.16, w = l * 0.05;
        leaf.push(`M${x} ${y}Q${x + dx * 0.45 - dy * 0.1 - w} ${y + dy * 0.45 + w * s} ${x + dx} ${y + dy}Q${x + dx * 0.55 + w} ${y + dy * 0.4 - w * s} ${x} ${y}`);
      }
    }
    const [ex, ey] = P(1), [mx, my] = P(0.5);
    return { leaves: leaf.join(''), stem: `M0 0Q${mx} ${my * 1.25} ${ex} ${ey}` };
  }
  const F1 = frond(430, 90, 14), F2 = frond(330, 60, 12);
  const Frond = ({ f, t, fill, stem }) => html`<g transform=${t}><path d=${f.leaves} fill=${fill}/><path d=${f.stem} fill="none" stroke=${stem} strokeWidth="4" strokeLinecap="round"/></g>`;
  const Botanics = () => html`<div className="botanics" aria-hidden="true">
    <svg className="b-left" viewBox="0 0 480 520">
      <${Frond} f=${F1} t="translate(-30 520) rotate(-78)" fill="#125039" stem="#1b6446"/>
      <${Frond} f=${F1} t="translate(-40 530) rotate(-42)" fill="#17603f" stem="#2b7d55"/>
      <${Frond} f=${F2} t="translate(-30 535) rotate(-12)" fill="#237349" stem="#4a9a63"/></svg>
    <svg className="b-right" viewBox="0 0 480 520">
      <${Frond} f=${F1} t="translate(510 -20) rotate(102)" fill="#125039" stem="#1b6446"/>
      <${Frond} f=${F1} t="translate(515 -30) rotate(138)" fill="#17603f" stem="#2b7d55"/>
      <${Frond} f=${F2} t="translate(510 -20) rotate(168)" fill="#237349" stem="#4a9a63"/></svg></div>`;

  // Fit a gift name inside its slice: the biggest type over 1 to 4 lines that stays inside.
  const ctx = document.createElement('canvas').getContext('2d');
  const RO = 209, RI = 98;
  function fitLabel(name, size) {
    ctx.font = '800 100px Mukta, sans-serif';
    const words = name.trim().split(/\s+/), W = s => ctx.measureText(s).width / 100;
    const half = size / 2, tan = half >= 80 ? 99 : Math.tan(half * Math.PI / 180);
    let best = { fs: 0, lines: [name] };
    const tryWrap = lines => {
      for (let fs = 30; fs > best.fs && fs >= 9; fs -= 0.5) {
        const lh = fs * 0.98, ok = lines.every((l, i) => {
          const inner = RO - W(l) * fs, y = Math.abs((i - (lines.length - 1) / 2) * lh) + fs * 0.42;
          return inner >= RI && y <= tan * inner - 2 && Math.hypot(RO, y) < 231;
        });
        if (ok) { best = { fs, lines }; break; }
      }
    };
    for (let m = 0; m < 1 << Math.min(words.length - 1, 5); m++) {
      const lines = [words[0]];
      words.slice(1).forEach((w, i) => { if (m >> Math.min(i, 4) & 1) lines.push(w); else lines[lines.length - 1] += ' ' + w; });
      if (lines.length <= 4) tryWrap(lines);
    }
    return best;
  }
  const pt = (r, deg) => { const a = (deg - 90) * Math.PI / 180; return [r * Math.cos(a), r * Math.sin(a)]; };
  function slicePath(s, r) {
    if (s.size > 359.9) return `M0 ${-r}A${r} ${r} 0 1 1 0 ${r}A${r} ${r} 0 1 1 0 ${-r}Z`;
    const [x1, y1] = pt(r, s.start), [x2, y2] = pt(r, s.start + s.size);
    return `M0 0L${x1} ${y1}A${r} ${r} 0 ${s.size > 180 ? 1 : 0} 1 ${x2} ${y2}Z`;
  }

  // ---- Sound (made in the browser, no files) ----
  let ac;
  const audio = () => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume().catch(() => {}); } catch (e) { ac = null; } return ac; };
  function tone1(f, at, len, vol, type) {
    if (!ac) return;
    const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at;
    o.type = type; o.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len);
  }
  const sfx = {
    wake: audio,
    tick: () => tone1(1250, 0, 0.035, 0.09, 'triangle'),
    win: () => [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => { tone1(f, i * 0.12, 0.5, 0.13, 'triangle'); tone1(f * 2, i * 0.12, 0.25, 0.03, 'sine'); }),
    nice: () => [523, 659, 784].forEach((f, i) => tone1(f, i * 0.14, 0.6, 0.12, 'triangle')),
  };

  // ---- Confetti: gold strips, leaves and marigold petals ----
  function confetti(cv) {
    const c = cv.getContext('2d'), dpr = Math.min(2, devicePixelRatio || 1), w = innerWidth, h = innerHeight;
    cv.width = w * dpr; cv.height = h * dpr; c.scale(dpr, dpr);
    const cols = [GL, '#e9b143', C, '#8fbf5a', '#f08a1d'];
    const bits = Array.from({ length: w < 600 ? 110 : 190 }, (_, i) => {
      const side = i % 2 ? 1 : -1, sp = 9 + Math.random() * 13, a = Math.random() * 0.9 + 0.35;
      return { x: side > 0 ? -10 : w + 10, y: h * 0.72, vx: side * Math.cos(a) * sp * Math.min(1.25, w / 900 + 0.35), vy: -Math.sin(a) * sp * 1.25,
        r: Math.random() * 6, vr: Math.random() * 0.3 - 0.15, s: 5 + Math.random() * 7, k: i % 3, f: cols[i % 5] };
    });
    let id, last = performance.now(), age = 0;
    (function step(now) {
      const dt = Math.min(2.5, Math.max(0, (now - last) / 16.7)); last = now; age += dt;
      c.clearRect(0, 0, w, h);
      for (const b of bits) {
        b.vy += 0.3 * dt; b.vx *= 0.99 ** dt; if (b.vy > 4) b.vy = 4;
        b.x += b.vx * dt + Math.sin(age / 14 + b.r) * 0.6; b.y += b.vy * dt; b.r += b.vr * dt;
        c.save(); c.translate(b.x, b.y); c.rotate(b.r); c.scale(1, Math.abs(Math.cos(b.r * 1.6)) * 0.8 + 0.2); c.fillStyle = b.f;
        c.beginPath();
        if (b.k === 0) c.rect(-b.s / 2, -b.s, b.s, b.s * 2);
        else if (b.k === 1) { c.moveTo(-b.s, 0); c.quadraticCurveTo(0, -b.s, b.s, 0); c.quadraticCurveTo(0, b.s, -b.s, 0); }
        else c.arc(0, 0, b.s * 0.6, 0, 7);
        c.fill(); c.restore();
      }
      if (age < 420) id = requestAnimationFrame(step); else c.clearRect(0, 0, w, h);
    })(last);
    return () => cancelAnimationFrame(id);
  }

  Object.assign(window.PVA, { html, Icon, ICONS, ICON_NAMES, tone, Botanics, fitLabel, slicePath, RO, sfx, confetti });
})();
