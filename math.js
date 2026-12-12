/* Meera's Learning Garden: Maths question makers.
   Follows the MOE 2021 primary Maths syllabus for Primary 1 and Primary 2.
   Every maker takes d (1 = P1 review, 2 = P2, 3 = P2 challenge) and returns
   { p: prompt (plain words), fig: picture html (optional), a: number answer, as: answer text,
     unit, ex: short explanation, wrong: [wrong answer texts], mcq: true when the answer is not a number }. */
(function () {
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const P = arr => arr[Math.floor(Math.random() * arr.length)];
  const sh = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const NAMES = ['Aisyah', 'Ben', 'Chloe', 'Darren', 'Farah', 'Hui Min', 'Irfan', 'Jun Wei', 'Kavya', 'Liam', 'Mei Ling', 'Nadia', 'Priya', 'Ravi', 'Siti', 'Wei Jie', 'Zara', 'Arjun'];
  const two = () => { const a = P(NAMES); let b = P(NAMES); while (b === a) b = P(NAMES); return [a, b]; };
  const THINGS = [['🍎', 'apples'], ['🍓', 'strawberries'], ['⭐', 'stars'], ['🐟', 'fish'], ['🐥', 'chicks'], ['🎈', 'balloons'], ['🌸', 'flowers'], ['🚗', 'cars'], ['⚽', 'balls'], ['🍪', 'cookies'], ['🧁', 'cupcakes'], ['🦋', 'butterflies']];
  const Q = o => Object.assign({ unit: '', wrong: [] }, o);
  const uniq = a => [...new Set(a.map(String))];
  const near = (a, opts) => uniq(opts.filter(v => v >= 0 && v !== a));
  const pics = (e, n, per) => { per = per || 10; let out = ''; for (let i = 0; i < n; i += per) out += `<span class="prow">${e.repeat(Math.min(per, n - i))}</span>`; return `<div class="pics" aria-hidden="true">${out}</div>`; };
  const WORDS1 = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  const w100 = n => n < 20 ? WORDS1[n] : TENS[Math.floor(n / 10)] + (n % 10 ? '-' + WORDS1[n % 10] : '');
  const words = n => { if (n === 1000) return 'one thousand'; if (n < 100) return w100(n); const h = Math.floor(n / 100), r = n % 100; return WORDS1[h] + ' hundred' + (r ? ' and ' + w100(r) : ''); };
  const ORD = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th'];

  /* ---------- pictures ---------- */
  function clock(h, m) {
    let t = '';
    for (let i = 1; i <= 12; i++) { const a = i * Math.PI / 6; t += `<text x="${(60 + 42 * Math.sin(a)).toFixed(1)}" y="${(64.5 - 42 * Math.cos(a)).toFixed(1)}" class="cn">${i}</text>`; }
    for (let i = 0; i < 60; i++) { const a = i * Math.PI / 30, r1 = i % 5 ? 52 : 49; t += `<line x1="${(60 + r1 * Math.sin(a)).toFixed(1)}" y1="${(60 - r1 * Math.cos(a)).toFixed(1)}" x2="${(60 + 54 * Math.sin(a)).toFixed(1)}" y2="${(60 - 54 * Math.cos(a)).toFixed(1)}" class="tk${i % 5 ? '' : ' big'}"/>`; }
    const ha = ((h % 12) + m / 60) * 30 * Math.PI / 180, ma = m * 6 * Math.PI / 180;
    return `<svg class="fig clock" viewBox="0 0 120 120" role="img" aria-label="A clock"><circle cx="60" cy="60" r="56" class="face"/>${t}
      <line x1="60" y1="60" x2="${(60 + 27 * Math.sin(ha)).toFixed(1)}" y2="${(60 - 27 * Math.cos(ha)).toFixed(1)}" class="hh"/>
      <line x1="60" y1="60" x2="${(60 + 44 * Math.sin(ma)).toFixed(1)}" y2="${(60 - 44 * Math.cos(ma)).toFixed(1)}" class="mh"/><circle cx="60" cy="60" r="3.5" class="cpin"/></svg>`;
  }
  const tstr = (h, m) => `${h}:${String(m).padStart(2, '0')}`;
  // coins and notes: v in cents
  function money(list) {
    return `<div class="cash" aria-hidden="true">${list.map(v => v >= 200 ? `<span class="note n${v / 100}">$${v / 100}</span>` : `<span class="coin c${v}">${v === 100 ? '$1' : v + '¢'}</span>`).join('')}</div>`;
  }
  function fracFig(n, k, kind) {
    if (kind === 'circle' && n <= 8) {
      let s = '';
      for (let i = 0; i < n; i++) {
        const a0 = i / n * 2 * Math.PI - Math.PI / 2, a1 = (i + 1) / n * 2 * Math.PI - Math.PI / 2;
        const x0 = 60 + 50 * Math.cos(a0), y0 = 60 + 50 * Math.sin(a0), x1 = 60 + 50 * Math.cos(a1), y1 = 60 + 50 * Math.sin(a1);
        s += `<path d="M60 60 L${x0.toFixed(1)} ${y0.toFixed(1)} A50 50 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z" class="${i < k ? 'sh' : 'un'}"/>`;
      }
      return `<svg class="fig" viewBox="0 0 120 120" role="img" aria-label="A circle cut into equal parts">${s}</svg>`;
    }
    const w = 300 / n; let s = '';
    for (let i = 0; i < n; i++) s += `<rect x="${(10 + i * w).toFixed(1)}" y="10" width="${w.toFixed(1)}" height="50" class="${i < k ? 'sh' : 'un'}"/>`;
    return `<svg class="fig wide" viewBox="0 0 320 70" role="img" aria-label="A bar cut into equal parts">${s}</svg>`;
  }
  const fr = (a, b) => `${a}/${b}`;
  function shape2d(name) {
    const S = {
      square: '<rect x="25" y="15" width="70" height="70" class="shp"/>',
      rectangle: '<rect x="8" y="25" width="104" height="55" class="shp"/>',
      triangle: '<polygon points="60,12 108,88 12,88" class="shp"/>',
      circle: '<circle cx="60" cy="50" r="40" class="shp"/>',
      'half circle': '<path d="M15 75 A45 45 0 0 1 105 75 Z" class="shp"/>',
      'quarter circle': '<path d="M25 85 L25 20 A65 65 0 0 1 90 85 Z" class="shp"/>'
    };
    return `<svg class="fig" viewBox="0 0 120 100" role="img" aria-label="A shape">${S[name]}</svg>`;
  }
  function shape3d(name) {
    const S = {
      cube: '<polygon points="25,40 70,40 70,85 25,85" class="shp"/><polygon points="25,40 45,22 90,22 70,40" class="shp t"/><polygon points="70,40 90,22 90,67 70,85" class="shp s"/>',
      cuboid: '<polygon points="10,45 80,45 80,85 10,85" class="shp"/><polygon points="10,45 32,27 102,27 80,45" class="shp t"/><polygon points="80,45 102,27 102,67 80,85" class="shp s"/>',
      cylinder: '<path d="M30 25 L30 80 A30 10 0 0 0 90 80 L90 25" class="shp"/><ellipse cx="60" cy="25" rx="30" ry="10" class="shp t"/>',
      cone: '<path d="M60 10 L25 80 A35 11 0 0 0 95 80 Z" class="shp"/><path d="M25 80 A35 11 0 0 1 95 80" class="dash"/>',
      sphere: '<circle cx="60" cy="50" r="38" class="shp"/><path d="M22 50 A38 11 0 0 0 98 50" class="dash"/>'
    };
    return `<svg class="fig" viewBox="0 0 120 100" role="img" aria-label="A solid shape">${S[name]}</svg>`;
  }
  function ruler(start, len) {
    const cm = 24, n = 13; let t = '';
    for (let i = 0; i <= n; i++) t += `<line x1="${10 + i * cm}" y1="62" x2="${10 + i * cm}" y2="${i % 5 === 0 ? 44 : 50}" class="tk big"/><text x="${10 + i * cm}" y="40" class="rn">${i}</text>`;
    for (let i = 0; i < n * 2; i++) if (i % 2) t += `<line x1="${10 + i * cm / 2}" y1="62" x2="${10 + i * cm / 2}" y2="56" class="tk"/>`;
    return `<svg class="fig wide" viewBox="0 0 330 70" role="img" aria-label="A ruler under a ribbon"><rect x="${10 + start * cm}" y="4" width="${len * cm}" height="18" rx="6" class="rib"/><rect x="4" y="28" width="${n * cm + 12}" height="36" rx="4" class="rul"/>${t}</svg>`;
  }
  function graph(rows, each, e) {
    return `<table class="pg"><caption>${each > 1 ? `Each ${e} stands for ${each}` : `Each ${e} stands for 1`}</caption>${rows.map(r => `<tr><th>${r[0]}</th><td>${e.repeat(r[1] / each)}</td></tr>`).join('')}</table>`;
  }

  /* 1. Numbers to 1000 */
  function numbers(d) {
    if (d === 1) {
      const t = R(1, 6);
      if (t === 1) { const [e, w] = P(THINGS), n = R(11, 30); return Q({ p: `How many ${w} are there?`, fig: pics(e, n), a: n, as: String(n), ex: `Count in tens first, then the ones left. ${Math.floor(n / 10)} tens and ${n % 10} ones make ${n}.`, wrong: near(n, [n + 1, n - 1, n + 10, n - 10]) }); }
      if (t === 2) { const a = R(1, 9), b = R(0, 9), n = a * 10 + b; return Q({ p: `${a} tens and ${b} ones make what number?`, a: n, as: String(n), ex: `${a} tens is ${a * 10}. ${a * 10} + ${b} = ${n}.`, wrong: near(n, [b * 10 + a, a + b, n + 10, n + 1]) }); }
      if (t === 3) { const n = R(21, 99); return Q({ p: `Which number is "${w100(n)}"?`, a: n, as: String(n), ex: `"${w100(n).split('-')[0]}" is ${Math.floor(n / 10) * 10}${n % 10 ? `, and "${WORDS1[n % 10]}" adds ${n % 10}` : ''}. So it is ${n}.`, wrong: near(n, [(n % 10) * 10 + Math.floor(n / 10), n + 10, n - 1, n + 1]) }); }
      if (t === 4) { const a = R(20, 99); let b = R(20, 99); while (b === a) b = R(20, 99); const big = Math.max(a, b); return Q({ p: `Which number is greater: ${a} or ${b}?`, a: big, as: String(big), mcq: true, ex: `Look at the tens first. ${big} has more tens${Math.floor(a / 10) === Math.floor(b / 10) ? ', or the same tens and more ones' : ''}.`, wrong: [String(Math.min(a, b))] }); }
      if (t === 5) { const n = R(20, 98), before = P([true, false]); const ans = before ? n - 1 : n + 1; return Q({ p: `What number comes just ${before ? 'before' : 'after'} ${n}?`, a: ans, as: String(ans), ex: `Just ${before ? 'before' : 'after'} means 1 ${before ? 'less' : 'more'}. ${n} ${before ? '−' : '+'} 1 = ${ans}.`, wrong: near(ans, [before ? n + 1 : n - 1, before ? n - 10 : n + 10, ans + 2, n]) }); }
      const row = sh(['🐶', '🐱', '🐰', '🐼', '🐸', '🐵', '🦊', '🐯']).slice(0, 6); const i = R(0, 5);
      const names = { '🐶': 'dog', '🐱': 'cat', '🐰': 'rabbit', '🐼': 'panda', '🐸': 'frog', '🐵': 'monkey', '🦊': 'fox', '🐯': 'tiger' };
      return Q({ p: `The animals are in a line. The first one is on the left. Which animal is ${ORD[i]}?`, fig: `<div class="pics line" aria-hidden="true">${row.map((x, k) => `<span title="${ORD[k]}">${x}</span>`).join('')}</div>`, a: i, as: names[row[i]], mcq: true, ex: `Count from the left: ${row.slice(0, i + 1).map((x, k) => ORD[k]).join(', ')}. The ${ORD[i]} animal is the ${names[row[i]]}.`, wrong: row.filter((x, k) => k !== i).map(x => names[x]) });
    }
    if (d === 2) {
      const t = R(1, 5);
      if (t === 1) { const h = R(1, 9), te = R(0, 9), o = R(0, 9), n = h * 100 + te * 10 + o; return Q({ p: `${h} hundreds, ${te} tens and ${o} ones make what number?`, a: n, as: String(n), ex: `${h * 100} + ${te * 10} + ${o} = ${n}.`, wrong: near(n, [h * 100 + o * 10 + te, h + te + o, n + 100, n + 10]) }); }
      if (t === 2) { let n = R(102, 987); const ds = String(n).split(''); const pos = R(0, 2); if (ds[pos] === '0') { ds[pos] = '5'; n = +ds.join(''); } const v = +ds[pos] * [100, 10, 1][pos]; return Q({ p: `In ${n}, what is the value of the digit ${ds[pos]}?`, a: v, as: String(v), ex: `The ${ds[pos]} is in the ${['hundreds', 'tens', 'ones'][pos]} place, so it stands for ${v}.`, wrong: near(v, [+ds[pos], +ds[pos] * 10, +ds[pos] * 100, n]) }); }
      if (t === 3) { const n = P([R(101, 999), R(100, 900) + R(0, 9), R(1, 9) * 100 + R(1, 9) * 10]); return Q({ p: `Write "${words(n)}" as a number.`, a: n, as: String(n), ex: `"${WORDS1[Math.floor(n / 100)]} hundred" is ${Math.floor(n / 100) * 100}${n % 100 ? `, and "${w100(n % 100)}" is ${n % 100}` : ''}. So it is ${n}.`, wrong: near(n, [Math.floor(n / 100) * 1000 + n % 100, Math.floor(n / 100) * 10 + n % 100, n + 10, n - 1]) }); }
      if (t === 4) { const n = R(110, 890), k = P([10, 100]), more = P([true, false]); const ans = more ? n + k : n - k; return Q({ p: `What is ${k} ${more ? 'more' : 'less'} than ${n}?`, a: ans, as: String(ans), ex: `${k} ${more ? 'more' : 'less'}: ${n} ${more ? '+' : '−'} ${k} = ${ans}. Only the ${k === 10 ? 'tens' : 'hundreds'} digit changes.`, wrong: near(ans, [more ? n + (k === 10 ? 100 : 10) : n - (k === 10 ? 100 : 10), more ? n + 1 : n - 1, more ? n - k : n + k]) }); }
      const xs = []; while (xs.length < 3) { const x = R(300, 999); if (!xs.includes(x)) xs.push(x); } const big = P([true, false]); const ans = big ? Math.max(...xs) : Math.min(...xs);
      return Q({ p: `Which is the ${big ? 'greatest' : 'smallest'} number: ${xs.join(', ')}?`, a: ans, as: String(ans), mcq: true, ex: `Compare the hundreds first, then the tens, then the ones. ${ans} is the ${big ? 'greatest' : 'smallest'}.`, wrong: xs.filter(x => x !== ans).map(String) });
    }
    const t = R(1, 4);
    if (t === 1) { const step = P([2, 5, 10, 100, 3, 4]), s0 = R(100, 700), up = P([true, false]); const seq = [0, 1, 2, 3].map(i => up ? s0 + i * step : s0 + 300 - i * step); const ans = up ? seq[3] + step : seq[3] - step; return Q({ p: `What comes next? ${seq.join(', ')}, ?`, a: ans, as: String(ans), ex: `Each number is ${step} ${up ? 'more' : 'less'} than the one before. ${seq[3]} ${up ? '+' : '−'} ${step} = ${ans}.`, wrong: near(ans, [up ? ans + step : ans - step, seq[3] + (up ? 1 : -1), up ? ans - 2 * step : ans + 2 * step]) }); }
    if (t === 2) { const even = P([true, false]); const pickN = () => R(100, 998); const ans = (() => { let x = pickN(); while ((x % 2 === 0) !== even) x = pickN(); return x; })(); const others = []; while (others.length < 3) { const x = pickN(); if ((x % 2 === 0) !== even && !others.includes(x)) others.push(x); } return Q({ p: `Which number is ${even ? 'even' : 'odd'}?`, a: ans, as: String(ans), mcq: true, ex: `Look at the ones digit. ${even ? 'Even numbers end in 0, 2, 4, 6 or 8' : 'Odd numbers end in 1, 3, 5, 7 or 9'}. ${ans} ends in ${ans % 10}.`, wrong: others.map(String) }); }
    if (t === 3) { const ds = sh([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3); const big = P([true, false]); const s = ds.slice().sort((a, b) => big ? b - a : a - b); if (!big && s[0] === 0) [s[0], s[1]] = [s[1], s[0]]; const ans = +s.join(''); return Q({ p: `Use the digits ${ds.join(', ')} once each. What is the ${big ? 'greatest' : 'smallest'} 3-digit number you can make?`, a: ans, as: String(ans), ex: big ? `Put the biggest digit in the hundreds place, then the next biggest: ${ans}.` : `Put the smallest digit that is not 0 in the hundreds place, then the smallest left: ${ans}.`, wrong: near(ans, [+s.slice().reverse().join(''), +[s[0], s[2], s[1]].join(''), +[s[1], s[0], s[2]].join('')].filter(x => x >= 100)) }); }
    const a = R(1, 9), b = R(1, 9), c = R(1, 9), n = a * 100 + c, h = P([true, false]);
    return Q({ p: h ? `${a} hundreds and ${c} ones make what number?` : `What number is ${a} hundreds, ${b} ones and ${c} tens?`, a: h ? n : a * 100 + c * 10 + b, as: String(h ? n : a * 100 + c * 10 + b), ex: h ? `There are no tens, so put a 0 in the tens place: ${n}.` : `Put each part in its place: ${a} hundreds, ${c} tens, ${b} ones = ${a * 100 + c * 10 + b}.`, wrong: h ? near(n, [a * 10 + c, a * 100 + c * 10, a * 1000 + c]) : near(a * 100 + c * 10 + b, [a * 100 + b * 10 + c, a + b + c, a * 100 + b + c]) });
  }

  /* 2. Adding and taking away */
  function addsub(d) {
    if (d === 1) {
      const t = R(1, 5);
      if (t === 1) { const a = R(3, 12), b = R(2, 9), add = P([true, false]); if (add) return Q({ p: `${a} + ${b} = ?`, a: a + b, as: String(a + b), ex: `Make 10 first if you can. ${a} + ${b} = ${a + b}.`, wrong: near(a + b, [a + b + 1, a + b - 1, a + b + 10, a - b]) }); const s = a + b; return Q({ p: `${s} − ${b} = ?`, a: a, as: String(a), ex: `Count back ${b} from ${s}, or think ${b} + ? = ${s}. The answer is ${a}.`, wrong: near(a, [a + 1, a - 1, s + b, a + 10]) }); }
      if (t === 2) { const a = R(2, 8) * 10 + R(0, 5), b = R(1, 9) * (P([true, false]) ? 10 : 1); const c = a + b <= 99 ? a + b : a - b; const add = a + b <= 99; if (c < 0) return addsub(d); return Q({ p: `${a} ${add ? '+' : '−'} ${b} = ?`, a: c, as: String(c), ex: b % 10 === 0 ? `Only the tens change: ${Math.floor(a / 10)} tens ${add ? '+' : '−'} ${b / 10} tens.` : `Work on the ones: ${a % 10} ${add ? '+' : '−'} ${b}.`, wrong: near(c, [c + 1, c - 1, c + 10, c - 10]) }); }
      if (t === 3) { const a = R(15, 68), b = R(12, 99 - a); const ren = (a % 10) + (b % 10) >= 10; return Q({ p: `${a} + ${b} = ?`, a: a + b, as: String(a + b), ex: `Add the ones: ${a % 10} + ${b % 10} = ${a % 10 + b % 10}${ren ? ', so carry 1 ten' : ''}. Then add the tens. ${a} + ${b} = ${a + b}.`, wrong: near(a + b, [a + b - 10, a + b + 10, a + b + 1, ren ? a + b - 10 : a + b + 2]) }); }
      if (t === 4) { const b = R(12, 48), c = R(11, 50), a = b + c; return Q({ p: `${a} − ${b} = ?`, a: c, as: String(c), ex: `Take away the ones, then the tens. ${a} − ${b} = ${c}. Check: ${c} + ${b} = ${a}.`, wrong: near(c, [c + 10, c - 10, c + 1, a + b > 99 ? c + 2 : a + b]) }); }
      const [x] = two(), [e, w] = P(THINGS.slice(0, 8)), a = R(5, 15), b = R(3, 12), more = P([true, false]);
      return more ? Q({ p: `${x} has ${a} ${w}. She gets ${b} more. How many ${w} does she have now?`, a: a + b, as: String(a + b), ex: `Getting more means add: ${a} + ${b} = ${a + b}.`, wrong: near(a + b, [Math.abs(a - b), a + b + 1, a + b - 1]) })
        : Q({ p: `${x} has ${a + b} ${w}. She gives away ${b}. How many ${w} are left?`, a: a, as: String(a), ex: `Giving away means take away: ${a + b} − ${b} = ${a}.`, wrong: near(a, [a + b + b, a + 1, a - 1, b]) });
    }
    if (d === 2) {
      const t = R(1, 5);
      if (t === 1) { const a = R(120, 680), b = R(105, 999 - a); return Q({ p: `${a} + ${b} = ?`, a: a + b, as: String(a + b), ex: `Line up the ones, tens and hundreds. Add the ones first, carry when you make 10. ${a} + ${b} = ${a + b}.`, wrong: near(a + b, [a + b - 10, a + b - 100, a + b + 10, a + b + 1]) }); }
      if (t === 2) { const b = R(105, 480), c = R(102, 500), a = b + c; return Q({ p: `${a} − ${b} = ?`, a: c, as: String(c), ex: `Start with the ones. If the top digit is smaller, take 1 ten (or 1 hundred) first. ${a} − ${b} = ${c}.`, wrong: near(c, [c + 10, c - 10, c + 100, c + 2]) }); }
      if (t === 3) { const a = R(200, 890), k = P([1, 10, 100]) * R(1, 9), add = a + k <= 999 && (a - k < 0 || P([true, false])); const c = add ? a + k : a - k; if (c < 0 || c > 999) return addsub(d); return Q({ p: `${a} ${add ? '+' : '−'} ${k} = ?`, a: c, as: String(c), ex: `${k < 10 ? 'Ones' : k < 100 ? 'Tens' : 'Hundreds'} only: ${a} ${add ? '+' : '−'} ${k} = ${c}.`, wrong: near(c, [add ? a + k * 10 : a - k * 10, add ? c + 1 : c - 1, add ? a - k : a + k]) }); }
      if (t === 4) { const a = R(150, 600), b = R(100, 350); return Q({ p: `? + ${b} = ${a + b}`, a: a, as: String(a), ex: `Find the missing number by taking away: ${a + b} − ${b} = ${a}.`, wrong: near(a, [a + b + b, a + 10, a - 10, a + 1]) }); }
      const a = R(301, 900), b = R(101, a - 50); return Q({ p: `${a} − ${b} = ?`, a: a - b, as: String(a - b), ex: `Take away the ones, then the tens, then the hundreds, regrouping when you need to. ${a} − ${b} = ${a - b}.`, wrong: near(a - b, [a - b + 10, a - b - 10, a - b + 100, a + b]) });
    }
    const t = R(1, 5), [x, y] = two();
    if (t === 1) { const a = R(150, 480), b = R(30, 260); return Q({ p: `${x} has ${a} stickers. ${y} has ${b} more stickers than ${x}. How many stickers does ${y} have?`, a: a + b, as: String(a + b), ex: `"More than" means add: ${a} + ${b} = ${a + b}.`, wrong: near(a + b, [a - b, a + b + 10, b]) }); }
    if (t === 2) { const a = R(300, 900), b = R(50, a - 100); return Q({ p: `A shop had ${a} eggs. It sold ${b} eggs. How many eggs were left?`, a: a - b, as: String(a - b), ex: `Sold means take away: ${a} − ${b} = ${a - b}.`, wrong: near(a - b, [a + b, a - b + 10, a - b - 100]) }); }
    if (t === 3) { const a = R(200, 600), b = R(100, a - 20); return Q({ p: `${x} read ${a} pages. ${y} read ${b} pages. How many more pages did ${x} read than ${y}?`, a: a - b, as: String(a - b), ex: `To find how many more, take away: ${a} − ${b} = ${a - b}.`, wrong: near(a - b, [a + b, a - b + 10, a - b - 10]) }); }
    if (t === 4) { const a = R(100, 300), b = R(100, 300), c = R(20, 99); return Q({ p: `A school has ${a} boys and ${b} girls in Primary 2. ${c} of them are away today. How many are in school today?`, a: a + b - c, as: String(a + b - c), ex: `First add: ${a} + ${b} = ${a + b}. Then take away the ones who are away: ${a + b} − ${c} = ${a + b - c}.`, wrong: near(a + b - c, [a + b, a + b + c, a - b + c].filter(v => v > 0)) }); }
    const a = R(400, 800), b = R(100, 300), c = a - b;
    return Q({ p: `${x} had some beads. She used ${b} beads to make a bracelet. She has ${c} beads left. How many beads did she have at first?`, a: a, as: String(a), ex: `Put back what she used: ${c} + ${b} = ${a}.`, wrong: near(a, [c - b, c, a + 10]).filter(v => v > 0) });
  }

  /* 3. Times and sharing */
  function muldiv(d) {
    if (d === 1) {
      const t = R(1, 4), [e, w] = P(THINGS);
      if (t === 1) { const g = R(2, 5), n = R(2, 5); return Q({ p: `There are ${g} groups of ${n} ${w}. How many ${w} are there in all?`, fig: `<div class="pics groups" aria-hidden="true">${Array.from({ length: g }, () => `<span class="grp">${e.repeat(n)}</span>`).join('')}</div>`, a: g * n, as: String(g * n), ex: `${g} groups of ${n}: ${Array(g).fill(n).join(' + ')} = ${g * n}. We write ${g} × ${n} = ${g * n}.`, wrong: near(g * n, [g + n, g * n + n, g * n - n, g * n + 1]) }); }
      if (t === 2) { const a = R(2, 5), b = R(2, 8); const p = a * b <= 40 ? a * b : a * 4; const bb = p / a; return Q({ p: `${Array(a).fill(bb).join(' + ')} is the same as ${a} × ${bb}. What is ${a} × ${bb}?`, a: p, as: String(p), ex: `Add ${bb} ${a} times: ${p}.`, wrong: near(p, [a + bb, p + bb, p - bb, p + 1]) }); }
      if (t === 3) { const n = R(2, 4), each = R(2, 5), tot = n * each; return Q({ p: `Share ${tot} ${w} equally among ${n} children. How many does each child get?`, fig: pics(e, tot), a: each, as: String(each), ex: `Give one to each child in turn until none are left. Each child gets ${each}, because ${n} × ${each} = ${tot}.`, wrong: near(each, [each + 1, each - 1, tot - n, n]) }); }
      const per = R(2, 5), tot = per * R(2, 4);
      return Q({ p: `Put ${tot} ${w} into groups of ${per}. How many groups are there?`, fig: pics(e, tot), a: tot / per, as: String(tot / per), ex: `Circle ${per} at a time. You can make ${tot / per} groups.`, wrong: near(tot / per, [per, tot / per + 1, tot - per, tot / per - 1]) });
    }
    const T = [2, 3, 4, 5, 10];
    if (d === 2) {
      const t = R(1, 4), a = P(T), b = R(1, 10);
      if (t === 1) return Q({ p: `${a} × ${b} = ?`, a: a * b, as: String(a * b), ex: `Count in ${a}s, ${b} times: ${Array.from({ length: b }, (_, i) => a * (i + 1)).join(', ')}.`, wrong: near(a * b, [a * b + a, a * b - a, a + b, a * (b + 1) + 1]) });
      if (t === 2) return Q({ p: `${b} × ${a} = ?`, a: a * b, as: String(a * b), ex: `${b} × ${a} is the same as ${a} × ${b} = ${a * b}.`, wrong: near(a * b, [a * b + a, a * b - b, a + b, a * b + 2]) });
      if (t === 3) return Q({ p: `${a * b} ÷ ${a} = ?`, a: b, as: String(b), ex: `Think: ${a} × ? = ${a * b}. ${a} × ${b} = ${a * b}, so the answer is ${b}.`, wrong: near(b, [b + 1, b - 1, a, a * b - a].filter(v => v > 0)) });
      return Q({ p: `${a} × ? = ${a * b}`, a: b, as: String(b), ex: `Count in ${a}s until you reach ${a * b}. That is ${b} jumps.`, wrong: near(b, [b + 1, b - 1, a * b - a, a].filter(v => v > 0)) });
    }
    const t = R(1, 5), a = P(T), b = R(2, 10), [x, y] = two();
    if (t === 1) return Q({ p: `There are ${a} pencils in each box. ${x} buys ${b} boxes. How many pencils does she buy?`, a: a * b, as: String(a * b), ex: `${b} boxes of ${a}: ${b} × ${a} = ${a * b}.`, wrong: near(a * b, [a + b, a * b + a, a * b - a]) });
    if (t === 2) return Q({ p: `${x} has ${a * b} sweets. She puts them equally into ${a} bags. How many sweets are in each bag?`, a: b, as: String(b), ex: `Share equally means divide: ${a * b} ÷ ${a} = ${b}.`, wrong: near(b, [a, b + 1, a * b - a, b - 1].filter(v => v > 0)) });
    if (t === 3) return Q({ p: `A tricycle has 3 wheels. How many wheels do ${b} tricycles have?`, a: 3 * b, as: String(3 * b), ex: `${b} × 3 = ${3 * b}.`, wrong: near(3 * b, [3 + b, 3 * b + 3, 2 * b, 3 * b - 3]) });
    if (t === 4) return Q({ p: `${a * b} children sit in rows of ${a}. How many rows are there?`, a: b, as: String(b), ex: `Group the children in ${a}s: ${a * b} ÷ ${a} = ${b} rows.`, wrong: near(b, [a, b + 1, b - 1, a * b - a].filter(v => v > 0)) });
    const c = R(2, Math.min(9, a * b - 1));
    return Q({ p: `${x} has ${a} packets of ${b} stickers. She gives away ${c} stickers. How many stickers does she have left?`, a: a * b - c, as: String(a * b - c), ex: `First multiply: ${a} × ${b} = ${a * b}. Then take away: ${a * b} − ${c} = ${a * b - c}.`, wrong: near(a * b - c, [a * b, a * b + c, a + b - c, a * b - c - 1].filter(v => v > 0)) });
  }

  /* 4. Fractions (P2) */
  function fractions(d) {
    if (d === 1) {
      const t = R(1, 3);
      if (t === 1) { const n = P([2, 3, 4, 5, 6, 8]), k = R(1, n - 1), kind = P(['circle', 'bar']); return Q({ p: 'What fraction of the shape is shaded?', fig: fracFig(n, k, kind), a: k / n, as: fr(k, n), mcq: true, ex: `There are ${n} equal parts and ${k} ${k > 1 ? 'are' : 'is'} shaded, so ${k}/${n} is shaded.`, wrong: uniq([fr(n - k, n), fr(k, n + 1), fr(n, k), fr(k + 1 < n ? k + 1 : k - 1 || 1, n)]).filter(x => x !== fr(k, n)) }); }
      if (t === 2) { const n = P([3, 4, 5, 6, 8, 10]), k = R(1, n - 1); return Q({ p: `A cake is cut into ${n} equal pieces. ${k} piece${k > 1 ? 's are' : ' is'} eaten. What fraction of the cake is eaten?`, fig: fracFig(n, k, n <= 8 ? 'circle' : 'bar'), a: k / n, as: fr(k, n), mcq: true, ex: `${k} out of ${n} equal pieces is ${k}/${n}.`, wrong: uniq([fr(n - k, n), fr(k, n - k || 1), fr(n, k)]).filter(x => x !== fr(k, n)) }); }
      const n = P([2, 3, 4, 6, 8]), k = R(1, n - 1); return Q({ p: `How many equal parts make one whole if each part is 1/${n}?`, fig: fracFig(n, 1, 'bar'), a: n, as: String(n), ex: `1/${n} means one of ${n} equal parts. ${n} of them make one whole.`, wrong: near(n, [n - 1, n + 1, 1, 2 * n]) });
    }
    if (d === 2) {
      const t = R(1, 4);
      if (t === 1) { let a = R(2, 12), b = R(2, 12); while (b === a) b = R(2, 12); const big = P([true, false]); const ans = big ? Math.min(a, b) : Math.max(a, b); return Q({ p: `Which is ${big ? 'greater' : 'smaller'}: 1/${a} or 1/${b}?`, a: 1 / ans, as: `1/${ans}`, mcq: true, ex: `When a whole is cut into more parts, each part is smaller. So 1/${Math.min(a, b)} is greater than 1/${Math.max(a, b)}.`, wrong: [`1/${ans === a ? b : a}`] }); }
      if (t === 2) { const n = R(5, 12); let a = R(1, n - 1), b = R(1, n - 1); while (b === a) b = R(1, n - 1); const big = P([true, false]); const ans = big ? Math.max(a, b) : Math.min(a, b); return Q({ p: `Which is ${big ? 'greater' : 'smaller'}: ${a}/${n} or ${b}/${n}?`, a: ans / n, as: fr(ans, n), mcq: true, ex: `The parts are the same size (${n}ths), so compare how many parts: ${ans === Math.max(a, b) ? `${ans} parts is more` : `${ans} parts is fewer`}.`, wrong: [fr(ans === a ? b : a, n)] }); }
      if (t === 3) { const n = R(3, 12), k = R(1, n - 1); return Q({ p: `${k}/${n} of a bar is painted. What fraction is not painted?`, fig: fracFig(n, k, 'bar'), a: (n - k) / n, as: fr(n - k, n), ex: `One whole is ${n}/${n}. ${n}/${n} − ${k}/${n} = ${n - k}/${n}.`, wrong: [fr(k, n), fr(n, n - k), fr(n - k, k)].filter(x => x !== fr(n - k, n)), simplest: false }); }
      const ds = sh([2, 3, 4, 5, 6, 8, 10, 12]).slice(0, 3), small = P([true, false]); const o = ds.slice().sort((a, b) => small ? b - a : a - b);
      return Q({ p: `Which is the ${small ? 'smallest' : 'greatest'}: ${ds.map(x => '1/' + x).join(', ')}?`, a: 1 / o[0], as: `1/${o[0]}`, mcq: true, ex: `For 1-part fractions, the bigger the bottom number, the smaller the part. So 1/${o[0]} is the ${small ? 'smallest' : 'greatest'}.`, wrong: ds.filter(x => x !== o[0]).map(x => '1/' + x) });
    }
    const n = R(4, 12), a = R(1, n - 2), b = R(1, n - 1 - a), t = R(1, 4), [x, y] = two();
    if (t === 1) return Q({ p: `${a}/${n} + ${b}/${n} = ?`, a: (a + b) / n, as: fr(a + b, n), ex: `The parts are the same size, so add the top numbers: ${a} + ${b} = ${a + b}. The answer is ${a + b}/${n}.`, wrong: [fr(a + b, n + n), fr(a * b, n), fr(a + b + 1, n)] });
    if (t === 2) { const c = a + b; return Q({ p: `${c}/${n} − ${a}/${n} = ?`, a: b / n, as: fr(b, n), ex: `Take away the top numbers: ${c} − ${a} = ${b}. The answer is ${b}/${n}.`, wrong: [fr(b, 0 || 1), fr(c + a, n), fr(b + 1, n)].filter(v => v !== '1/1' && v !== fr(b, n)) }); }
    if (t === 3) return Q({ p: `${x} ate ${a}/${n} of a pizza. ${y} ate ${b}/${n} of the same pizza. What fraction of the pizza did they eat altogether?`, a: (a + b) / n, as: fr(a + b, n), ex: `${a}/${n} + ${b}/${n} = ${a + b}/${n}.`, wrong: [fr(n - a - b, n), fr(a + b, 2 * n), fr(Math.abs(a - b) || 1, n)].filter(v => v !== fr(a + b, n)) });
    return Q({ p: `${x} painted ${a}/${n} of a wall in the morning and ${b}/${n} of it in the afternoon. What fraction of the wall is not painted yet?`, a: (n - a - b) / n, as: fr(n - a - b, n), ex: `Painted: ${a}/${n} + ${b}/${n} = ${a + b}/${n}. Not painted: ${n}/${n} − ${a + b}/${n} = ${n - a - b}/${n}.`, wrong: [fr(a + b, n), fr(n - a, n), fr(n - b, n)].filter(v => v !== fr(n - a - b, n)) });
  }

  /* 5. Money */
  const COINS = [5, 10, 20, 50, 100];
  const $f = c => c % 100 === 0 ? `$${c / 100}` : `$${Math.floor(c / 100)}.${String(c % 100).padStart(2, '0')}`;
  function moneyQ(d) {
    if (d === 1) {
      const t = R(1, 3);
      if (t === 1) { let list, sum; do { list = Array.from({ length: R(3, 5) }, () => P([5, 10, 20, 50])).sort((a, b) => b - a); sum = list.reduce((a, b) => a + b, 0); } while (sum > 100); return Q({ p: 'How many cents are there altogether?', fig: money(list), a: sum, as: `${sum}`, unit: '¢', ex: `Start with the biggest coin and count on: ${list.join(' + ')} = ${sum}¢.`, wrong: near(sum, [sum + 5, sum - 5, sum + 10, list.length * 10]) }); }
      if (t === 2) { const list = Array.from({ length: R(2, 4) }, () => P([200, 500, 1000, 5000])).sort((a, b) => b - a); const sum = list.reduce((a, b) => a + b, 0) / 100; if (sum > 100) return moneyQ(1); return Q({ p: 'How many dollars are there altogether?', fig: money(list), a: sum, as: `${sum}`, unit: '$', unitBefore: true, ex: `${list.map(v => '$' + v / 100).join(' + ')} = $${sum}.`, wrong: near(sum, [sum + 2, sum - 5, sum + 10, list.length]) }); }
      const [x, y] = two(), a = R(20, 95), b = R(20, 95); if (a === b) return moneyQ(1); return Q({ p: `${x} has ${a}¢. ${y} has ${b}¢. Who has more money?`, a: 0, as: a > b ? x : y, mcq: true, ex: `${Math.max(a, b)}¢ is more than ${Math.min(a, b)}¢.`, wrong: [a > b ? y : x] });
    }
    if (d === 2) {
      const t = R(1, 4);
      if (t === 1) { const c = R(105, 995); return Q({ p: `${$f(c)} is how many cents?`, a: c, as: String(c), unit: '¢', ex: `$1 is 100¢. ${$f(c)} = ${Math.floor(c / 100)} dollars and ${c % 100} cents = ${c}¢.`, wrong: near(c, [Math.floor(c / 100) + c % 100, c * 10, c + 100, +(String(Math.floor(c / 100)) + String(c % 100))]) }); }
      if (t === 2) { const c = R(105, 995); return Q({ p: `${c}¢ is how many dollars? Write it like $3.40.`, a: c / 100, as: $f(c), unit: '$', ex: `100¢ is $1. ${c}¢ = ${Math.floor(c / 100)} dollars and ${c % 100} cents = ${$f(c)}.`, wrong: [$f(c * 10 % 100000), `$${c}`, $f(c + 100)] }); }
      if (t === 3) { const notes = Array.from({ length: R(1, 2) }, () => P([200, 500, 1000])); const coins = Array.from({ length: R(2, 4) }, () => P([10, 20, 50, 100])); const list = notes.concat(coins).sort((a, b) => b - a); const sum = list.reduce((a, b) => a + b, 0); return Q({ p: 'How much money is there? Write it like $3.40.', fig: money(list), a: sum / 100, as: $f(sum), unit: '$', ex: `Notes: ${$f(notes.reduce((a, b) => a + b, 0))}. Coins: ${coins.reduce((a, b) => a + b, 0)}¢. Together that is ${$f(sum)}.`, wrong: [$f(sum + 10), $f(sum - 10), $f(sum + 100)] }); }
      const xs = uniq([R(105, 999), R(105, 999), R(105, 999)]).map(Number); if (xs.length < 3) return moneyQ(2); const most = P([true, false]); const ans = most ? Math.max(...xs) : Math.min(...xs);
      return Q({ p: `Which amount is the ${most ? 'greatest' : 'smallest'}: ${xs.map($f).join(', ')}?`, a: ans / 100, as: $f(ans), mcq: true, ex: `Compare the dollars first, then the cents. ${$f(ans)} is the ${most ? 'greatest' : 'smallest'}.`, wrong: xs.filter(x => x !== ans).map($f) });
    }
    const t = R(1, 4), [x] = two();
    if (t === 1) { const c = P([5, 10, 20, 50]); return Q({ p: `How many ${c}¢ coins make $1?`, a: 100 / c, as: String(100 / c), ex: `$1 is 100¢. Count in ${c}s to 100: you need ${100 / c} coins.`, wrong: near(100 / c, [c, 100 / c + 1, 100 / c * 2, 10]) }); }
    if (t === 2) { const dol = R(1, 9), cen = R(5, 95); return Q({ p: `${x} has ${dol} one-dollar coin${dol > 1 ? "s" : ""} and ${cen}¢ more. How much money does she have? Write it like $3.40.`, a: (dol * 100 + cen) / 100, as: $f(dol * 100 + cen), ex: `${dol} dollars and ${cen} cents is ${$f(dol * 100 + cen)}.`, wrong: [$f(dol * 10 + cen), $f(cen * 100 + dol), `$${dol}.${cen}`.replace(/\.(\d)$/, '.$10')].filter(v => v !== $f(dol * 100 + cen)) }); }
    if (t === 3) { const items = sh([['🍦', 'an ice cream'], ['📒', 'a notebook'], ['🧃', 'a juice box'], ['🍞', 'a loaf of bread'], ['✏️', 'a pencil']]).slice(0, 3).map(it => [it[0], it[1], R(1, 9) * 100 + P([0, 10, 20, 30, 40, 50, 60, 70, 80, 90])]); const cheap = P([true, false]); const sorted = items.slice().sort((a, b) => cheap ? a[2] - b[2] : b[2] - a[2]); if (sorted[0][2] === sorted[1][2]) return moneyQ(3); return Q({ p: `Which costs the ${cheap ? 'least' : 'most'}?`, fig: `<div class="shop">${items.map(i => `<span>${i[0]}<b>${$f(i[2])}</b></span>`).join('')}</div>`, a: 0, as: sorted[0][1].replace(/^an? /, ''), mcq: true, ex: `${items.map(i => `${i[1].replace(/^an? /, '')} ${$f(i[2])}`).join(', ')}. The ${cheap ? 'cheapest' : 'dearest'} is the ${sorted[0][1].replace(/^an? /, '')}.`, wrong: sorted.slice(1).map(i => i[1].replace(/^an? /, '')) }); }
    const a = R(2, 9) * 100 + 50, b = R(1, 3) * 100; return Q({ p: `A toy costs ${$f(a)}. ${x} has ${$f(a - b)}. How much more money does she need? Answer in dollars.`, a: b / 100, as: $f(b), unit: '$', ex: `${$f(a)} − ${$f(a - b)} = ${$f(b)}.`, wrong: [$f(b + 50), $f(a), $f(b * 2)] });
  }

  /* 6. Length, mass and volume */
  function measure(d) {
    if (d === 1) {
      const t = R(1, 3);
      if (t === 1) { const start = P([0, 0, 0, 1, 2]), len = R(3, 12 - start); return Q({ p: `How long is the ribbon?${start ? ' Look where it starts!' : ''}`, fig: ruler(start, len), a: len, as: String(len), unit: 'cm', ex: start ? `It starts at ${start} and ends at ${start + len}. ${start + len} − ${start} = ${len} cm.` : `It starts at 0 and ends at ${len}, so it is ${len} cm long.`, wrong: near(len, [start + len, len + 1, len - 1, len + 2]) }); }
      if (t === 2) { const items = sh(['pencil', 'ribbon', 'straw', 'rope', 'stick']).slice(0, 3); const ls = uniq([R(5, 30), R(5, 30), R(5, 30)]).map(Number); if (ls.length < 3) return measure(1); const long = P([true, false]); const i = ls.indexOf(long ? Math.max(...ls) : Math.min(...ls)); return Q({ p: `The ${items[0]} is ${ls[0]} cm, the ${items[1]} is ${ls[1]} cm and the ${items[2]} is ${ls[2]} cm. Which is the ${long ? 'longest' : 'shortest'}?`, a: 0, as: items[i], mcq: true, ex: `${ls[i]} cm is the ${long ? 'longest' : 'shortest'} length.`, wrong: items.filter((x, k) => k !== i) }); }
      const a = R(12, 40), b = R(3, a - 4); return Q({ p: `A red ribbon is ${a} cm long. A blue ribbon is ${b} cm long. How much longer is the red ribbon?`, a: a - b, as: String(a - b), unit: 'cm', ex: `${a} − ${b} = ${a - b} cm.`, wrong: near(a - b, [a + b, a - b + 1, a - b - 1, b]) });
    }
    if (d === 2) {
      const t = R(1, 3);
      if (t === 1) { const U = [['the length of a classroom', 'm'], ['the length of an eraser', 'cm'], ['the mass of a watermelon', 'kg'], ['the mass of a strawberry', 'g'], ['the water in a bathtub', 'l'], ['the length of a bus', 'm'], ['the mass of a bag of rice', 'kg'], ['the mass of a coin', 'g'], ['the height of a flat in an HDB block', 'm'], ['the length of a crayon', 'cm'], ['the water in a fish tank', 'l']]; const [what, u] = P(U); return Q({ p: `Which unit would you use to measure ${what}?`, a: 0, as: u, mcq: true, ex: { m: 'Metres (m) are for long things.', cm: 'Centimetres (cm) are for short things.', kg: 'Kilograms (kg) are for heavy things.', g: 'Grams (g) are for light things.', l: 'Litres (l) are for how much liquid a container holds.' }[u], wrong: ['m', 'cm', 'kg', 'g', 'l'].filter(x => x !== u) }); }
      if (t === 2) { const kind = P([['kg', 'heaviest', 'lightest', ['box', 'bag', 'parcel']], ['l', 'most water', 'least water', ['bucket', 'jug', 'pail']], ['m', 'longest', 'shortest', ['rope', 'path', 'fence']]]); const vs = uniq([R(2, 20), R(2, 20), R(2, 20)]).map(Number); if (vs.length < 3) return measure(2); const most = P([true, false]); const i = vs.indexOf(most ? Math.max(...vs) : Math.min(...vs)); const n = kind[3]; return Q({ p: `${n.map((x, k) => `The ${x} ${kind[0] === 'l' ? 'holds' : 'is'} ${vs[k]} ${kind[0]}`).join('. ')}. Which ${kind[0] === 'l' ? `holds the ${most ? 'most' : 'least'} water` : `is the ${most ? kind[1] : kind[2]}`}?`, a: 0, as: n[i], mcq: true, ex: `Compare the numbers: ${vs[i]} ${kind[0]} is the ${most ? 'most' : 'least'}.`, wrong: n.filter((x, k) => k !== i) }); }
      const a = R(100, 900), u = P(['g', 'kg', 'm', 'l']), b = R(10, 99), more = P([true, false]); const unitName = { g: 'grams', kg: 'kilograms', m: 'metres', l: 'litres' }[u]; return Q({ p: `${a} ${u} ${more ? '+' : '−'} ${b} ${u} = ? ${u}`, a: more ? a + b : a - b, as: String(more ? a + b : a - b), unit: u, ex: `Both are in ${unitName}, so just ${more ? 'add' : 'take away'}: ${more ? a + b : a - b} ${u}.`, wrong: near(more ? a + b : a - b, [more ? a - b : a + b, (more ? a + b : a - b) + 10, (more ? a + b : a - b) - 1]) });
    }
    const t = R(1, 4), [x, y] = two();
    if (t === 1) { const a = R(20, 60), b = R(10, 40); return Q({ p: `A shop has ${a} kg of rice. It gets ${b} kg more. How much rice does the shop have now?`, a: a + b, as: String(a + b), unit: 'kg', ex: `${a} + ${b} = ${a + b} kg.`, wrong: near(a + b, [a - b, a + b + 10, a + b - 1]) }); }
    if (t === 2) { const a = R(10, 30), b = R(2, a - 3); return Q({ p: `A tank had ${a} litres of water. ${b} litres were used to water the plants. How much water is left?`, a: a - b, as: String(a - b), unit: 'l', ex: `${a} − ${b} = ${a - b} litres.`, wrong: near(a - b, [a + b, a - b + 1, a - b - 1]) }); }
    if (t === 3) { const a = R(120, 400), b = R(50, 110); return Q({ p: `${x}'s sunflower is ${a} cm tall. ${y}'s sunflower is ${b} cm shorter. How tall is ${y}'s sunflower?`, a: a - b, as: String(a - b), unit: 'cm', ex: `Shorter means take away: ${a} − ${b} = ${a - b} cm.`, wrong: near(a - b, [a + b, a - b + 10, b]) }); }
    const a = R(200, 600), b = R(100, 300); return Q({ p: `An apple has a mass of ${a} g. A pear has a mass of ${b} g. What is their total mass?`, a: a + b, as: String(a + b), unit: 'g', ex: `${a} + ${b} = ${a + b} g.`, wrong: near(a + b, [a - b, a + b + 100, a + b - 10].filter(v => v > 0)) });
  }

  /* 7. Time */
  function time(d) {
    if (d === 1) {
      const t = R(1, 3);
      if (t === 1) { const h = R(1, 12), m = R(0, 11) * 5; const right = tstr(h, m); const sw = m / 5 || 12; return Q({ p: 'What time is it?', fig: clock(h, m), a: 0, as: right, mcq: true, ex: `The short hand is ${m < 30 || m === 0 ? 'at' : 'just past'} ${h}. The long hand is at ${m / 5 || 12}, which means ${m} minutes. So it is ${right}.`, wrong: uniq([tstr(sw, (h % 12) * 5), tstr(h, (m + 5) % 60), tstr(h % 12 + 1, m), tstr(h, (m + 30) % 60)]).filter(x => x !== right) }); }
      if (t === 2) { const E = [['eats breakfast', 7, 'am'], ['goes to bed', 9, 'pm'], ['has dinner', 7, 'pm'], ['goes to school', 7, 'am'], ['has lunch', 12, 'pm'], ['wakes up', 6, 'am'], ['has tea', 4, 'pm']]; const [what, h, ap] = P(E), [x] = two(); return Q({ p: `${x} ${what} at ${h}:${P(['00', '15', '30'])} ___. Is it am or pm?`, a: 0, as: ap, mcq: true, ex: 'am is from midnight to noon (morning). pm is from noon to midnight (afternoon and night).', wrong: [ap === 'am' ? 'pm' : 'am'] }); }
      const h = R(1, 11), m = P([0, 30]), add = P([60, 30]); const tot = h * 60 + m + add; const ans = tstr(Math.floor(tot / 60) % 12 || 12, tot % 60);
      return Q({ p: `It is ${tstr(h, m)}. What time will it be ${add === 60 ? 'one hour' : 'half an hour'} later?`, fig: clock(h, m), a: 0, as: ans, mcq: true, ex: `${add === 60 ? 'One hour later, the short hand moves to the next number' : 'Half an hour is 30 minutes, so the long hand goes half way round'}. It will be ${ans}.`, wrong: uniq([tstr(h, (m + 30) % 60), tstr(h + 2, m), tstr(h, m === 0 ? 10 : 0), tstr(h + 1, (m + 30) % 60)]).filter(x => x !== ans) });
    }
    if (d === 2) {
      const t = R(1, 4);
      if (t === 1) { const h = R(1, 12); let m = R(1, 59); if (m % 5 === 0) m++; const right = tstr(h, m); return Q({ p: 'What time is it? Count the small marks.', fig: clock(h, m), a: 0, as: right, mcq: true, ex: `The long hand is ${m % 5} small marks after the ${Math.floor(m / 5) || 12}, so it is ${m} minutes past ${h}: ${right}.`, wrong: uniq([tstr(h, m + 1 <= 59 ? m + 1 : m - 2), tstr(h, Math.floor(m / 5) * 5 || 5), tstr(h % 12 + 1, m), tstr(h, (m + 10) % 60 || 1)]).filter(x => x !== right) }); }
      if (t === 2) { const h = R(1, 4); return Q({ p: `${h} hour${h > 1 ? 's' : ''} = ? minutes`, a: h * 60, as: String(h * 60), unit: 'min', ex: `1 hour is 60 minutes. ${h} × 60 = ${h * 60} minutes.`, wrong: near(h * 60, [h * 100, h * 30, h * 60 + 10, h * 10]) }); }
      if (t === 3) { const h = R(1, 3), m = R(1, 11) * 5; return Q({ p: `${h} h ${m} min = ? min`, a: h * 60 + m, as: String(h * 60 + m), unit: 'min', ex: `${h} h = ${h * 60} min. ${h * 60} + ${m} = ${h * 60 + m} min.`, wrong: near(h * 60 + m, [h * 100 + m, h + m, h * 60 + m + 10, h * 60]) }); }
      const tot = R(65, 175); const h = Math.floor(tot / 60), m = tot % 60; return Q({ p: `${tot} min = ? h ? min`, a: 0, as: `${h} h ${m} min`, mcq: true, ex: `60 minutes make 1 hour. ${tot} = ${h * 60} + ${m}, so it is ${h} h ${m} min.`, wrong: uniq([`${Math.floor(tot / 100)} h ${tot % 100} min`, `${h + 1} h ${m} min`, `${h} h ${(m + 10) % 60} min`]).filter(x => x !== `${h} h ${m} min`) });
    }
    const t = R(1, 3), [x] = two();
    if (t === 1) { const h = R(1, 9), m = R(0, 11) * 5, dur = R(3, 11) * 5 + P([0, 60]); const e = h * 60 + m + dur; return Q({ p: `A cartoon starts at ${tstr(h, m)} pm and ends at ${tstr(Math.floor(e / 60), e % 60)} pm. How many minutes long is it?`, a: dur, as: String(dur), unit: 'min', ex: `Count on from ${tstr(h, m)} to ${tstr(Math.floor(e / 60), e % 60)}: that is ${dur >= 60 ? `1 hour and ${dur - 60} minutes, which is ` : ''}${dur} minutes.`, wrong: near(dur, [dur + 5, dur - 5, dur + 60, dur + 40]).filter(v => v > 0) }); }
    if (t === 2) { const h = R(2, 8), m = R(0, 11) * 5, dur = R(2, 9) * 5 + P([0, 60]); const e = h * 60 + m + dur; const ans = tstr(Math.floor(e / 60), e % 60); return Q({ p: `${x} starts her homework at ${tstr(h, m)}. She takes ${dur >= 60 ? `1 h ${dur - 60} min` : `${dur} minutes`}. What time does she finish?`, a: 0, as: ans, mcq: true, ex: `Add ${dur >= 60 ? '1 hour, then ' + (dur - 60) : dur} minutes to ${tstr(h, m)}: ${ans}.`, wrong: uniq([tstr(Math.floor((e + 10) / 60), (e + 10) % 60), tstr(Math.floor((e - 5) / 60), (e - 5) % 60), tstr(h + 1, (m + dur) % 60)]).filter(v => v !== ans) }); }
    const a = R(20, 50), b = R(20, 50); return Q({ p: `${x} spent ${a} minutes reading and ${b} minutes drawing. How many minutes did she spend altogether?`, a: a + b, as: String(a + b), unit: 'min', ex: `${a} + ${b} = ${a + b} minutes${a + b >= 60 ? `, which is 1 h ${a + b - 60} min` : ''}.`, wrong: near(a + b, [Math.abs(a - b), a + b + 10, a + b - 1]) });
  }

  /* 8. Shapes and patterns */
  const SHAPES2 = { square: [4, 4], rectangle: [4, 4], triangle: [3, 3], circle: [0, 0], 'half circle': [1, 2], 'quarter circle': [2, 3] };
  const SOLIDS = { cube: 6, cuboid: 6, cylinder: 2, cone: 1, sphere: 0 };
  function shapes(d) {
    if (d === 1) {
      const t = R(1, 3), name = P(Object.keys(SHAPES2));
      if (t === 1) return Q({ p: 'What is the name of this shape?', fig: shape2d(name), a: 0, as: name, mcq: true, ex: { square: 'A square has 4 straight sides that are all the same length.', rectangle: 'A rectangle has 4 straight sides and 4 square corners. The long sides match and the short sides match.', triangle: 'A triangle has 3 straight sides and 3 corners.', circle: 'A circle is perfectly round with no corners.', 'half circle': 'A half circle is a circle cut in half: one curved side and one straight side.', 'quarter circle': 'A quarter circle is one of 4 equal parts of a circle: one curved side and two straight sides.' }[name], wrong: Object.keys(SHAPES2).filter(x => x !== name && !(name === 'square' && x === 'rectangle')) });
      const sq = P(['square', 'rectangle', 'triangle']); if (t === 2) return Q({ p: `How many straight sides does a ${sq} have?`, fig: shape2d(sq), a: SHAPES2[sq][0], as: String(SHAPES2[sq][0]), ex: `Count the straight sides: a ${sq} has ${SHAPES2[sq][0]}.`, wrong: near(SHAPES2[sq][0], [3, 4, 5, 6, 0]) });
      return Q({ p: 'Which shape has no corners?', a: 0, as: 'circle', mcq: true, ex: 'A circle is round all the way, so it has no corners.', wrong: ['triangle', 'square', 'half circle'] });
    }
    if (d === 2) {
      const t = R(1, 3), name = P(Object.keys(SOLIDS));
      if (t === 1) return Q({ p: 'What is the name of this solid shape?', fig: shape3d(name), a: 0, as: name, mcq: true, ex: { cube: 'A cube has 6 flat faces that are all squares.', cuboid: 'A cuboid has 6 flat faces. Some are rectangles. Think of a box.', cylinder: 'A cylinder has 2 flat round faces and a curved side. Think of a tin can.', cone: 'A cone has 1 flat round face and comes to a point. Think of an ice cream cone.', sphere: 'A sphere is round all over, like a ball.' }[name], wrong: Object.keys(SOLIDS).filter(x => x !== name) });
      if (t === 2) return Q({ p: `How many flat faces does a ${name} have?`, fig: shape3d(name), a: SOLIDS[name], as: String(SOLIDS[name]), ex: `A ${name} has ${SOLIDS[name]} flat face${SOLIDS[name] === 1 ? '' : 's'}.`, wrong: near(SOLIDS[name], [0, 1, 2, 4, 6, 8]) });
      const roll = P([true, false]); const obj = roll ? P(['sphere', 'cylinder', 'cone']) : P(['cube', 'cuboid']);
      return Q({ p: roll ? 'Which of these can roll?' : 'Which of these cannot roll?', a: 0, as: obj, mcq: true, ex: roll ? 'Shapes with a curved face can roll: spheres, cylinders and cones.' : 'Cubes and cuboids have only flat faces, so they slide but do not roll.', wrong: roll ? ['cube', 'cuboid'].concat(obj === 'sphere' ? [] : []) : ['sphere', 'cylinder', 'cone'] });
    }
    const t = R(1, 3);
    if (t === 1) { const sets = [['🔴', '🔵'], ['🟡', '🟢', '🟣'], ['⭐', '⭐', '🌙'], ['🔺', '🟦'], ['🍎', '🍌', '🍌'], ['⬛', '⚪', '⚪', '⬛']]; const u = P(sets), len = R(6, 9); const seq = Array.from({ length: len }, (_, i) => u[i % u.length]); const ans = u[len % u.length]; const all = uniq(['🔴', '🔵', '🟡', '🟢', '🟣', '⭐', '🌙', '🔺', '🟦', '🍎', '🍌', '⬛', '⚪'].filter(x => x !== ans)); return Q({ p: 'What comes next in the pattern?', fig: `<div class="pics line" aria-hidden="true">${seq.join('')}<span class="qm">?</span></div>`, a: 0, as: ans, mcq: true, ex: `The pattern repeats: ${u.join(' ')}. After ${seq.slice(-1)[0]} comes ${ans}.`, wrong: sh(u.filter(x => x !== ans)).concat(sh(all)).filter((v, i, arr) => arr.indexOf(v) === i && v !== ans).slice(0, 3) }); }
    if (t === 2) { const arr = ['⬆️', '➡️', '⬇️', '⬅️'], start = R(0, 3), len = R(5, 7); const seq = Array.from({ length: len }, (_, i) => arr[(start + i) % 4]); const ans = arr[(start + len) % 4]; return Q({ p: 'The arrow turns the same way each time. What comes next?', fig: `<div class="pics line" aria-hidden="true">${seq.join('')}<span class="qm">?</span></div>`, a: 0, as: ans, mcq: true, ex: 'Each arrow turns a quarter turn clockwise (the way clock hands move).', wrong: arr.filter(x => x !== ans) }); }
    const sizes = P([[1, 2], [1, 1, 2], [2, 1, 1], [1, 2, 3]]), e = P(['⭐', '🌸', '🍎', '🐟']), len = R(6, 8); const seq = Array.from({ length: len }, (_, i) => sizes[i % sizes.length]); const ans = sizes[len % sizes.length]; const nm = { 1: 'small', 2: 'big', 3: 'bigger still' };
    return Q({ p: `What comes next: a small ${e}, a big ${e}${sizes.length === 3 && sizes[2] === 3 ? ', or a very big one' : ''}?`, fig: `<div class="pics line sz" aria-hidden="true">${seq.map(s => `<span class="s${s}">${e}</span>`).join('')}<span class="qm">?</span></div>`, a: 0, as: `a ${nm[ans] === 'bigger still' ? 'very big' : nm[ans]} one`, mcq: true, ex: `The sizes repeat: ${sizes.map(s => nm[s] === 'bigger still' ? 'very big' : nm[s]).join(', ')}.`, wrong: ['a small one', 'a big one', 'a very big one'].filter(x => x !== `a ${nm[ans] === 'bigger still' ? 'very big' : nm[ans]} one`).slice(0, sizes.includes(3) ? 2 : 1) });
  }

  /* 9. Picture graphs */
  function graphs(d) {
    const each = d === 1 ? 1 : P([2, 5, 10]), cats = sh([['🍎 Apple', 'apples'], ['🍌 Banana', 'bananas'], ['🍇 Grapes', 'grapes'], ['🍉 Watermelon', 'watermelon'], ['🥭 Mango', 'mangoes']]).slice(0, 4);
    const counts = []; while (counts.length < 4) { const v = R(1, d === 1 ? 9 : 7) * each; if (!counts.includes(v)) counts.push(v); }
    const fig = `<p class="cap">Fruit that children in a class like best</p>` + graph(cats.map((c, i) => [c[0], counts[i]]), each, '🙂');
    const t = R(1, d === 3 ? 4 : 3), i = R(0, 3); let j = R(0, 3); while (j === i) j = R(0, 3);
    if (t === 1) return Q({ p: `How many children like ${cats[i][1]} best?`, fig, a: counts[i], as: String(counts[i]), ex: each > 1 ? `There are ${counts[i] / each} faces and each stands for ${each}: ${counts[i] / each} × ${each} = ${counts[i]}.` : `Count the faces: ${counts[i]}.`, wrong: near(counts[i], [counts[i] / each, counts[i] + each, counts[i] - each, counts[i] + 1]) });
    if (t === 2) { const most = P([true, false]); const k = counts.indexOf(most ? Math.max(...counts) : Math.min(...counts)); return Q({ p: `Which fruit is liked by the ${most ? 'most' : 'fewest'} children?`, fig, a: 0, as: cats[k][1], mcq: true, ex: `The ${cats[k][1]} row has the ${most ? 'most' : 'fewest'} faces.`, wrong: cats.filter((c, m) => m !== k).map(c => c[1]) }); }
    if (t === 3) { const a = Math.max(counts[i], counts[j]), b = Math.min(counts[i], counts[j]); const A = cats[counts.indexOf(a)][1], B = cats[counts.indexOf(b)][1]; return Q({ p: `How many more children like ${A} than ${B}?`, fig, a: a - b, as: String(a - b), ex: `${A}: ${a}. ${B}: ${b}. ${a} − ${b} = ${a - b}.`, wrong: near(a - b, [a + b, (a - b) / each, a - b + each, a]) }); }
    const tot = counts.reduce((x, y) => x + y, 0); return Q({ p: 'How many children are in the class altogether?', fig, a: tot, as: String(tot), ex: `Add all the rows: ${counts.join(' + ')} = ${tot}.`, wrong: near(tot, [tot / each, tot + each, tot - each, tot + 10]) });
  }

  /* make sure every question has at least 3 different wrong answers for the choice buttons */
  const GIRLS = ['Aisyah', 'Chloe', 'Farah', 'Hui Min', 'Kavya', 'Mei Ling', 'Nadia', 'Priya', 'Siti', 'Zara'];
  const BOYS = NAMES.filter(n => !GIRLS.includes(n));
  /* the word problems say "she" and "her", so make sure a girl's name is used there */
  function fixNames(q) {
    if (!/\b(She|she|her|Her)\b/.test(q.p)) return q;
    for (const b of BOYS) {
      if (!q.p.includes(b)) continue;
      const g = P(GIRLS.filter(n => !q.p.includes(n)));
      const re = new RegExp(b, 'g'); q.p = q.p.replace(re, g); if (q.ex) q.ex = q.ex.replace(re, g);
      q.wrong = (q.wrong || []).map(w => String(w).replace(re, g)); if (q.as) q.as = String(q.as).replace(re, g);
    }
    return q;
  }
  function fillWrong(q) {
    fixNames(q);
    let w = uniq(q.wrong).filter(x => x !== q.as);
    if (w.length < 3 && !q.mcq && typeof q.a === 'number' && isFinite(q.a)) {
      const steps = [1, 2, 10, 3, 5, 20, 100];
      for (const s of steps) { for (const v of [q.a + s, q.a - s]) { const t = Number.isInteger(q.a) ? String(v) : null; if (t && v >= 0 && t !== q.as && !w.includes(t)) w.push(t); } if (w.length >= 3) break; }
    }
    q.wrong = w; return q;
  }

  window.KQ_MATH = {
    id: 'maths', name: 'Maths', color: 'coral', icon: '🔢',
    note: 'Each topic has three levels: a Primary 1 warm-up, Primary 2 practice, and a Primary 2 challenge with word problems.',
    levels: [
      { name: 'Warm-up', hint: 'Primary 1 · tap the answer', d: 1, n: 10, marks: 1, mcq: true },
      { name: 'Practice', hint: 'Primary 2 · type the answer', d: 2, n: 10, marks: 1 },
      { name: 'Challenge', hint: 'Primary 2 · word problems', d: 3, n: 8, marks: 1 }
    ],
    stations: [
      { id: 'numbers', name: 'Numbers to 1000', tag: 'P1–P2', blurb: 'Counting, tens and ones, hundreds, odd and even, patterns', gen: numbers, icon: '🔢' },
      { id: 'addsub', name: 'Adding and taking away', tag: 'P1–P2', blurb: 'Within 20, within 100, then 3-digit numbers', gen: addsub, icon: '➕' },
      { id: 'muldiv', name: 'Times and sharing', tag: 'P1–P2', blurb: 'Groups, then the 2, 3, 4, 5 and 10 times tables', gen: muldiv, icon: '✖️' },
      { id: 'frac', name: 'Fractions', tag: 'P2', blurb: 'Parts of a whole, comparing, adding and taking away', gen: fractions, icon: '🍕' },
      { id: 'money', name: 'Money', tag: 'P1–P2', blurb: 'Coins and notes, dollars and cents', gen: moneyQ, icon: '💰' },
      { id: 'measure', name: 'Length, mass and volume', tag: 'P1–P2', blurb: 'cm and m, g and kg, litres', gen: measure, icon: '📏' },
      { id: 'time', name: 'Time', tag: 'P1–P2', blurb: 'Clocks, am and pm, hours and minutes', gen: time, icon: '⏰' },
      { id: 'shapes', name: 'Shapes and patterns', tag: 'P1–P2', blurb: 'Flat shapes, solid shapes, what comes next', gen: shapes, icon: '🔷' },
      { id: 'graphs', name: 'Picture graphs', tag: 'P1–P2', blurb: 'Reading graphs, then graphs where one picture stands for more', gen: graphs, icon: '📊' }
    ]
  };
  window.KQ_MATH.stations.forEach(st => { const g = st.gen; st.gen = d => fillWrong(g(d)); });
})();
