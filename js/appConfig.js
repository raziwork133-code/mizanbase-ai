/* appConfig.js: single source of truth for version, flags, plans and coupons.
   Classic script on purpose: loaded by index.html AND by the service worker (importScripts). */
(self.MB_CONFIG = {
  VERSION: '1.0.0',                                   // bump on every release (see README)
  BRAND: { web: 'MizanBase.ai', app: 'MizanBase' },    // app name is used when installed as PWA
  DAILY_CREDITS: 10,                                  // free credits per day (resets at local midnight)
  MAX_TRIALS: 2,                                      // free Pro-tool runs for non-Pro users
  API: '/api/mizan-ai',
  VERSION_URL: '/version.json',
  FLAGS: { voice: true, cloudAI: true, coupons: true, updateChecker: true },   // switch features on/off
  PLANS: [
    { id: 'starter', name: 'Starter', price: 5, credits: 50, pro: false },
    { id: 'pro', name: 'Pro', price: 15, credits: 500, pro: true }
  ],
  // type 'pct' = percent off, 'flat' = dollars off; optional `plans` limits eligibility
  COUPONS: {
    MIZAN20: { type: 'pct', v: 20 },
    LAUNCH50: { type: 'pct', v: 50 },
    PRO10: { type: 'flat', v: 10, plans: ['pro'] }
  },
  RELEASES: [   // newest first; shown in "What's New"
    { v: '1.0.0', notes: ['50 categories in 8 groups', 'English, Urdu (RTL) and Roman Urdu', 'Smart search with voice and MizanAI', 'Daily credits, Pro trials, plans and coupons', 'Installable PWA with offline shell'] }
  ]
});
