/* search.js: smart multilingual matching (English / Urdu script / Roman Urdu / mixed).
   Pipeline: normalize + phonetic fold -> drop filler words -> expand Roman/Urdu aliases to English
   concepts -> substring match (strong) or 1-typo match (weak) over category, group and tool names. */
import { CATS, GROUPS } from './data.js';

export const norm = s => String(s).toLowerCase()
  .replace(/[\u064B-\u065F\u0670\u200C\u200D\u0640]/g, '')            // Urdu diacritics, joiners, tatweel
  .replace(/[يى]/g, 'ی').replace(/ك/g, 'ک').replace(/ۂ/g, 'ہ').replace(/ھ/g, '')
  .replace(/[^a-z0-9\u0600-\u06FF\s]/g, ' ')
  .replace(/(.)\1+/g, '$1')                                           // aa -> a, ee -> e, ll -> l
  .replace(/[ei]/g, 'i').replace(/[ou]/g, 'u').replace(/w/g, 'v').replace(/ph/g, 'f')   // spelling variants
  .replace(/\s+/g, ' ').trim();

// English concept -> Roman Urdu / Urdu aliases. Extend freely; keys and aliases are normalized on load.
const SYN = {
  write: 'likh likhna likhai tehrir tehreer تحریر لکھ لکھنا', translat: 'tarjuma tarjama ترجمہ', summar: 'khulasa خلاصہ',
  resume: 'cv biodata ریزیومے', image: 'tasveer tasvir photo pic تصویر', video: 'vidiyo ویڈیو', audio: 'awaz آواز آڈیو',
  pdf: 'پی ڈی ایف', budget: 'bajat بجٹ', tax: 'ٹیکس', zakat: 'zakaat زکوٰۃ', calculat: 'hisab hisaab کیلکولیٹر حساب',
  invoice: 'bill bil بل انوائس', legal: 'qanoon qanooni قانون قانونی', study: 'parhai parhna taleem پڑھائی تعلیم',
  quiz: 'mcq imtihan exam امتحان', health: 'sehat صحت', recipe: 'khana ترکیب کھانا', travel: 'safar سفر',
  shop: 'khareed khareedari خریداری', code: 'coding programming کوڈ', data: 'ڈیٹا', email: 'imail خط khat',
  social: 'insta instagram facebook tiktok سوشل', security: 'password hifazat محفوظ', currency: 'rate dollar rupee کرنسی',
  make: 'bana banao banana bnao بنائیں بناؤ بنانا', convert: 'badal tabdeel تبدیل'
};
const WEAK = new Set(['make', 'convert'].map(norm));   // generic intents rank lower than topic words
const ALIAS = new Map();
for (const [stem, list] of Object.entries(SYN)) list.split(' ').forEach(a => ALIAS.set(norm(a), norm(stem)));

const STOP = new Set(norm('mujhe mera meri mere hai hain ho ka ki ke ko se me mein aur for the to my a i want need please karo kar chahiye چاہیے مجھے میرا کا کی کے کو سے میں اور ہے ہیں').split(' '));

const forms = tok => {                          // the token itself + its English concept (exact or prefix alias)
  const f = [tok];
  let s = ALIAS.get(tok);
  if (!s && tok.length > 3) for (const [a, st] of ALIAS) if (a.startsWith(tok)) { s = st; break; }
  if (s) f.push(s);
  return f;
};
const near = (a, b) => {                        // edit distance <= 1
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0; while (i < a.length && a[i] === b[i]) i++;
  if (i === a.length && i === b.length) return true;
  return a.slice(i + 1) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i) || a.slice(i) === b.slice(i + 1);
};

const cache = new WeakMap();                    // one searchable string per category
const hayOf = c => cache.get(c) ?? (cache.set(c, norm([...Object.values(c.name), GROUPS.find(g => g.id === c.group).name.en, ...c.tools.map(t => t.name)].join(' '))), cache.get(c));

/** Returns null for an empty query, otherwise categories ranked by relevance. */
export function search(q) {
  const toks = norm(q).split(' ').filter(t => t && !STOP.has(t));
  if (!toks.length) return null;
  return CATS.map(cat => {
    const hay = hayOf(cat), words = hay.split(' ');
    let score = 0;
    for (const t of toks) for (const f of forms(t)) {
      if (hay.includes(f)) { score += WEAK.has(f) ? .5 : 2; break; }
      if (f.length > 3 && words.some(w => near(w, f))) { score += 1; break; }
    }
    return { cat, score };
  }).filter(h => h.score).sort((a, b) => b.score - a.score);
}
