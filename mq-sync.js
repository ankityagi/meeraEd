/* Meera's Learning Garden: progress log, shared by the site (index.html) and the parent dashboard (admin.html).
   - Every finished (or stopped) set is one small JSON file in the public repo ankityagi/mathquest-progress,
     under players/p4/sessions/YYYY/MM/ (Viraj is p1, Vihaan is p2, Kabir is p3). Files carry the code p4, never a name;
     "Meera" in a question is saved as "Kid".
   - Saving needs a fine-grained token (Contents: read and write on that repo only), entered once in
     Parent > Settings on Meera's device and kept in that device's storage, never in the site code.
   - Reading needs no token, so the report and dashboard work on any device.
   - Files are only created, never edited. Anything not sent yet waits in a queue and retries later. */
window.KQSync = (function () {
  const DEFAULT_REPO = 'ankityagi/mathquest-progress', DEFAULT_BRANCH = 'main', PLAYER = 'p4';
  const K_CFG = 'mq.sync', K_QUEUE = 'mq.queue', K_CACHE = 'mq.cache', K_LOG = 'mq.synclog';
  const API = 'https://api.github.com';
  const read = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
  function config() { const c = read(K_CFG, {}); return { repo: c.repo || DEFAULT_REPO, branch: c.branch || DEFAULT_BRANCH, token: c.token || '' }; }
  function setConfig(c) { write(K_CFG, { repo: c.repo, branch: c.branch, token: c.token }); }
  const queue = () => read(K_QUEUE, []);
  const logResult = (ok, msg) => write(K_LOG, { at: new Date().toISOString(), ok, msg });
  async function why(r) { try { const j = await r.json(); return j.message ? ` (${j.message})` : ''; } catch (e) { return ''; } }
  function b64(str) { const bytes = new TextEncoder().encode(str); let bin = ''; bytes.forEach(b => { bin += String.fromCharCode(b); }); return btoa(bin); }
  const headers = token => Object.assign({ Accept: 'application/vnd.github+json' }, token ? { Authorization: 'Bearer ' + token } : {});
  function put(c, path, text, message) {
    return fetch(`${API}/repos/${c.repo}/contents/${path}`, { method: 'PUT', headers: Object.assign(headers(c.token), { 'Content-Type': 'application/json' }), body: JSON.stringify({ message, content: b64(text), branch: c.branch }) });
  }
  async function test(c) {
    if (!c.repo || !/^[\w.-]+\/[\w.-]+$/.test(c.repo)) return { ok: false, message: 'Repo should look like owner/name.' };
    if (!c.token) return { ok: false, message: 'Paste the access token first.' };
    try {
      const r = await fetch(`${API}/repos/${c.repo}`, { headers: headers(c.token) });
      if (r.status === 401) return { ok: false, message: 'GitHub did not accept that token. Check it was copied in full and has not expired.' };
      if (r.status === 404) return { ok: false, message: `GitHub can't find ${c.repo}, or the token isn't allowed to see it.` };
      if (!r.ok) return { ok: false, message: `GitHub answered ${r.status}. Try again in a minute.` };
      const j = await r.json();
      const stamp = new Date().toISOString().replace(/[:.]/g, '-');
      const w = await put(c, `checks/${stamp}-${PLAYER}.json`, JSON.stringify({ check: 'connection test', at: stamp }), 'Connection test');
      if (w.status === 403 || w.status === 404) { const m = 'The token can see the repo but not save to it. Edit the token: Repository access must include this repo, and Permissions → Contents must be "Read and write".' + (await why(w)); logResult(false, m); return { ok: false, message: m }; }
      if (w.status === 409 || w.status === 422) { const m = `GitHub refused the test file${await why(w)}. Check the branch name (usually main).`; logResult(false, m); return { ok: false, message: m }; }
      if (!w.ok) { const m = `Saving failed: GitHub answered ${w.status}${await why(w)}.`; logResult(false, m); return { ok: false, message: m }; }
      logResult(true, 'Connection test file saved.');
      return { ok: true, message: `Connected to ${j.full_name} and saved a test file.` };
    } catch (e) { return { ok: false, message: "Can't reach GitHub from here. (The claude.ai preview blocks it; use the site on its own address.)" }; }
  }
  function enqueue(path, obj) { const q = queue(); q.push({ path, content: JSON.stringify(obj, null, 1) }); write(K_QUEUE, q.slice(-500)); return flush(); }
  let flushing = null;
  function flush() {
    if (flushing) return flushing;
    flushing = (async () => {
      const c = config(); let q = queue(), sent = 0, error = '';
      if (!c.token) return { sent, pending: q.length, error: 'not set up' };
      while (q.length) {
        const item = q[0];
        try {
          const r = await put(c, item.path, item.content, `Add ${item.path.split('/').pop()}`);
          if (!r.ok && r.status !== 422) { error = `GitHub answered ${r.status}${await why(r)}`; break; } // 422: already there
        } catch (e) { error = 'offline or blocked'; break; }
        q = q.slice(1); write(K_QUEUE, q); sent++;
      }
      if (sent || error) logResult(!error, error ? `Upload failed: ${error}. ${q.length} waiting.` : `Uploaded ${sent} set(s).`);
      return { sent, pending: q.length, error };
    })().finally(() => { flushing = null; });
    return flushing;
  }
  let treeAt = 0, treeP = null;
  function tree() {
    if (treeP && Date.now() - treeAt < 60000) return treeP;
    const c = config(); treeAt = Date.now();
    treeP = (async () => {
      const tr = await fetch(`${API}/repos/${c.repo}/git/trees/${c.branch}?recursive=1`, { headers: headers(c.token) });
      if (tr.status === 404 || tr.status === 409) return [];
      if (!tr.ok) throw new Error(`GitHub answered ${tr.status}`);
      return (await tr.json()).tree.map(n => n.path);
    })();
    treeP.catch(() => { treeP = null; });
    return treeP;
  }
  async function files(prefix) {
    const c = config();
    const paths = (await tree()).filter(p => p.startsWith(prefix) && p.endsWith('.json'));
    const cache = read(K_CACHE, {}), missing = paths.filter(p => !cache[p]);
    for (let i = 0; i < missing.length; i += 6) {
      await Promise.all(missing.slice(i, i + 6).map(async p => {
        const r = await fetch(`https://raw.githubusercontent.com/${c.repo}/${c.branch}/${p}`);
        if (r.ok) { try { cache[p] = await r.json(); } catch (e) { /* skip a bad file */ } }
      }));
    }
    write(K_CACHE, cache);
    return paths.map(p => cache[p]).filter(Boolean);
  }
  const sessions = () => files(`players/${PLAYER}/sessions/`);
  return { config, setConfig, test, enqueue, flush, sessions, files, pending: () => queue().length, lastLog: () => read(K_LOG, null), DEFAULT_REPO, PLAYER };
})();

/* Sessions on this device and in the log, and the numbers the report and dashboard show. */
window.KQData = (function () {
  const K_LOCAL = 'mq.sessions';
  const read = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
  const SUBJ = () => [window.KQ_MATH, window.KQ_ENG];
  const PAPER_NAMES = { bonds: 'Number bonds to 10 and 20', t2510: 'Times tables: 2, 5 and 10', t34: 'Times tables: 3 and 4', addsub: 'Add and take away within 100', spell: 'Spelling sprint' };
  function info(topic) { // "maths.frac" -> names
    if (!topic) return { name: '?', sub: '', sid: '' };
    if (topic === 'mix') return { name: 'Daily mix', sub: 'Mixed', sid: 'mix' };
    if (topic === 'fix') return { name: 'Fix-it list', sub: 'Mixed', sid: 'fix' };
    const [a, b] = topic.split('.');
    if (a === 'paper') return { name: PAPER_NAMES[b] || 'Beat the clock', sub: 'Beat the clock', sid: 'paper' };
    const s = SUBJ().find(x => x && x.id === a); const st = s && s.stations.find(x => x.id === b);
    return { name: st ? st.name : b, sub: s ? s.name : a, sid: a, st };
  }
  const anon = v => (typeof v === 'string' ? v.replace(/\bmeera\b/gi, 'Kid') : v);
  const sessionPath = s => `players/${window.KQSync.PLAYER}/sessions/${s.id.slice(0, 4)}/${s.id.slice(5, 7)}/${s.id}-${s.topic.replace(/\./g, '-')}-L${s.level}${s.mode && s.mode !== 'practice' ? '-' + s.mode : ''}${s.completed ? '' : '-quit'}.json`;
  function save(s) {
    s.levelTitle = anon(s.levelTitle);
    (s.questions || []).forEach(q => ['prompt', 'answer', 'given'].forEach(k => { q[k] = anon(q[k]); }));
    const local = read(K_LOCAL, []); local.push(s); write(K_LOCAL, local.slice(-400));
    return window.KQSync.enqueue(sessionPath(s), s);
  }
  async function all() {
    const local = read(K_LOCAL, []); let remote = [], note = '';
    try { remote = await window.KQSync.sessions(); } catch (e) { note = "Couldn't load the online log just now, so this shows this device only."; }
    const seen = new Set(), out = [];
    remote.concat(local).forEach(s => { if (s && s.id && !seen.has(s.id)) { seen.add(s.id); out.push(s); } });
    out.sort((a, b) => (a.startedAt < b.startedAt ? -1 : 1));
    return { sessions: out, note, remoteCount: remote.length };
  }
  const median = a => { if (!a.length) return 0; const s = a.slice().sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
  const pct = (a, b) => (b ? Math.round(a / b * 100) : 0);
  const dayKey = iso => { const d = new Date(iso); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const num = s => { const m = String(s == null ? '' : s).replace(/[$,%°\s]|cm|m²|cm²|cm³|kg|km|ml|ℓ|min|h/g, '').match(/^-?\d*\.?\d+$/); return m ? +m[0] : NaN; };
  function lev(a, b) { a = String(a).toLowerCase(); b = String(b).toLowerCase(); if (Math.abs(a.length - b.length) > 2) return 3; const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[a.length][b.length]; }
  const KINDS = {
    blank: { name: 'Left blank or ran out of time', help: 'Not answered before the clock ran out.' },
    form: { name: 'Right value, wrong form', help: 'The number was right but not in simplest form or not given as a fraction. Easy marks to keep.' },
    slip: { name: 'Small slip', help: 'A number answer within 10% of the right one, or off by a factor of 10: the method was right and a step of working slipped.' },
    method: { name: 'Method went wrong', help: 'A number answer far from the right one: worth going through the worked answer together.' },
    spell: { name: 'Spelling or a near miss', help: 'An English answer one or two letters away from the right word.' },
    word: { name: 'Wrong word', help: 'An English answer that is a different word or phrase.' },
    choice: { name: 'Picked the wrong option', help: 'A wrong choice in a multiple-choice question. The pairs mixed up most are listed.' },
    partial: { name: 'Part marks on open answers', help: 'Answers that missed some key ideas.' }
  };
  function mistakeKind(q) {
    if (q.correct) return null;
    if (q.given == null || q.given === '') return 'blank';
    if (q.kind === 'open') return 'partial';
    if (q.kind === 'mcq') return 'choice';
    if (q.kind === 'num') {
      if (q.why && /simplest|fraction/.test(q.why)) return 'form';
      const a = num(q.answer), g = num(q.given);
      if (isNaN(a) || isNaN(g)) return 'method';
      if (a && (Math.abs(g - a) / Math.abs(a) <= 0.1 || [10, 100, 0.1, 0.01].some(f => Math.abs(g - a * f) < 1e-9))) return 'slip';
      return 'method';
    }
    return lev(q.given, q.answer) <= 2 ? 'spell' : 'word';
  }
  function analyse(allS, range) {
    const cut = range === 'all' ? 0 : Date.now() - (range === '7' ? 7 : 30) * 864e5;
    const S = allS.filter(s => new Date(s.startedAt).getTime() >= cut);
    const Q = [];
    S.forEach(s => (s.questions || []).forEach(q => Q.push(Object.assign({ at: s.startedAt, sid: s.id, smode: s.mode }, q, { topic: q.topic || s.topic, mk: mistakeKind(q) }))));
    const days = {};
    S.forEach(s => {
      const k = dayKey(s.startedAt), d = (days[k] = days[k] || { k, secs: 0, n: 0, right: 0, marks: 0, outOf: 0, sessions: 0 });
      d.sessions++; (s.questions || []).forEach(q => { d.secs += Math.min(q.seconds || 0, 600); d.n++; if (q.correct) d.right++; d.marks += q.marks || 0; d.outOf += q.outOf || 0; });
    });
    const dayRows = Object.values(days).sort((a, b) => (a.k < b.k ? -1 : 1));
    const stm = {};
    Q.forEach(q => {
      if (!q.topic || q.topic.indexOf('.') < 0 || q.topic.startsWith('paper.')) return;
      const g = (stm[q.topic] = stm[q.topic] || { topic: q.topic, n: 0, right: 0, marks: 0, outOf: 0, times: [], wrong: [] });
      g.n++; if (q.correct) g.right++; else g.wrong.push(q); g.marks += q.marks || 0; g.outOf += q.outOf || 0; if (q.seconds) g.times.push(q.seconds);
    });
    const stations = Object.values(stm).map(g => Object.assign(g, { acc: pct(g.marks, g.outOf), med: median(g.times) }));
    const workOn = stations.filter(g => g.n >= 5 && g.acc < 70).sort((a, b) => a.acc - b.acc);
    const strong = stations.filter(g => g.n >= 8 && g.acc >= 85).sort((a, b) => b.acc - a.acc);
    const lv = {};
    S.filter(s => s.mode === 'practice').forEach(s => {
      const k = `${s.topic}|${s.level}`;
      const g = (lv[k] = lv[k] || { topic: s.topic, level: s.level, title: s.levelTitle, tries: 0, quits: 0, best: 0, stars: 0, passedOn: 0 });
      g.tries++;
      if (!s.completed) g.quits++;
      else { const p = pct(s.marks, s.outOf); g.best = Math.max(g.best, p); if (s.stars > g.stars) g.stars = s.stars; if (s.stars > 0 && !g.passedOn) g.passedOn = g.tries; }
    });
    const levels = Object.values(lv);
    const papers = S.filter(s => s.mode === 'exam' || s.mode === 'sprint');
    const wrong = Q.filter(q => !q.correct);
    const kinds = Object.keys(KINDS).map(k => ({ k, n: wrong.filter(q => q.mk === k).length, ex: wrong.filter(q => q.mk === k) })).filter(r => r.n);
    const swaps = {};
    wrong.filter(q => q.mk === 'choice').forEach(q => { const k = `${q.answer} → picked ${q.given}`; swaps[k] = (swaps[k] || 0) + 1; });
    const swapRows = Object.entries(swaps).sort((a, b) => b[1] - a[1]);
    return { S, Q, dayRows, stations, workOn, strong, levels, papers, wrong, kinds, swapRows, KINDS };
  }
  // bring stars, best scores, XP and topic stats onto a device from the log
  function restoreInto(state, sessions) {
    let changed = false, xp = 0;
    sessions.forEach(s => {
      (s.questions || []).forEach(q => { xp += (q.marks || 0) * 10; });
      if (s.mode !== 'practice' || !s.completed || !s.level) return;
      const k = `${s.topic}.${s.level - 1}`, p = pct(s.marks, s.outOf);
      if ((state.stars[k] || 0) < (s.stars || 0)) { state.stars[k] = s.stars; changed = true; }
      if (state.best[k] == null || p > state.best[k]) { state.best[k] = p; changed = true; }
    });
    if (xp > state.xp) { state.xp = xp; changed = true; }
    if (!Object.keys(state.stats).length && sessions.length) {
      sessions.forEach(s => (s.questions || []).forEach(q => { const t = q.topic || s.topic; if (!t || t.indexOf('.') < 0 || t.startsWith('paper.')) return; const x = state.stats[t] = state.stats[t] || { n: 0, r: 0, secs: 0 }; x.n++; if (q.correct) x.r++; x.secs += Math.min(q.seconds || 0, 600); }));
      changed = true;
    }
    if (!Object.keys(state.days).length && sessions.length) {
      sessions.forEach(s => { const k = dayKey(s.startedAt), d = state.days[k] = state.days[k] || { secs: 0, marks: 0, total: 0, sets: 0 }; d.sets++; (s.questions || []).forEach(q => { d.secs += Math.min(q.seconds || 0, 600); d.marks += q.marks || 0; d.total += q.outOf || 0; }); });
      changed = true;
    }
    return changed;
  }
  function pinHash(pin) {
    let h1 = 0xdeadbeef, h2 = 0x41c6ce57; const s = 'mq:' + pin;
    for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); h1 = Math.imul(h1 ^ c, 2654435761); h2 = Math.imul(h2 ^ c, 1597334677); }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
  }
  const pinSet = () => read('mq.pins', {}).parent || '';
  const setPin = h => { const p = read('mq.pins', {}); p.parent = h; write('mq.pins', p); };
  const unlocked = () => { try { return sessionStorage.getItem('mq.parent') === '1'; } catch (e) { return false; } };
  const unlock = () => { try { sessionStorage.setItem('mq.parent', '1'); } catch (e) { /* ignore */ } };
  return { save, all, analyse, info, restoreInto, local: () => read(K_LOCAL, []), pinHash, pinSet, setPin, unlocked, unlock, median, pct, dayKey, KINDS };
})();
