/* app.js: UI controller. Data: data.js · Text: i18n.js · Matching: search.js · Config/version: appConfig.js */
import { GROUPS, CATS, TOOLS } from './data.js';
import { T, LANGS } from './i18n.js';
import { search } from './search.js';

const CFG = window.MB_CONFIG, KEY = 'mb:state', $ = s => document.querySelector(s), dlg = $('#dlg');
const today = () => new Date().toLocaleDateString('en-CA');           // YYYY-MM-DD, local time
let saved = {}; try { saved = JSON.parse(localStorage[KEY] || '{}'); } catch {}
const S = { lang: 'en', group: 'all', trials: 0, plan: '', coupon: '', day: '', left: CFG.DAILY_CREDITS, ...saved };
const save = () => { try { localStorage[KEY] = JSON.stringify(S); } catch {} };
const plan = () => CFG.PLANS.find(p => p.id === S.plan);
const isPro = () => !!plan()?.pro;
const daily = () => plan()?.credits ?? CFG.DAILY_CREDITS;
const t = k => T[S.lang][k] ?? T.en[k];
const esc = s => String(s).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
const brand = () => (standalone ? CFG.BRAND.app : CFG.BRAND.web);     // MizanBase (app) vs MizanBase.ai (web)
let latest = null, tt;

function toast(m) { const e = $('#toast'); e.textContent = m; e.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => e.classList.remove('on'), 2800); }

/** Daily credit reset: runs on load, every minute and when the tab regains focus. */
function tick() { if (S.day !== today()) { S.day = today(); S.left = daily(); save(); paint(); } }

/* ---------- rendering ---------- */
function applyLang() {
  const L = LANGS[S.lang], h = document.documentElement;
  h.lang = S.lang === 'roman' ? 'ur-Latn' : S.lang; h.dir = L.dir;   // RTL only for Urdu script
  document.title = brand(); $('#brand').textContent = brand();
  document.querySelectorAll('[data-i18n]').forEach(e => (e.textContent = t(e.dataset.i18n)));
  document.querySelectorAll('[data-i18n-ph]').forEach(e => (e.placeholder = t(e.dataset.i18nPh)));
  $('#lang').value = S.lang; paint(); draw();
}
function paint() {
  $('#cr').textContent = `⚡ ${t('credits')}: ${S.left}/${daily()}`;
  $('#tr').textContent = isPro() ? `★ ${plan().name}` : `✦ ${t('trials')}: ${Math.max(0, CFG.MAX_TRIALS - S.trials)}`;
  $('#ver').textContent = 'v' + CFG.VERSION;
}
const card = c => `<article class="card"><h3>${esc(c.name[S.lang])}<span class="n">${c.tools.length} ${t('tools')}</span></h3>${c.tools.map(x =>
  `<button class="tool" data-act="tool" data-id="${x.id}"><span>${esc(x.name)}</span>${x.pro ? `<em class="pro">${t('pro')}</em>` : ''}</button>`).join('')}</article>`;
function draw() {
  $('#chips').innerHTML = [['all', t('all')], ...GROUPS.map(g => [g.id, g.name[S.lang]])]
    .map(([id, n]) => `<button class="chip${S.group === id ? ' on' : ''}" data-act="grp" data-id="${id}">${esc(n)}</button>`).join('');
  const hits = search($('#q').value);                                 // null when the box is empty
  let list = hits ? hits.map(h => h.cat) : CATS;
  if (S.group !== 'all') list = list.filter(c => c.group === S.group);
  $('#grid').innerHTML = list.length ? list.map(card).join('') : `<p class="none">${t('none')}</p>`;
}
function modal(html) { dlg.innerHTML = html + '<button class="x" data-act="x" aria-label="Close">×</button>'; if (!dlg.open) dlg.showModal(); }

/* ---------- cloud AI + voice ---------- */
/** POST to the serverless endpoint. Returns reply text, or null when offline / not configured. */
async function ai(body) {
  if (!CFG.FLAGS.cloudAI) return null;
  try {
    const r = await fetch(CFG.API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    return r.ok ? (await r.json()).reply || null : null;
  } catch { return null; }
}
async function assist(q) {
  if (!q) return;
  const a = await ai({ mode: 'intent', query: q, lang: S.lang });
  const s = $('#say'); s.hidden = !a; if (a) s.textContent = '🤖 ' + a;
}
function voice() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return toast(t('novoice'));
  const r = new SR(), mic = $('#mic');
  r.lang = LANGS[S.lang].speech; r.interimResults = false;
  r.onresult = e => { const q = e.results[0][0].transcript; $('#q').value = q; draw(); assist(q); };
  r.onend = r.onerror = () => mic.classList.remove('on');
  mic.classList.add('on'); toast(t('listen')); r.start();
}

/* ---------- tools, trials and credits ---------- */
const blocked = x => x.pro && !isPro() && S.trials >= CFG.MAX_TRIALS;   // Pro tool, no plan, trials used up
function openTool(id) {
  const x = TOOLS.get(id); tick();
  if (blocked(x)) return showPlans(t('trialsEnd'));
  modal(`<h2>${esc(x.name)} ${x.pro ? `<em class="pro">${t('pro')}</em>` : ''}</h2><p class="mut">${esc(x.cat.name[S.lang])}</p>
    <textarea id="in" rows="4" placeholder="${esc(t('inph'))}"></textarea>
    <button class="btn" data-act="run" data-id="${id}">${t('run')}</button><pre id="out" class="out" hidden></pre>`);
}
async function run(id, btn) {
  const x = TOOLS.get(id), input = $('#in').value.trim(); if (!input) return;
  tick();
  if (blocked(x)) return showPlans(t('trialsEnd'));
  if (S.left < 1) return showPlans(t('noCredits'));
  const o = $('#out'); o.hidden = false; o.textContent = '…'; btn.disabled = true;
  const reply = await ai({ mode: 'tool', tool: x.name, input, lang: S.lang });
  if (reply) { S.left--; if (x.pro && !isPro()) S.trials++; save(); paint(); }   // only successful runs cost a credit/trial
  o.textContent = reply || t('offline'); btn.disabled = false;
}

/* ---------- plans + coupons ---------- */
function price(p) {
  const c = CFG.FLAGS.coupons && CFG.COUPONS[S.coupon];
  if (!c || (c.plans && !c.plans.includes(p.id))) return p.price;
  return Math.max(0, c.type === 'pct' ? p.price * (1 - c.v / 100) : p.price - c.v);
}
function showPlans(msg = '') {
  modal(`<h2>${t('plans')}</h2>${msg ? `<p class="mut">${esc(msg)}</p>` : ''}<div class="plans">${CFG.PLANS.map(p => {
    const f = price(p);
    return `<div class="plan${S.plan === p.id ? ' cur' : ''}"><h3>${p.name}</h3>
      <p class="px">${f < p.price ? `<s>$${p.price}</s> ` : ''}$${f.toFixed(2)}<small>${t('mo')}</small></p>
      <ul><li>${p.credits} ${t('perDay')}</li><li>${t(p.pro ? 'proTools' : 'freeTools')}</li></ul>
      <button class="btn" data-act="buy" data-id="${p.id}">${t('activate')}</button></div>`;
  }).join('')}</div>${CFG.FLAGS.coupons ? `<div class="cpn"><input id="cp" placeholder="${esc(t('coupon'))}" value="${esc(S.coupon)}"><button class="btn" data-act="cpn">${t('apply')}</button></div>
    <p class="mut" id="cm">${CFG.COUPONS[S.coupon] ? '✓ ' + t('ok') : ''}</p>` : ''}`);
}

/* ---------- updates / version manager ---------- */
const cmp = (a, b) => { const x = a.split('.'), y = b.split('.'); for (let i = 0; i < 3; i++) { const d = (+x[i] || 0) - (+y[i] || 0); if (d) return d; } return 0; };
async function checkUpdate(manual) {
  try {
    const v = await (await fetch(`${CFG.VERSION_URL}?t=${Date.now()}`, { cache: 'no-store' })).json();
    if (cmp(v.version, CFG.VERSION) > 0) {
      latest = v; const u = $('#upd'); u.hidden = false;
      u.innerHTML = `${t('upd')}: v${esc(v.version)} <button class="btn" data-act="new">${t('new')}</button><button class="btn" data-act="upd">${t('updbtn')}</button>`;
    } else if (manual) toast(t('latest'));
  } catch {}
}
async function applyUpdate() {             // drop old service worker + caches, then reload fresh files
  for (const r of (await navigator.serviceWorker?.getRegistrations()) || []) await r.unregister();
  for (const k of await caches.keys()) await caches.delete(k);
  location.reload();
}
function showNew() {
  const rel = [...(latest ? [{ v: latest.version, notes: latest.notes || [] }] : []), ...CFG.RELEASES];
  modal(`<h2>${t('new')}</h2>${rel.map(r => `<h4>v${esc(r.v)}</h4><ul>${r.notes.map(n => `<li>${esc(n)}</li>`).join('')}</ul>`).join('')}
    <button class="btn" data-act="chk">${t('check')}</button>${latest ? `<button class="btn" data-act="upd">${t('updbtn')}</button>` : ''}`);
}

/* ---------- events (one delegated handler: add an action = add a line) ---------- */
const ACT = {
  grp: id => { S.group = id; save(); draw(); },
  tool: openTool, run, plans: () => showPlans(), new: showNew, chk: () => checkUpdate(true), upd: applyUpdate, x: () => dlg.close(),
  cpn: () => {
    const c = $('#cp').value.trim().toUpperCase();
    if (c && !CFG.COUPONS[c]) return ($('#cm').textContent = '✗ ' + t('bad'));
    S.coupon = c; save(); showPlans();
  },
  buy: id => {   // DEMO activation (client-side). In production, start a Stripe/Paddle checkout and verify server-side.
    const p = CFG.PLANS.find(x => x.id === id); S.plan = p.id; S.left = p.credits; save(); paint(); dlg.close(); toast('✓ ' + p.name);
  }
};
document.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (b) ACT[b.dataset.act]?.(b.dataset.id, b); });
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
$('#q').addEventListener('input', draw);
$('#q').addEventListener('keydown', e => { if (e.key === 'Enter') assist(e.target.value.trim()); });
$('#mic').addEventListener('click', voice);
$('#mic').hidden = !CFG.FLAGS.voice;
$('#theme').addEventListener('click', () => { const d = document.documentElement; d.dataset.theme = S.theme = d.dataset.theme === 'dark' ? 'light' : 'dark'; save(); });
$('#lang').innerHTML = Object.entries(LANGS).map(([k, v]) => `<option value="${k}">${v.label}</option>`).join('');
$('#lang').addEventListener('change', e => { S.lang = e.target.value; save(); applyLang(); });

/* ---------- boot ---------- */
tick(); applyLang();
setInterval(tick, 60000); document.addEventListener('visibilitychange', tick);
if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
if (CFG.FLAGS.updateChecker) { checkUpdate(); setInterval(checkUpdate, 30 * 60000); }
