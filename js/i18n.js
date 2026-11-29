/* i18n.js: UI text + language metadata. To add a language: add a LANGS entry and a T block. */
export const LANGS = {
  en: { dir: 'ltr', speech: 'en-US', label: 'English' },
  ur: { dir: 'rtl', speech: 'ur-PK', label: 'اردو' },
  roman: { dir: 'ltr', speech: 'en-IN', label: 'Roman Urdu' }   // Urdu in Latin letters, left-to-right
};

export const T = {
  en: {
    tag: '50 categories of AI & digital tools in one smart workspace', ph: 'Search tools… English, اردو, Roman Urdu',
    all: 'All', tools: 'tools', pro: 'PRO', credits: 'Credits', trials: 'Pro trials left', run: 'Run',
    inph: 'Describe what you need…', none: 'No matching tools. Try other words.',
    plans: 'Choose your plan', coupon: 'Coupon code', apply: 'Apply', activate: 'Activate', mo: '/mo',
    perDay: 'credits / day', proTools: 'All Pro tools', freeTools: 'Free tools only',
    ok: 'Coupon applied', bad: 'Invalid coupon',
    trialsEnd: 'Your free Pro trials are used up. Pick a plan to continue.',
    noCredits: 'Daily credits finished. Upgrade or come back tomorrow.',
    offline: 'MizanAI is unreachable right now (offline or not configured). Try again later.',
    novoice: 'Voice input is not supported in this browser.', listen: 'Listening…',
    upd: 'New version available', updbtn: 'Update App', new: "What's New", check: 'Check for updates', latest: 'You are on the latest version.'
  },
  ur: {
    tag: 'اے آئی اور ڈیجیٹل ٹولز کی 50 اقسام، ایک سمارٹ ورک اسپیس میں', ph: 'ٹولز تلاش کریں… English، اردو، Roman Urdu',
    all: 'سب', tools: 'ٹولز', pro: 'پرو', credits: 'کریڈٹس', trials: 'پرو ٹرائل باقی', run: 'چلائیں',
    inph: 'بتائیں آپ کو کیا چاہیے…', none: 'کوئی ٹول نہیں ملا۔ دوسرے الفاظ آزمائیں۔',
    plans: 'اپنا پلان منتخب کریں', coupon: 'کوپن کوڈ', apply: 'لگائیں', activate: 'فعال کریں', mo: '/ماہ',
    perDay: 'کریڈٹس روزانہ', proTools: 'تمام پرو ٹولز', freeTools: 'صرف مفت ٹولز',
    ok: 'کوپن لگ گیا', bad: 'غلط کوپن',
    trialsEnd: 'آپ کے مفت پرو ٹرائل ختم ہو گئے۔ جاری رکھنے کے لیے پلان چنیں۔',
    noCredits: 'آج کے کریڈٹس ختم ہو گئے۔ اپ گریڈ کریں یا کل آئیں۔',
    offline: 'MizanAI ابھی دستیاب نہیں (آف لائن یا سیٹ اپ نہیں)۔ بعد میں کوشش کریں۔',
    novoice: 'اس براؤزر میں وائس ان پٹ سپورٹ نہیں۔', listen: 'سن رہا ہوں…',
    upd: 'نیا ورژن دستیاب ہے', updbtn: 'ایپ اپڈیٹ کریں', new: 'نیا کیا ہے', check: 'اپڈیٹ چیک کریں', latest: 'آپ تازہ ترین ورژن پر ہیں۔'
  },
  roman: {
    tag: 'AI aur digital tools ki 50 categories, aik smart workspace mein', ph: 'Tools talash karein… English, اردو, Roman Urdu',
    all: 'Sab', tools: 'tools', pro: 'PRO', credits: 'Credits', trials: 'Pro trials baqi', run: 'Chalayein',
    inph: 'Batayein aap ko kya chahiye…', none: 'Koi tool nahi mila. Dusre alfaz try karein.',
    plans: 'Apna plan chunein', coupon: 'Coupon code', apply: 'Lagayein', activate: 'Activate karein', mo: '/mahina',
    perDay: 'credits rozana', proTools: 'Tamam Pro tools', freeTools: 'Sirf free tools',
    ok: 'Coupon lag gaya', bad: 'Ghalat coupon',
    trialsEnd: 'Aap ke free Pro trials khatam ho gaye. Jari rakhne ke liye plan chunein.',
    noCredits: 'Aaj ke credits khatam. Upgrade karein ya kal aayein.',
    offline: 'MizanAI abhi available nahi (offline ya setup nahi). Baad mein try karein.',
    novoice: 'Is browser mein voice input support nahi.', listen: 'Sun raha hoon…',
    upd: 'Naya version available hai', updbtn: 'App update karein', new: 'Naya kya hai', check: 'Update check karein', latest: 'Aap latest version par hain.'
  }
};
