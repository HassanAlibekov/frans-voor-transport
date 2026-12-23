{
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const MIN = 6e4, DAY = 864e5;

/* ---------- gegevens ---------- */
const CATS = [];
const read = raw => {
  const out = []; let c = 0;
  for (const l of raw.trim().split('\n')) {
    if (l[0] === '#') { const n = l.slice(2); c = CATS.indexOf(n); if (c < 0) c = CATS.push(n) - 1; continue; }
    const [f, n] = l.split('|'); out.push({ f, n, c, i: out.length });
  }
  return out;
};
const DECK = { w: read(WORDS_RAW), s: read(SENTENCES_RAW) };
// Nieuwe kaarten komen afwisselend uit elk thema.
const mixOrder = d => { const seen = {}; return d.map(x => [seen[x.c] = (seen[x.c] ?? -1) + 1, x]).sort((a, b) => a[0] - b[0] || a[1].c - b[1].c).map(x => x[1]); };
const ORDER = { w: mixOrder(DECK.w), s: mixOrder(DECK.s) };

/* ---------- opslag: per kaart [volgende keer, interval in dagen, factor, aantal keer, tijdstip] ---------- */
const cards = {}, days = {};
let set = { dir: 'f', cat: '', typ: true, limw: 20, lims: 10, tens: ['pres', 'pc', 'imp', 'fut'], dverb: '30', ts: 0 };
const shardOf = id => id[0] + Math.floor(parseInt(id.slice(1)) / 100);
const dirty = new Set();
let ref = null, synced = false, timer = 0, state = 'Voortgang wordt op dit toestel bewaard.';
const KEY = 'frans-transport:';
const dump = k => k === 'log' ? { days, set } : { c: Object.fromEntries(Object.entries(cards).filter(([id]) => shardOf(id) === k)) };
function merge(k, d) {               // geeft true terug als wij iets nieuwers hebben
  let ours = false;
  if (k === 'log') {
    for (const t in d.days || {}) { const o = days[t] ||= {}; for (const x in d.days[t]) o[x] = Math.max(o[x] || 0, d.days[t][x]); }
    if (d.set && d.set.ts > set.ts) { set = { ...set, ...d.set }; fillOpts(); }
    ours = JSON.stringify(dump(k)) !== JSON.stringify(d);
  } else {
    for (const id in d.c || {}) if (!cards[id] || d.c[id][4] > cards[id][4]) cards[id] = d.c[id];
    for (const id in cards) if (shardOf(id) === k && (!d.c?.[id] || cards[id][4] > d.c[id][4])) ours = true;
  }
  return ours;
}
function save(k) {
  dirty.add(k);
  try { localStorage.setItem(KEY + k, JSON.stringify(dump(k))); } catch {}
  clearTimeout(timer); timer = setTimeout(flush, 1500);
}
let busy = false;
async function flush() {
  if (!ref || !synced || busy) return;
  busy = true;
  try {
    for (const k of [...dirty]) { dirty.delete(k); try { await ref.doc(k).set({ json: JSON.stringify(dump(k)) }); } catch (e) { dirty.add(k); throw e; } }
    note('Voortgang is bewaard in je Claude-account en werkt op al je toestellen.');
  } catch { note('Bewaren in je account lukt nu niet. De voortgang staat wel op dit toestel.'); clearTimeout(timer); timer = setTimeout(flush, 30000); }
  busy = false;
}
const note = t => { state = t; $('sync').textContent = t; };
async function connect() {
  try {
    const user = await window.claude?.use('user'), db = await window.claude?.use('db');
    const id = user && await user.id();
    if (!db || !id) return;
    ref = db.collection('data/users/' + id);
    ref.onSnapshot(s => {
      if (s.metadata?.fromCache && !synced) return;
      const seen = new Set();
      for (const d of s.docs) { seen.add(d.id); try { if (!merge(d.id, JSON.parse(d.data().json))) { if (!synced) dirty.delete(d.id); } else if (!synced) dirty.add(d.id); } catch {} }
      if (!synced) { synced = true; note('Voortgang is bewaard in je Claude-account en werkt op al je toestellen.'); if (!shown && !typedNow()) { cur = null; if (isStudy()) next(); } }
      counts(); if (view === 'voortgang') progress();
      if (dirty.size) flush();
    }, () => note('Geen verbinding met je account. De voortgang staat wel op dit toestel.'));
  } catch {}
}

/* ---------- planning ---------- */
const dayKey = (t = Date.now()) => { const d = new Date(t); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const inDays = n => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + n); return +d; };
const isNew = id => !cards[id]?.[3];
function grade(st, g) {               // 0 opnieuw, 1 moeilijk, 2 goed, 3 makkelijk
  const [, iv, ez, n] = st || [0, 0, 2.5, 0]; const T = Date.now();
  let i = iv, e = ez;
  if (iv < 1) {
    if (g < 2) return [T + (g ? 10 : 1) * MIN, 0, ez, n + 1, T];
    i = g === 2 ? 1 : 4;
  } else {
    if (!g) return [T + 10 * MIN, 0, Math.max(1.3, ez - .2), n + 1, T];
    e = Math.max(1.3, ez + [0, -.15, 0, .15][g]);
    i = Math.max(iv + 1, Math.round(iv * [0, 1.2, ez, ez * 1.3][g]));
  }
  i = Math.min(i, 365);
  return [inDays(i), i, e, n + 1, T];
}
const span = s => { if (s[1] < 1) return Math.round((s[0] - s[4]) / MIN) + ' min'; const d = s[1]; return d === 1 ? '1 dag' : d < 60 ? d + ' dagen' : Math.round(d / 30) + ' maanden'; };

let view = 'woorden', kind = 'w', cur = null, shown = false, typed = '', undo = null, extra = { w: 0, s: 0 }, last = '';
const isStudy = () => view === 'woorden' || view === 'zinnen';
const typedNow = () => $('ans')?.value;
const lim = () => (set['lim' + kind] || 0) + extra[kind];
const today = () => days[dayKey()] ||= {};
function pools() {
  const now = Date.now(), learn = [], due = [], fresh = [], later = [];
  const list = ORDER[kind].filter(x => set.cat === '' || CATS[x.c] === set.cat);
  const dirs = set.dir === 'm' ? ['f', 'n'] : [set.dir];
  for (let r = 0; r < dirs.length; r++) list.forEach((x, j) => {
    const id = kind + x.i + dirs[(r + j) % dirs.length], s = cards[id];
    if (isNew(id)) fresh.push(id); else if (s[0] <= now) (s[1] < 1 ? learn : due).push(id); else if (s[1] < 1) later.push(id);
  });
  const by = (a, b) => cards[a][0] - cards[b][0];
  return { learn: learn.sort(by), due: due.sort(by), later: later.sort(by), fresh, room: Math.max(0, Math.min(fresh.length, lim() - (today()['n' + kind] || 0))) };
}
function next() {
  const p = pools(), all = [...p.learn, ...p.due, ...(p.room ? p.fresh.slice(0, 2) : []), ...p.later];
  cur = all.find(id => id !== last) || all[0] || null;
  shown = false; typed = ''; draw(); 
}
const item = id => DECK[id[0]][parseInt(id.slice(1))];

/* ---------- antwoord nakijken ---------- */
const flat = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const norm = s => s.toLowerCase().normalize('NFC').replace(/[’‘`]/g, "'").replace(/œ/g, 'oe').replace(/\([^)]*\)/g, ' ').replace(/[.,!?;:«»"“”-]/g, ' ').replace(/\s+/g, ' ').replace(/' /g, "'").trim();
const bare = s => s.replace(/^(le |la |les |l'|un |une |de |het |een )/, '');
function checkWord(inp, sol) {
  const a = norm(inp); if (!a) return null;
  const opts = sol.split(' / ').map(norm); if (opts.length > 1) opts.push(norm(sol.replace(/ \/ /g, ' ')));
  if (opts.includes(a) || a.split(/\s*\/\s*/).every(x => opts.includes(x))) return ['ok', 'Juist!'];
  if (opts.some(o => flat(o) === flat(a))) return ['ok', 'Bijna: let op de accenten.'];
  if (opts.some(o => flat(bare(o)) === flat(a))) return ['ok', 'Juist, maar leer ook het lidwoord mee.'];
  if (opts.some(o => flat(bare(o)) === flat(bare(a)))) return ['no', 'Juist woord, fout lidwoord.'];
  return ['no', 'Jij schreef: ' + esc(inp)];
}
function checkSentence(inp, sol) {
  const a = norm(inp); if (!a) return null; const b = norm(sol);
  if (a === b) return ['ok', 'Juist!'];
  if (flat(a) === flat(b)) return ['ok', 'Bijna: let op de accenten.'];
  const A = a.split(' '), B = b.split(' '), L = Array.from({ length: A.length + 1 }, () => Array(B.length + 1).fill(0));
  for (let i = A.length - 1; i >= 0; i--) for (let j = B.length - 1; j >= 0; j--) L[i][j] = A[i] === B[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  let i = 0, j = 0, h = [];
  while (i < A.length) if (j < B.length && A[i] === B[j]) { h.push(esc(A[i])); i++; j++; } else if (j < B.length && L[i][j + 1] >= L[i + 1][j]) j++; else h.push('<u>' + esc(A[i++]) + '</u>');
  return ['no', 'Jij schreef: ' + h.join(' ') + '<br>Onderstreept wijkt af. Een andere vertaling kan ook goed zijn, beoordeel zelf.'];
}

/* ---------- uitspraak ---------- */
const canSpeak = 'speechSynthesis' in window;
function say(t) {
  try {
    const u = new SpeechSynthesisUtterance(t.replace(/\([^)]*\)/g, '').trim()); u.lang = 'fr-FR'; u.rate = .9;
    const v = speechSynthesis.getVoices().find(v => /^fr/i.test(v.lang)); if (v) u.voice = v;
    speechSynthesis.cancel(); speechSynthesis.speak(u);
  } catch {}
}
const snd = t => canSpeak ? `<button class="snd" data-say="${esc(t)}">Luister</button>` : '';
document.addEventListener('click', e => { const b = e.target.closest('[data-say]'); if (b) say(b.dataset.say); });

/* ---------- kaartje tekenen ---------- */
function counts() {
  if (!isStudy()) return;
  const p = pools();
  $('counts').innerHTML = `<span><b>${p.room}</b> nieuw</span><span><b>${p.learn.length + p.later.length}</b> aan het leren</span><span><b>${p.due.length}</b> te herhalen</span><span><b>${today()['r' + kind] || 0}</b> vandaag beoordeeld</span>`;
  $('undo').disabled = !undo;
}
function draw() {
  counts();
  const C = $('card'), A = $('acts');
  if (!cur) {
    const p = pools(), more = p.fresh.length;
    C.innerHTML = `<div class="q zin">Klaar voor vandaag</div><p>${more ? 'Alle geplande kaartjes zijn gedaan. Morgen komen er nieuwe bij.' : 'Je hebt alle kaartjes in dit thema gezien. Ze komen terug wanneer het tijd is om te herhalen.'}</p>`;
    A.innerHTML = more ? '<button class="full" id="more">Nog 10 nieuwe kaartjes</button>' : '';
    if (more) $('more').onclick = () => { extra[kind] = (today()['n' + kind] || 0) + 10 - set['lim' + kind]; next(); };
    return;
  }
  const x = item(cur), fr = cur.endsWith('f'), Q = fr ? x.f : x.n, S = fr ? x.n : x.f, z = kind === 's' ? ' zin' : '';
  const head = `<div class="lang">${esc(CATS[x.c])}. ${fr ? 'Vertaal naar het Nederlands' : 'Vertaal naar het Frans'}</div><div class="q${z}" lang="${fr ? 'fr' : 'nl'}">${esc(Q)}</div>`;
  if (!shown) {
    C.innerHTML = head + (fr ? snd(x.f) : '') + (set.typ ? `<input id="ans" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" lang="${fr ? 'nl' : 'fr'}" placeholder="Jouw vertaling" aria-label="Jouw vertaling">` : '');
    A.innerHTML = '<button class="full" id="show">Toon antwoord</button>';
    $('show').onclick = reveal;
    const i = $('ans');
    if (i) { i.value = typed; i.oninput = () => { typed = i.value; snap(); }; if (matchMedia('(hover:hover)').matches) i.focus({ preventScroll: true }); }
  } else {
    const r = (kind === 's' ? checkSentence : checkWord)(typed, S);
    C.innerHTML = head + `<div class="a"><div class="q${z}" lang="${fr ? 'nl' : 'fr'}">${esc(S)}</div>${r ? `<p class="fb ${r[0]}">${r[1]}</p>` : ''}</div>` + snd(x.f);
    A.innerHTML = ['Opnieuw', 'Moeilijk', 'Goed', 'Makkelijk'].map((n, g) => `<button data-g="${g}" class="${g ? '' : 'again'}">${n}<small>${span(grade(cards[cur], g))}</small></button>`).join('');
    A.querySelectorAll('button').forEach(b => b.onclick = () => rate(+b.dataset.g));
  }
  snap();
}
function reveal() { if (!cur || shown) return; typed = $('ans')?.value || ''; shown = true; draw(); }
function rate(g) {
  const id = cur, t = today(), n = isNew(id);
  undo = { id, st: cards[id], n, kind, day: dayKey() };
  cards[id] = grade(cards[id], g);
  t['r' + kind] = (t['r' + kind] || 0) + 1; if (n) t['n' + kind] = (t['n' + kind] || 0) + 1;
  save(shardOf(id)); save('log'); last = id; next();
}
$('undo').onclick = () => {
  if (!undo || undo.kind !== kind) return;
  const u = undo, t = days[u.day], now = Date.now(); undo = null;
  cards[u.id] = u.st ? [...u.st.slice(0, 4), now] : [0, 0, 2.5, 0, now];
  t['r' + kind]--; if (u.n) t['n' + kind]--;
  save(shardOf(u.id)); save('log'); cur = u.id; shown = false; typed = ''; last = ''; draw();
};
document.addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const inField = /INPUT|SELECT/.test(e.target.tagName), btn = e.target.tagName === 'BUTTON';
  if (isStudy() && cur) {
    if (!shown && ((e.key === 'Enter' && (e.target.id === 'ans' || !inField && !btn)) || (e.key === ' ' && !inField && !btn))) { e.preventDefault(); reveal(); }
    else if (shown && !inField && /^[1-4]$/.test(e.key)) { e.preventDefault(); rate(+e.key - 1); }
  } else if (view === 'vervoegingen' && mode === 'drill' && e.key === 'Enter' && (e.target.id === 'dans' || !inField && !btn)) { e.preventDefault(); drillStep(); }
});

/* ---------- vervoegingen ---------- */
let mode = 'see', verb = 'être', dq = null, dshown = false, dtyped = '', score = [0, 0], retry = [];
const find = i => VERBS.find(v => v.inf === i) || VERBS[0];
function verbList() {
  const q = flat(norm($('vq').value));
  const l = VERBS.filter(v => flat(norm(v.inf + ' ' + v.nl)).includes(q));
  $('vlist').innerHTML = l.map(v => `<button data-i="${esc(v.inf)}" aria-pressed="${v.inf === verb}">${esc(v.inf)}<small>${esc(v.nl)}</small></button>`).join('') || '<p style="padding:12px">Geen werkwoord gevonden.</p>';
}
function verbTable() {
  const v = find(verb), c = conjugate(v), g = [...new Set(TENSES.map(t => t[2]))];
  $('vtab').innerHTML = `<div class="vh"><h2 lang="fr">${esc(v.inf)}</h2>${snd(v.inf)}</div><p>${esc(v.nl)}. <span class="soft">Hulpwerkwoord: ${v.etre ? 'être' : 'avoir'}</span></p>` +
    (/^(monter|descendre|sortir|rentrer|retourner)$/.test(v.inf) ? '<p class="soft">Met een lijdend voorwerp krijgt dit werkwoord avoir: j’ai ' + esc(simple(v.inf, v.like).pp) + ' …</p>' : '') +
    g.map(G => `<h3 class="grp">${G}</h3><div class="tns">` + TENSES.filter(t => t[2] === G).map(([k, n, , u]) => `<div><h3 lang="fr">${n}</h3><p>${u}</p>${c[k].length ? c[k].map(([p, f]) => `<div><span${k === 'forms' ? ' style="min-width:142px"' : ''}>${esc(p)}</span><b lang="fr">${esc(f)}</b></div>`).join('') : '<div>Bestaat niet voor dit werkwoord.</div>'}</div>`).join('') + '</div>').join('');
}
$('vq').oninput = verbList;
$('vlist').onclick = e => { const b = e.target.closest('button'); if (!b) return; verb = b.dataset.i; $('vlist').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); verbTable(); if (innerWidth <= 700) $('vtab').scrollIntoView({ block: 'start' }); snap(); };
$('vmode').onclick = e => { const m = e.target.dataset.m; if (m) { mode = m; showMode(); } };
function showMode() {
  document.querySelectorAll('#vmode button').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === mode));
  $('see').hidden = mode !== 'see'; $('drill').hidden = mode !== 'drill';
  if (mode === 'see') { verbList(); verbTable(); } else { if (!dq) newDrill(); drawDrill(); }
  snap();
}
$('dverb').innerHTML = '<option value="30">De 30 belangrijkste werkwoorden</option><option value="100">De eerste 100 werkwoorden</option><option value="999">Alle ' + VERBS.length + ' werkwoorden</option>' + VERBS.map(v => `<option value="${esc(v.inf)}">Alleen ${esc(v.inf)} (${esc(v.nl)})</option>`).join('');
$('dten').innerHTML = TENSES.filter(t => t[0] !== 'forms').map(t => `<label><input type="checkbox" id="t-${t[0]}" value="${t[0]}"> ${t[1]}</label>`).join('');
$('dten').onchange = () => { set.tens = [...$('dten').querySelectorAll(':checked')].map(x => x.value); keep(); newDrill(); drawDrill(); };
$('dverb').onchange = () => { set.dverb = $('dverb').value; retry = []; keep(); newDrill(); drawDrill(); };
const pick = a => a[Math.floor(Math.random() * a.length)];
function newDrill() {
  dshown = false; dtyped = '';
  if (retry.length && retry[0].at <= score[1]) { dq = retry.shift().q; return; } // fouten komen na enkele vragen terug
  const pool = +set.dverb ? VERBS.slice(0, +set.dverb) : [find(set.dverb)], old = JSON.stringify(dq);
  dq = null;
  for (let i = 0; i < 60 && set.tens.length; i++) {
    const v = pick(pool), t = pick(set.tens), r = conjugate(v)[t]; if (!r?.length) continue;
    const q = { v: v.inf, t, n: Math.floor(Math.random() * r.length) }; dq = q; if (JSON.stringify(q) !== old) break;
  }
}
// "allé(e)(s)" mag met of zonder de vrouwelijke of meervoudsuitgang.
const variants = f => { let o = ['']; for (const p of f.split(/(\([^)]*\))/)) o = p[0] === '(' ? [...o, ...o.map(x => x + p.slice(1, -1))] : o.map(x => x + p); return o; };
function checkVerb(inp, [p, f]) {
  const a = norm(inp).replace(/^(que |qu')/, '').replace(/^(je |j'|tu |il |elle |on |ils |elles )/, ''); if (!a) return ['no', 'Geen antwoord ingevuld.'];
  const own = norm(inp), v = variants(f).map(norm), strip = s => s.replace(/^(nous|vous) /, '');
  const has = s => v.includes(s), S = [a, own, strip(a), strip(own.replace(/^(que )/, ''))];
  if (S.some(has)) return ['ok', 'Juist!'];
  if (S.some(s => v.some(x => flat(x) === flat(s)))) return ['no', 'Bijna: let op de accenten. Jij schreef: ' + esc(inp)];
  return ['no', 'Jij schreef: ' + esc(inp)];
}
function drawDrill() {
  const C = $('dcard'), A = $('dacts');
  if (!dq) { C.innerHTML = '<p>Kies hierboven minstens één tijd die voor dit werkwoord bestaat.</p>'; A.innerHTML = ''; return; }
  const v = find(dq.v), t = TENSES.find(x => x[0] === dq.t), r = conjugate(v)[dq.t][dq.n];
  const head = `<div class="lang">${esc(v.nl)}</div><div class="q zin" lang="fr">${esc(v.inf)}</div><div><b lang="fr">${t[1]}</b>, ${esc(r[0].replace("j'", 'je'))}</div>`;
  const pts = `<div class="lang">${score[0]} van ${score[1]} juist</div>`;
  if (!dshown) {
    C.innerHTML = head + `<input id="dans" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" lang="fr" placeholder="Typ de vervoeging" aria-label="Typ de vervoeging">` + pts;
    const i = $('dans'); i.value = dtyped; i.oninput = () => { dtyped = i.value; snap(); }; if (matchMedia('(hover:hover)').matches) i.focus({ preventScroll: true });
    A.innerHTML = '<button class="full">Nakijken</button>';
  } else {
    const k = checkVerb(dtyped, r), full = (r[0][0] === '(' ? '' : r[0] + (r[0].endsWith("'") ? '' : ' ')) + r[1];
    C.innerHTML = head + `<div class="a"><div class="q zin" lang="fr">${esc(full)}</div><p class="fb ${k[0]}">${k[1]}</p></div>` + snd(full.replace(/(il|ils)\/elles?/, '$1')) + pts;
    A.innerHTML = '<button class="full">Volgende</button>';
  }
  A.firstChild.onclick = drillStep; snap();
}
function drillStep() {
  if (!dq) return;
  if (dshown) newDrill();
  else { dtyped = $('dans').value; dshown = true; score[1]++; if (checkVerb(dtyped, conjugate(find(dq.v))[dq.t][dq.n])[0] === 'ok') score[0]++; else retry.push({ q: dq, at: score[1] + 3 }); }
  drawDrill();
}

/* ---------- woordenlijst en voortgang ---------- */
let shownRows = 100;
const best = x => Math.max(...['f', 'n'].map(d => isNew('w' + x.i + d) ? -1 : cards['w' + x.i + d][1]));
function list() {
  const q = flat(norm($('lq').value)), c = $('lcat').value;
  const l = DECK.w.filter(x => (c === '' || CATS[x.c] === c) && flat(norm(x.f + ' ' + x.n)).includes(q));
  $('lcount').textContent = l.length === 1 ? '1 woord' : l.length + ' woorden';
  $('lrows').innerHTML = l.slice(0, shownRows).map(x => { const b = best(x); return `<tr><td lang="fr">${esc(x.f)}</td><td>${esc(x.n)}</td><td class="soft">${b < 0 ? 'nieuw' : b < 7 ? 'bezig' : 'gekend'}</td></tr>`; }).join('');
  $('lmore').hidden = l.length <= shownRows;
}
$('lq').oninput = $('lcat').onchange = () => { shownRows = 100; list(); };
$('lmore').onclick = () => { shownRows += 200; list(); };
function progress() {
  const known = DECK.w.filter(x => best(x) >= 7), busyW = DECK.w.filter(x => best(x) >= 0).length;
  const act = k => (days[k]?.rw || 0) + (days[k]?.rs || 0);
  let st = 0; const d = new Date(); d.setHours(12); if (!act(dayKey(d))) d.setDate(d.getDate() - 1); while (act(dayKey(d))) { st++; d.setDate(d.getDate() - 1); }
  const sen = DECK.s.filter(x => !isNew('s' + x.i + 'f') || !isNew('s' + x.i + 'n')).length;
  $('big').innerHTML = [[known.length, 'woorden gekend'], [busyW, 'van 1000 woorden gezien'], [sen, 'van 400 zinnen gezien'], [act(dayKey()), 'kaartjes vandaag'], [st, st === 1 ? 'dag op rij' : 'dagen op rij']].map(([n, t]) => `<div><b>${n}</b>${t}</div>`).join('');
  $('bars').innerHTML = CATS.map((c, i) => { const n = known.filter(x => x.c === i).length; return `<div class="bar"><span>${esc(c)}</span><span class="soft">${n} van 40</span><i style="--w:${n / .4}%"></i></div>`; }).join('');
  $('sync').textContent = state;
}
let sure = false;
$('reset').onclick = () => {
  if (!sure) { sure = true; $('reset').textContent = 'Zeker? Klik nogmaals om alles te wissen'; setTimeout(() => { sure = false; $('reset').textContent = 'Alle voortgang wissen'; }, 5000); return; }
  const now = Date.now(); for (const id in cards) { cards[id] = [0, 0, 2.5, 0, now]; save(shardOf(id)); }
  undo = null; cur = null; sure = false; $('reset').textContent = 'Voortgang is gewist'; progress();
};

/* ---------- instellingen en navigatie ---------- */
const keep = () => { set.ts = Date.now(); save('log'); };
const catOpts = '<option value="">Alle thema’s</option>' + CATS.map(c => `<option>${esc(c)}</option>`).join('');
$('cat').innerHTML = $('lcat').innerHTML = catOpts;
function fillOpts() {
  $('dir').value = set.dir; $('cat').value = set.cat; $('typ').checked = set.typ; $('lim').value = set['lim' + kind];
  $('dverb').value = set.dverb; $('dten').querySelectorAll('input').forEach(x => x.checked = set.tens.includes(x.value));
}
for (const k of ['dir', 'cat']) $(k).onchange = () => { set[k] = $(k).value; keep(); last = ''; next(); };
$('typ').onchange = () => { set.typ = $('typ').checked; keep(); if (!shown) draw(); };
$('lim').onchange = () => { set['lim' + kind] = Math.max(0, Math.min(200, Math.round(+$('lim').value || 0))); extra[kind] = 0; $('lim').value = set['lim' + kind]; keep(); next(); };
function go(v, restore) {
  view = v; const k = v === 'zinnen' ? 's' : 'w';
  document.querySelectorAll('#nav button').forEach(b => b.dataset.v === v ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
  $('study').hidden = !isStudy(); $('verbs').hidden = v !== 'vervoegingen'; $('list').hidden = v !== 'lijst'; $('prog').hidden = v !== 'voortgang';
  if (isStudy()) { if (k !== kind) { kind = k; cur = null; undo = null; last = ''; } fillOpts(); if (restore && cur) draw(); else next(); }
  if (v === 'vervoegingen') { fillOpts(); showMode(); }
  if (v === 'lijst') list(); if (v === 'voortgang') progress();
}
const names = [...document.querySelectorAll('#nav button')].map(b => b.dataset.v);
$('nav').onclick = e => { const v = e.target.dataset.v; if (!v) return; if (location.hash.slice(1) === v) go(v); else location.hash = v; };
addEventListener('hashchange', () => { const v = location.hash.slice(1); if (names.includes(v)) go(v); });
const snap = () => window.claude?.hot?.snapshot(() => ({ view, cur, shown, typed, mode, verb, dq, dshown, dtyped, score }));
function start(d = {}) {
  // eerst wat al op dit toestel staat, daarna het account
  try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith(KEY)) { merge(k.slice(KEY.length), JSON.parse(localStorage.getItem(k))); dirty.add(k.slice(KEY.length)); } } } catch {}
  const h = location.hash.slice(1), v = names.includes(h) ? h : names.includes(d.view) ? d.view : 'woorden';
  if (d.verb) { verb = d.verb; mode = d.mode; dq = d.dq; dshown = d.dshown; dtyped = d.dtyped; score = d.score; }
  if (d.cur && item(d.cur)) { cur = d.cur; kind = cur[0]; shown = d.shown; typed = d.typed; }
  go(v, true); connect();
}
if (window.claude?.hot?.ready) window.claude.hot.ready(start); else start(window.claude?.hot?.data ?? {});
}
