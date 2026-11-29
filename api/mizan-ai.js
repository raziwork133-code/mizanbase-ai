/** Vercel serverless function: POST /api/mizan-ai
 *  Env vars: ANTHROPIC_API_KEY (required), MIZAN_MODEL (optional). The key never reaches the browser.
 *  mode "intent": short assistant reply for search/voice. mode "tool": runs the selected tool. */
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return res.status(503).json({ error: 'AI not configured' });
  const { mode = 'tool', tool = '', input = '', query = '', lang = 'en' } = req.body || {};
  const L = { en: 'English', ur: 'Urdu script', roman: 'Roman Urdu (Urdu in Latin letters)' }[lang] || 'English';
  const system = mode === 'intent'
    ? `You are MizanAI, the assistant of MizanBase, a directory of 50 AI and digital tool categories. Users write in English, Urdu or Roman Urdu. Reply in ${L} in at most 2 short sentences: name the best matching tool category and the next step.`
    : `You are the "${String(tool).slice(0, 60)}" tool inside MizanBase. Do the user's task directly and concisely. Reply in ${L}.`;
  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'x-api-key': key, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
      body: JSON.stringify({ model: process.env.MIZAN_MODEL || 'claude-haiku-5-5', max_tokens: 700, system,
        messages: [{ role: 'user', content: String(mode === 'intent' ? query : input).slice(0, 2000) }] })
    });
    const d = await r.json();
    if (!r.ok) return res.status(502).json({ error: d.error?.message || 'Upstream error' });
    res.json({ reply: (d.content || []).map(b => b.text || '').join('').trim() });
  } catch { res.status(502).json({ error: 'Upstream unreachable' }); }
};
