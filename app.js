/* The page: React components, written with htm so no build step is needed. */
(() => {
  const { useState, useEffect, useLayoutEffect, useRef, useMemo, useCallback } = React;
  const { html, Icon, ICONS, ICON_NAMES, tone, Botanics, fitLabel, slicePath, RO, sfx, confetti,
    fresh, num, mod, canWin, slicesOf, planSpin, newCode, settle, load, save, pct } = PVA;

  // To use the real logo: put the file beside index.html and name it here, e.g. 'logo.png'.
  const LOGO = '';
  const SPIN_MS = 5400, PEGS = 24;
  const nameOf = p => p.name.trim() || 'Unnamed gift';
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

  const UI = {
    sound: 'M4 9v6h4l6 5V4L8 9zM17 8.500a5 5 0 0 1 0 7M19.500 6a8.500 8.500 0 0 1 0 12',
    mute: 'M4 9v6h4l6 5V4L8 9zM17 9.500l5 5M22 9.500l-5 5',
    motion: 'M3 8h11a3 3 0 1 0-3-3M3 12h16a3 3 0 1 1-3 3M3 16h7a2.500 2.500 0 1 1-2.500 2.500',
    staff: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 4.500v5M9 14.500v5',
    x: 'M6 6l12 12M18 6L6 18', check: 'M5 12.500l4.500 4.500L19 7.500', bin: 'M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13',
  };
  const Ui = ({ n }) => html`<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d=${UI[n]}/></svg>`;

  const Brand = () => html`<a className="brand" href="#top">${LOGO
    ? html`<img src=${LOGO} alt="PVA Ayurvedic Hospital & Panchakarma Institute, Kerala"/>`
    : html`<b>PVA</b><span>Ayurvedic Hospital &<br/>Panchakarma Institute, Kerala</span>`}</a>`;

  // Native dialog: focus stays inside, Escape closes, focus returns afterwards.
  function Modal({ label, onClose, className = '', children }) {
    const ref = useRef();
    useEffect(() => {
      const d = ref.current, back = document.activeElement;
      if (!d.open) d.showModal();
      const first = d.querySelector('[data-first]'); if (first) first.focus();
      return () => { if (d.open) d.close(); if (back && back.isConnected) back.focus({ preventScroll: true }); };
    }, []);
    return html`<dialog ref=${ref} className=${className} aria-label=${label}
      onCancel=${e => { e.preventDefault(); onClose(); }}
      onMouseDown=${e => e.target === e.currentTarget && onClose()}>${children}</dialog>`;
  }
  const Close = ({ onClick }) => html`<button type="button" className="close" onClick=${onClick} aria-label="Close"><${Ui} n="x"/></button>`;

  // ---------- Wheel ----------
  const BULBS = Array.from({ length: PEGS }, (_, i) => { const a = i / PEGS * Math.PI * 2; return [280 + 253 * Math.sin(a), 280 - 253 * Math.cos(a)]; });

  const Rotor = React.memo(function Rotor({ slices, onPick, fonts }) {
    const labels = useMemo(() => slices.map(s => fitLabel(nameOf(s), s.size)), [slices, fonts]);
    return html`<svg viewBox="-236 -236 472 472" role="img" aria-label=${'Prize wheel with ' + slices.map(s => `${nameOf(s)} ${pct(s.share)}`).join(', ')}>
      ${slices.map((s, i) => {
        const [fill, ink] = tone(i, slices.length), l = labels[i], mid = s.start + s.size / 2;
        return html`<g key=${s.id} className="slice" onClick=${() => onPick(s.id)}>
          <path d=${slicePath(s, 235)} fill=${fill} stroke="#d99a2b" strokeWidth="3"/>
          <g transform=${`rotate(${mid - 90})`}>
            ${l.fs > 0 && l.lines.map((t, j) => html`<text key=${j} x=${RO - 2} y=${(j - (l.lines.length - 1) / 2) * l.fs * 0.98 + l.fs * 0.34} fontSize=${l.fs} fill=${ink} textAnchor="end">${t}</text>`)}
            ${s.size >= 24 && html`<g transform="translate(76 0) rotate(90) translate(-19 -19) scale(.6)">${ICONS[s.icon] || ICONS.gift}</g>`}
          </g></g>`;
      })}
      ${!slices.length && html`<circle r="235" fill="#1c6a48"/>`}
      ${BULBS.map((_, i) => html`<circle key=${i} cx=${230 * Math.sin((i + .5) / PEGS * 6.28319)} cy=${-230 * Math.cos((i + .5) / PEGS * 6.28319)} r="3.6" fill="#f7d57e" stroke="#9a6112"/>`)}
    </svg>`;
  });

  function Wheel({ slices, onPick, spinning, rotorRef, pointerRef, fonts }) {
    return html`<div className=${'wheel' + (spinning ? ' spinning' : '')}>
      <svg className="frame" viewBox="0 0 560 640" aria-hidden="true">
        <defs>
          <linearGradient id="brass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fbe19a"/><stop offset=".45" stopColor="#dc9f30"/><stop offset="1" stopColor="#8f5a10"/></linearGradient>
          <linearGradient id="brass2" x1="0" x2="1"><stop offset="0" stopColor="#f3c964"/><stop offset=".5" stopColor="#d2922a"/><stop offset="1" stopColor="#8a540d"/></linearGradient>
          <radialGradient id="glow"><stop offset=".6" stopColor="#f7d57e" stopOpacity=".34"/><stop offset="1" stopColor="#f7d57e" stopOpacity="0"/></radialGradient>
        </defs>
        <ellipse cx="280" cy="628" rx="230" ry="12" fill="#052018" opacity=".55"/>
        <path d="M196 440L120 612h72l66-140zM364 440l76 172h-72l-66-140z" fill="url(#brass2)"/>
        <path d="M196 440L120 612h16l74-160z" fill="#fbe19a" opacity=".6"/>
        <path d="M84 606h392l14 22H70z" fill="url(#brass2)"/><path d="M84 606h392" stroke="#fbe19a" strokeWidth="3"/>
        <circle cx="280" cy="280" r="279" fill="url(#glow)"/>
        <circle cx="280" cy="280" r="268" fill="url(#brass)"/><circle cx="280" cy="280" r="262" fill="#0a3a29"/><circle cx="280" cy="280" r="243" fill="url(#brass)"/>
        ${BULBS.map(([x, y], i) => html`<g key=${i} className=${'bulb ' + (i % 2 ? 'odd' : 'even')}><circle cx=${x} cy=${y} r="7" fill="#f3b63f"/><circle cx=${x} cy=${y} r="4" fill="#fffbe6"/></g>`)}
      </svg>
      <div className="rotor" ref=${rotorRef}><${Rotor} ...${{ slices, onPick, fonts }}/></div>
      <svg className="over" viewBox="0 0 560 640" aria-hidden="true">
        <circle cx="280" cy="284" r="50" fill="#052018" opacity=".35"/>
        <circle cx="280" cy="280" r="50" fill="url(#brass)"/><circle cx="280" cy="280" r="41" fill="#0b3b2a"/>
        ${[-60, -30, 0, 30, 60].map(a => html`<path key=${a} transform=${`translate(280 304) rotate(${a})`} d="M0 0C-12-14-9-32 0-44 9-32 12-14 0 0z" fill=${a % 60 ? '#e9b143' : '#fff0cc'} stroke="#0b3b2a" strokeWidth="2"/>`)}
        <g transform="translate(61.6 1.3) scale(.78)"><g ref=${pointerRef} className="pointer"><path d="M280 88C250 56 248 28 262 12c10-9 26-9 36 0 14 16 12 44-18 76z" fill="#052018" opacity=".4" transform="translate(3 5)"/>
          <path d="M280 88C250 56 248 28 262 12c10-9 26-9 36 0 14 16 12 44-18 76z" fill="#fff6df" stroke="#9a6112" strokeWidth="3"/>
          <path d="M280 82C296 60 306 34 295 15c-5-5-10-6-15-6z" fill="#ecd49a"/><circle cx="280" cy="30" r="9" fill="#f08a1d"/></g></g>
      </svg></div>`;
  }

  // ---------- Gift list with odds ----------
  function GiftList({ prizes, slices, pickId, onPick, disabled, group }) {
    return html`<div className="gifts" role="radiogroup" aria-label="Choose your preferred gift">${prizes.map(p => {
      const i = slices.findIndex(s => s.id === p.id), live = i >= 0;
      return html`<label key=${p.id} className=${'gift' + (live ? '' : ' out')}>
        <input type="radio" name=${group} id=${group + '-' + p.id} checked=${live && pickId === p.id} disabled=${disabled || !live} onChange=${() => onPick(p.id)}/>
        <i style=${{ background: live ? tone(i, slices.length)[0] : '#6d8377' }}><${Icon} name=${p.icon} size=${34}/></i>
        <span><b>${nameOf(p)}</b><small>${num(p.stock) < 1 ? 'Out of stock' : live ? plural(Math.floor(num(p.stock)), 'gift') + ' left' : 'Not in this draw'}</small></span>
        <em>${live ? pct(slices[i].share) : '0%'}</em></label>`;
    })}</div>`;
  }

  // ---------- Winner ----------
  function CopyCode({ code }) {
    const [msg, set] = useState('Copy');
    return html`<div className="code"><div><small>Demo claim code</small><strong>${code}</strong></div>
      <button type="button" className="plain" onClick=${() => navigator.clipboard.writeText(code).then(() => set('Copied'), () => set('Select it to copy')).catch(() => set('Select it to copy'))}>${msg}</button></div>`;
  }
  function Winner({ win, calm, onClaim, onClose }) {
    const cv = useRef(), chosen = win.pickId === win.prizeId;
    useEffect(() => { if (chosen && !calm) return confetti(cv.current); }, []);
    return html`<${Modal} label="Your prize" onClose=${onClose}>
      ${chosen && html`<canvas ref=${cv} className="confetti" aria-hidden="true"/>`}
      <div className=${'card win' + (chosen ? ' chosen' : '')}><${Close} onClick=${onClose}/>
        <div className="medal"><svg className="rays" viewBox="-100 -100 200 200" aria-hidden="true">${Array.from({ length: 16 }, (_, i) => html`<path key=${i} transform=${`rotate(${i * 22.5})`} d="M0 0L-9-98H9Z" fill="#e9b143"/>`)}</svg><div><${Icon} name=${win.icon} size=${88}/></div></div>
        <h2>${chosen ? 'You won your chosen gift!' : 'You won ' + win.name + '!'}</h2>
        ${chosen ? html`<p className="prize">${win.name}</p><p>Congratulations! The wheel stopped on the very gift you picked.</p>`
          : html`<p>Congratulations! You hoped for ${win.pickName}, and the wheel stopped on ${win.name}. This gift is yours.</p>`}
        <${CopyCode} code=${win.code}/>
        <div className="row"><button type="button" className="gold" data-first onClick=${onClaim}>Claim Gift</button><button type="button" className="plain" onClick=${onClose}>Back to the wheel</button></div>
        <p className="fine">Demo only. This code has no value until PVA approves the real promotion.</p>
      </div><//>`;
  }

  // ---------- Claim form ----------
  function Claim({ win, draft, setDraft, onSave, onClose }) {
    const [err, setErr] = useState({});
    const submit = e => {
      e.preventDefault();
      const name = draft.name.trim(), phone = draft.phone.trim(), digits = phone.replace(/\D/g, ''), er = {};
      if (name.length < 2) er.name = 'Enter your name.';
      if (!/^\+?[\d\s()-]+$/.test(phone) || digits.length < 7 || digits.length > 15) er.phone = 'Enter a phone number with 7 to 15 digits.';
      setErr(er);
      if (er.name || er.phone) document.getElementById(er.name ? 'claim-name' : 'claim-phone').focus();
      else onSave(name, phone);
    };
    if (win.claim) return html`<${Modal} label="Demo claim saved" onClose=${onClose}><div className="card win"><${Close} onClick=${onClose}/>
      <div className="done"><${Ui} n="check"/></div><h2>Demo claim saved</h2>
      <p>Thank you, ${win.claim.name}. In the real promotion, you would show this code at the PVA front desk to collect your ${win.name}.</p>
      <${CopyCode} code=${win.code}/><div className="row"><button type="button" className="gold" onClick=${onClose}>Back to the wheel</button></div>
      <p className="fine">Saved in this browser only. Nothing was sent to PVA.</p></div><//>`;
    const field = (id, label, type, auto) => html`<label htmlFor=${'claim-' + id}>${label}
      <input id=${'claim-' + id} data-first=${id === 'name' ? '' : null} type=${type} autoComplete=${auto} maxLength="60" value=${draft[id]} aria-invalid=${!!err[id]} aria-describedby=${'err-' + id} onChange=${e => { setDraft({ ...draft, [id]: e.target.value }); setErr({ ...err, [id]: '' }); }}/>
      <span className="err" id=${'err-' + id} role="alert">${err[id]}</span></label>`;
    return html`<${Modal} label="Claim your gift" onClose=${onClose}><form className="card claim" onSubmit=${submit} noValidate><${Close} onClick=${onClose}/>
      <div className="claimhead"><${Icon} name=${win.icon} size=${60}/><div><h2>Claim your gift</h2><p>${win.name}, code ${win.code}</p></div></div>
      <p className="demo">This is a demo claim. Your entry stays in this browser and no real gift will be issued.</p>
      ${field('name', 'Your name', 'text', 'name')}${field('phone', 'Phone number', 'tel', 'tel')}
      <div className="row"><button className="gold">Save demo claim</button><button type="button" className="plain" onClick=${onClose}>Not now</button></div></form><//>`;
  }

  // ---------- Staff settings ----------
  function Staff({ store, setStore, slices, onClose, onReset }) {
    const [undo, setUndo] = useState(null), [ask, setAsk] = useState(''), [copied, setCopied] = useState('');
    const edit = (id, k, v) => setStore(s => ({ ...s, prizes: s.prizes.map(p => p.id === id ? { ...p, [k]: v } : p) }));
    const whole = v => v === '' ? '' : String(Math.min(99999, Math.max(0, Math.floor(Number(v) || 0))));
    const claims = store.wins.filter(w => w.claim);
    const add = () => {
      const id = 'p' + Date.now().toString(36);
      setStore(s => ({ ...s, prizes: [...s.prizes, { id, name: 'New gift', icon: 'gift', stock: 10, chance: 10 }] }));
      setTimeout(() => { const el = document.getElementById('name-' + id); if (el) { el.focus(); el.select(); } }, 60);
    };
    const remove = p => { setUndo({ p, at: store.prizes.indexOf(p) }); setStore(s => ({ ...s, prizes: s.prizes.filter(q => q.id !== p.id) })); };
    const putBack = () => { setStore(s => { const a = [...s.prizes]; a.splice(undo.at, 0, undo.p); return { ...s, prizes: a }; }); setUndo(null); };
    const csv = () => {
      const q = v => '"' + String(v).replace(/^[=+\-@]/, "'$&").replace(/"/g, '""') + '"';
      const text = [['Name', 'Phone', 'Gift', 'Demo code', 'Claimed'], ...claims.map(w => [w.claim.name, w.claim.phone, w.name, w.code, new Date(w.claim.at).toLocaleString()])].map(r => r.map(q).join(',')).join('\n');
      Promise.resolve().then(() => navigator.clipboard.writeText(text)).then(() => setCopied('Copied. Paste it into a spreadsheet.'), () => setCopied('Copying is blocked in this browser.'));
    };
    const sure = (key, label, act) => ask === key
      ? html`<span className="sure">Are you sure? <button type="button" className="danger" onClick=${() => { act(); setAsk(''); }}>Yes, ${label.toLowerCase()}</button><button type="button" className="plain" onClick=${() => setAsk('')}>Cancel</button></span>`
      : html`<button type="button" className="plain" onClick=${() => setAsk(key)}>${label}</button>`;
    return html`<${Modal} label="Staff settings" className="drawer" onClose=${onClose}><div className="panel">
      <header><div><h2>Staff settings</h2><p>Demo panel with no login. Changes apply straight away in this browser.</p></div><${Close} onClick=${onClose}/></header>
      <section><h3>Gifts, stock and chances</h3>
        <p>A bigger chance number means a wider slice. Player odds are each number divided by the total of all gifts in stock, so they always add up to 100%.</p>
        ${slices.length === 0 && html`<p className="warn">No gift can be won right now. Give at least one gift stock and a chance above 0.</p>`}
        <ul className="prizes">${store.prizes.map(p => {
          const s = slices.find(x => x.id === p.id);
          return html`<li key=${p.id}><div className="p1"><${Icon} name=${p.icon} size=${44}/>
            <label htmlFor=${'name-' + p.id}>Gift name<input id=${'name-' + p.id} maxLength="40" value=${p.name} onChange=${e => edit(p.id, 'name', e.target.value)}/></label>
            <button type="button" className="bin" aria-label=${'Remove ' + nameOf(p)} onClick=${() => remove(p)}><${Ui} n="bin"/></button></div>
            <div className="p2"><label htmlFor=${'icon-' + p.id}>Picture<select id=${'icon-' + p.id} value=${p.icon} onChange=${e => edit(p.id, 'icon', e.target.value)}>${Object.entries(ICON_NAMES).map(([k, v]) => html`<option key=${k} value=${k}>${v}</option>`)}</select></label>
            <label htmlFor=${'stock-' + p.id}>Stock<input id=${'stock-' + p.id} type="number" min="0" step="1" inputMode="numeric" value=${p.stock} onChange=${e => edit(p.id, 'stock', whole(e.target.value))}/></label>
            <label htmlFor=${'chance-' + p.id}>Chance<input id=${'chance-' + p.id} type="number" min="0" step="1" inputMode="numeric" value=${p.chance} onChange=${e => edit(p.id, 'chance', whole(e.target.value))}/></label>
            <div className=${'odds' + (s ? '' : ' none')}><span>Player odds</span><b>${s ? pct(s.share) : num(p.stock) < 1 ? 'Out of stock' : 'Off'}</b></div></div></li>`;
        })}</ul>
        ${undo && html`<p className="undo" role="status">Removed ${nameOf(undo.p)}. <button type="button" className="plain" onClick=${putBack}>Undo</button></p>`}
        <div className="row"><button type="button" className="gold" onClick=${add}>Add a gift</button>
          <button type="button" className="plain" onClick=${() => setStore(s => ({ ...s, prizes: s.prizes.map(p => ({ ...p, chance: 10 })) }))}>Make all chances equal</button></div></section>
      <section><h3>Spins for each player</h3><div className="row spins"><label htmlFor="spins-allowed">Spins allowed<input id="spins-allowed" type="number" min="1" max="99" value=${store.spinsAllowed}
          onChange=${e => setStore(s => ({ ...s, spinsAllowed: e.target.value === '' ? '' : Math.min(99, Math.max(1, Math.floor(Number(e.target.value) || 1))) }))}/></label>
          <button type="button" className="plain" onClick=${() => setStore(s => ({ ...s, spinsUsed: 0 }))}>Reset spins on this device</button><span>${num(store.spinsUsed)} used so far</span></div></section>
      <section><h3>Demo claims (${claims.length})</h3>
        ${claims.length === 0 ? html`<p>No claims yet. Entries appear here after a player fills in the claim form in this browser.</p>`
          : html`<ul className="claims">${claims.map(w => html`<li key=${w.code}><b>${w.claim.name}</b><span>${w.claim.phone}</span><span>${w.name}</span><span>${w.code}</span></li>`)}</ul>
            <div className="row"><button type="button" className="plain" onClick=${csv}>Copy claims as CSV</button>${sure('claims', 'Delete claims', () => setStore(s => ({ ...s, wins: s.wins.map(w => ({ ...w, claim: null })) })))}</div><p role="status">${copied}</p>`}</section>
      <section><h3>Start again</h3><p>Puts back the six sample gifts and clears all spins, wins and claims.</p>${sure('all', 'Reset the demo', onReset)}</section>
    </div><//>`;
  }

  // ---------- Page ----------
  function App({ kept }) {
    const boot = useMemo(() => {
      let s = load(kept.store), dlg = kept.dialog || null, frozen = null;
      if (s.pending) { frozen = slicesOf(s.prizes); dlg = { t: 'win', code: s.pending.code }; s = settle(s); } // page closed mid-spin: the result still counts
      return { s, dlg, frozen };
    }, []);
    const [store, setStore] = useState(boot.s), [dialog, setDialog] = useState(boot.dlg), [frozen, setFrozen] = useState(boot.frozen);
    const [spinning, setSpinning] = useState(false), [note, setNote] = useState(''), [fonts, setFonts] = useState(0);
    const [draft, setDraft] = useState(kept.draft || { name: '', phone: '' });
    const rotor = useRef(), pointer = useRef(), rot = useRef(boot.s.rot || 0), busy = useRef(false), stop = useRef(null), live = useRef();
    const sound = useRef(store.sound); sound.current = store.sound;
    live.current = { store, dialog, draft };

    const [sysCalm, setSys] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
    const calm = store.calm == null ? sysCalm : store.calm;
    const current = useMemo(() => slicesOf(store.prizes), [store.prizes]);
    const slices = frozen || current;
    const pick = current.find(s => s.id === store.pick) || null;
    const left = Math.max(0, num(store.spinsAllowed || 1) - store.spinsUsed);
    const win = dialog && store.wins.find(w => w.code === dialog.code);

    useEffect(() => save(store), [store]);
    useEffect(() => { document.documentElement.classList.toggle('calm', calm); }, [calm]);
    useLayoutEffect(() => { rotor.current.style.transform = `rotate(${rot.current}deg)`; }, []);
    useEffect(() => {
      const mq = matchMedia('(prefers-reduced-motion: reduce)'), f = () => setSys(mq.matches);
      mq.addEventListener('change', f);
      document.fonts && document.fonts.load('800 20px Mukta').then(() => setFonts(1), () => {});
      window.claude?.hot?.snapshot?.(() => live.current);
      return () => { mq.removeEventListener('change', f); stop.current && stop.current(); };
    }, []);

    const choose = useCallback(id => {
      if (busy.current) return;
      setStore(s => ({ ...s, pick: id })); setNote('');
      setDialog(d => d && d.t === 'pick' ? null : d);
    }, []);

    function spin() {
      if (busy.current || left < 1 || !current.length) return;
      if (!pick) { setDialog({ t: 'pick', first: true }); return; }
      busy.current = true;
      if (sound.current) sfx.wake();
      const from = mod(rot.current, 360), { to, prize } = planSpin(current, from);
      const w = { code: newCode(store.wins.map(x => x.code)), prizeId: prize.id, name: nameOf(prize), icon: prize.icon, pickId: pick.id, pickName: nameOf(pick), claim: null };
      setFrozen(current); setSpinning(true); setNote('The wheel is turning.');
      setStore(s => ({ ...s, pending: w, rot: mod(to, 360) }));
      let over = false, raf = 0, timer = 0;
      const el = rotor.current, end = () => {
        if (over) return; over = true;
        cancelAnimationFrame(raf); clearTimeout(timer);
        rot.current = mod(to, 360); el.style.transform = `rotate(${rot.current}deg)`; pointer.current.style.transform = '';
        timer = setTimeout(() => {
          busy.current = false; stop.current = null;
          setSpinning(false); setStore(settle); setNote(`The pointer landed on ${w.name}.`); setDialog({ t: 'win', code: w.code });
          if (sound.current) sfx[w.pickId === w.prizeId ? 'win' : 'nice']();
        }, 450);
      };
      stop.current = () => { over = true; cancelAnimationFrame(raf); clearTimeout(timer); };
      if (calm) { // reduced motion: fade to the result, no turning
        el.style.opacity = '0'; timer = setTimeout(() => { el.style.transform = `rotate(${to}deg)`; el.style.opacity = ''; timer = setTimeout(end, 500); }, 350);
        return;
      }
      const t0 = performance.now(); let peg = null, flick = 0, lastTick = 0;
      const frame = now => {
        if (over) return;
        const t = Math.min(1, Math.max(0, (now - t0) / SPIN_MS)), r = from + (to - from) * (1 - (1 - t) ** 3.4);
        el.style.transform = `rotate(${r}deg)`;
        const p = Math.floor(r / (360 / PEGS) + 0.5);
        if (peg !== null && p !== peg) { flick = 1; if (sound.current && now - lastTick > 45) { sfx.tick(); lastTick = now; } }
        peg = p; flick *= 0.86; pointer.current.style.transform = `rotate(${-14 * flick}deg)`;
        t < 1 ? raf = requestAnimationFrame(frame) : end();
      };
      raf = requestAnimationFrame(frame);
      timer = setTimeout(end, SPIN_MS + 400); // still finishes if the tab is in the background
    }

    function closeDialog() {
      if (frozen) {
        const gone = frozen.filter(s => !current.some(c => c.id === s.id));
        setNote(gone.length ? `${gone.map(nameOf).join(' and ')} has run out and is off the wheel.` : left ? 'Pick a gift and spin again.' : '');
        setFrozen(null);
      }
      setDialog(null);
    }
    const resetAll = () => { rot.current = fresh().rot; rotor.current.style.transform = `rotate(${rot.current}deg)`; setStore(s => ({ ...fresh(), sound: s.sound, calm: s.calm })); setNote(''); setDraft({ name: '', phone: '' }); };

    const label = spinning ? 'SPINNING…' : !current.length ? 'ALL GIFTS GONE' : left < 1 ? 'NO SPINS LEFT' : 'SPIN NOW';
    return html`<div id="top">
      <p className="ribbon">Demo preview. Gifts, odds and claim codes are samples until PVA approves the real promotion.</p>
      <div className="hero"><${Botanics}/>
        <header className="top"><${Brand}/><nav aria-label="Game options">
          <a href="#rules">Rules</a>
          <button type="button" id="btn-sound" aria-pressed=${store.sound} onClick=${() => { if (!store.sound) { sfx.wake(); sfx.tick(); } setStore(s => ({ ...s, sound: !s.sound })); }}><${Ui} n=${store.sound ? 'sound' : 'mute'}/><span>${store.sound ? 'Sound on' : 'Sound off'}</span></button>
          <button type="button" id="btn-motion" aria-pressed=${calm} disabled=${spinning} onClick=${() => setStore(s => ({ ...s, calm: !calm }))}><${Ui} n="motion"/><span>${calm ? 'Reduced motion on' : 'Reduce motion'}</span></button>
          <button type="button" id="btn-staff" disabled=${spinning} onClick=${() => setDialog({ t: 'staff' })}><${Ui} n="staff"/><span>Staff settings</span></button></nav></header>
        <main className="game">
          <div className="head"><h1>Spin the Wheel & Win a Gift!</h1><p>Try your luck and see what you win.</p></div>
          <div className="pick" aria-live="polite">${pick ? html`<${Icon} name=${pick.icon} size=${56}/><div><small>Your preferred gift</small><b>${nameOf(pick)}</b></div>` : html`<${Icon} name="gift" size=${56}/><div><small>Your preferred gift</small><b>Not chosen yet</b></div>`}
            <button type="button" id="btn-pick" disabled=${spinning || !current.length} onClick=${() => setDialog({ t: 'pick' })}>${pick ? 'Change' : 'Choose'}</button></div>
          <div className="stage">
            <${Wheel} ...${{ slices, onPick: choose, spinning, rotorRef: rotor, pointerRef: pointer, fonts }}/>
            <button type="button" id="btn-spin" className="spin" disabled=${spinning || left < 1 || !current.length} onClick=${spin}>${label}</button>
            <p className="left"><b>${plural(left, 'spin')} left.</b> Free to play. <span role="status">${note}</span>
              ${left < 1 && !spinning && html` <button type="button" className="link" onClick=${() => { setStore(s => ({ ...s, spinsUsed: 0 })); setNote(''); }}>Reset demo spins</button>`}</p>
          </div>
          <section className="list" aria-label="Gifts and odds"><h2>Gifts and your odds <small>Slice size matches the odds</small></h2>
            <${GiftList} ...${{ prizes: store.prizes, slices, pickId: store.pick, onPick: choose, disabled: spinning, group: 'gift' }}/></section>
        </main></div>
      ${store.wins.length > 0 && !spinning && html`<section className="wins"><div><h2>Gifts you have won</h2><ul>${store.wins.map(w => html`<li key=${w.code}><${Icon} name=${w.icon} size=${52}/><div><b>${w.name}</b><span>${w.code}</span></div>
        <button type="button" className=${w.claim ? 'plain' : 'gold'} onClick=${() => setDialog({ t: 'claim', code: w.code })}>${w.claim ? 'View demo claim' : 'Claim Gift'}</button></li>`)}</ul></div></section>`}
      <section className="rules" id="rules"><div><h2>Rules of the game</h2><div className="cols">
        <article><h3>How many spins</h3><p>Each player gets <b>${plural(num(store.spinsAllowed || 1), 'free spin')}</b> in this demo, counted in this browser. There is nothing to buy, book or pay, and every spin wins one gift.</p></article>
        <article><h3>How gifts are selected</h3><p>Each spin is a random draw using the odds shown beside each gift. The wheel then stops on the gift that was drawn. <b>Choosing a preferred gift does not change your odds.</b> A gift that runs out leaves the wheel, and the other odds adjust to add up to 100%.</p></article>
        <article><h3>How gifts are claimed</h3><p>Press Claim Gift and enter your name and phone number to go with your code. Each win can be claimed once. <b>For now every claim is a demo</b>: entries stay in this browser and no gift is issued.</p></article></div></div></section>
      <footer><${Brand}/><p>PVA will confirm the real gifts, dates, eligibility and collection details before the promotion opens.</p></footer>

      ${dialog?.t === 'pick' && html`<${Modal} label="Choose your preferred gift" onClose=${closeDialog}><div className="card chooser"><${Close} onClick=${closeDialog}/><h2>Which gift are you hoping for?</h2><p>${dialog.first ? 'Choose one first, then press SPIN NOW.' : 'You can change this any time before you spin.'} Your choice does not change the odds.</p>
        <${GiftList} ...${{ prizes: store.prizes, slices: current, pickId: store.pick, onPick: choose, group: 'dgift' }}/>${pick && html`<div className="row"><button type="button" className="gold" onClick=${closeDialog}>Keep ${nameOf(pick)}</button></div>`}</div><//>`}
      ${dialog?.t === 'win' && win && html`<${Winner} key=${win.code} win=${win} calm=${calm} onClose=${closeDialog} onClaim=${() => setDialog({ t: 'claim', code: win.code })}/>`}
      ${dialog?.t === 'claim' && win && html`<${Claim} key=${'c' + win.code} ...${{ win, draft, setDraft }} onClose=${closeDialog}
        onSave=${(name, phone) => { setStore(s => ({ ...s, wins: s.wins.map(w => w.code === win.code ? { ...w, claim: { name, phone, at: Date.now() } } : w) })); setDraft({ name: '', phone: '' }); }}/>`}
      ${dialog?.t === 'staff' && html`<${Staff} ...${{ store, setStore, slices: current }} onClose=${closeDialog} onReset=${resetAll}/>`}
    </div>`;
  }

  const start = kept => ReactDOM.createRoot(document.getElementById('root')).render(html`<${App} kept=${kept || {}}/>`);
  window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
})();
