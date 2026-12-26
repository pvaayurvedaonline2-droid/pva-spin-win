/* Game rules and storage. No drawing here, so the prize logic is easy to check. */
window.PVA = window.PVA || {};
(() => {
  // ---- Demo data: edit here, or in the Staff settings panel on the page ----
  const DEMO_PRIZES = [
    { id: 'tea', name: 'Herbal tea', icon: 'tea', stock: 20, chance: 24 },
    { id: 'kit', name: 'Ayurvedic wellness kit', icon: 'kit', stock: 4, chance: 10 },
    { id: 'soap', name: 'Herbal soap', icon: 'soap', stock: 20, chance: 22 },
    { id: 'oil', name: 'Herbal oil', icon: 'oil', stock: 12, chance: 18 },
    { id: 'souvenir', name: 'PVA souvenir', icon: 'lamp', stock: 15, chance: 16 },
    { id: 'voucher', name: 'Wellness consultation voucher', icon: 'voucher', stock: 5, chance: 10 },
  ];
  const KEY = 'pva-spin-win-v1';
  const fresh = () => ({
    prizes: DEMO_PRIZES.map(p => ({ ...p })), spinsAllowed: 3, spinsUsed: 0,
    pick: null, wins: [], pending: null, rot: 317, sound: true, calm: null,
  });

  const num = v => Math.max(0, Number(v) || 0);
  const mod = (a, n) => ((a % n) + n) % n;
  // A fair random number in [0, 1)
  const rand = () => crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296;

  const canWin = p => num(p.stock) >= 1 && num(p.chance) > 0;

  // The wheel: only gifts that can be won, each slice as wide as its chance.
  function slicesOf(prizes) {
    const live = prizes.filter(canWin);
    const total = live.reduce((s, p) => s + num(p.chance), 0);
    let at = 0;
    return live.map(p => {
      const share = num(p.chance) / total, s = { ...p, share, start: at, size: share * 360 };
      at += s.size;
      return s;
    });
  }

  // Which slice is under the fixed pointer at the top, for a given rotation.
  function sliceAt(slices, rot) {
    const a = mod(-rot, 360);
    return slices.find(s => a >= s.start && a < s.start + s.size) || slices[slices.length - 1];
  }

  // Draw a gift by its chance, then work out the rotation that lands on it.
  // The prize is then read back from the pointer, so the two can never differ.
  function planSpin(slices, from, turns = 7) {
    let r = rand(), i = 0;
    while (i < slices.length - 1 && r >= slices[i].share) r -= slices[i++].share;
    const s = slices[i];
    const angle = s.start + s.size * (0.12 + 0.76 * rand());
    const to = from + turns * 360 + mod(-angle - from, 360);
    return { to, prize: sliceAt(slices, to) };
  }

  function newCode(taken) {
    const abc = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
    let c;
    do c = 'DEMO-PVA-' + Array.from({ length: 6 }, () => abc[Math.floor(rand() * abc.length)]).join('');
    while (taken.includes(c));
    return c;
  }

  // Finish a spin: take one from stock, count the spin, add the win.
  function settle(st) {
    const w = st.pending;
    if (!w) return st;
    return {
      ...st, pending: null, spinsUsed: st.spinsUsed + 1, wins: [w, ...st.wins],
      prizes: st.prizes.map(p => p.id === w.prizeId ? { ...p, stock: Math.max(0, num(p.stock) - 1) } : p),
    };
  }

  function valid(s) {
    return s && Array.isArray(s.prizes) && Array.isArray(s.wins) && s.prizes.every(p => p && p.id && typeof p.name === 'string');
  }
  function load(kept) {
    if (valid(kept)) return { ...fresh(), ...kept };
    try {
      const s = JSON.parse(localStorage.getItem(KEY));
      if (valid(s)) return { ...fresh(), ...s };
    } catch (e) { /* storage blocked or empty: start from the demo data */ }
    return fresh();
  }
  function save(s) {
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* keep playing without saving */ }
  }
  const pct = x => { const v = x * 100; return (v > 0 && v < 0.1 ? '<0.1' : String(Math.round(v * 10) / 10)) + '%'; };

  Object.assign(window.PVA, { fresh, num, mod, rand, canWin, slicesOf, sliceAt, planSpin, newCode, settle, load, save, pct });
})();
