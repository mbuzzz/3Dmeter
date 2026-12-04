// Vercel Serverless Function: proxy TTS ElevenLabs (suara Mbuz) untuk teks
// dinamis game MetroCraft 3D (bacaan soal & penjelasan jawaban).
// Butuh env var ELEVENLABS_API_KEY di project Vercel (Settings -> Environment
// Variables). Tanpa key, game otomatis jatuh ke suara browser (Web Speech).
// Suara: Mbuz (cloned, male young, aksen Jawa, id) — voice_id vXNpJDt26rrpctBNCcDk.
const VOICE_ID = 'vXNpJDt26rrpctBNCcDk';
const MODEL_ID = 'eleven_v4';

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method tidak diizinkan' });
  }
  const apiKey = process.env.ELEVENLABS_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: 'TTS belum dikonfigurasi (API key belum diset)' });
  }
  let text = '';
  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    text = (body.text || '').toString().trim();
  } catch (e) {
    text = '';
  }
  if (!text) return res.status(400).json({ error: 'Teks kosong' });
  if (text.length > 600) text = text.slice(0, 600);
  try {
    const r = await fetch('https://api.elevenlabs.io/v1/text-to-speech/' + VOICE_ID, {
      method: 'POST',
      headers: {
        'xi-api-key': apiKey,
        'Content-Type': 'application/json',
        'Accept': 'audio/mpeg'
      },
      body: JSON.stringify({
        text: text,
        model_id: MODEL_ID,
        output_format: 'mp3_44100_128',
        voice_settings: { stability: 0.5, similarity_boost: 0.75, style: 0.0, use_speaker_boost: true }
      })
    });
    if (!r.ok) {
      const msg = await r.text().catch(() => '');
      return res.status(502).json({ error: 'ElevenLabs gagal: ' + r.status + ' ' + msg.slice(0, 200) });
    }
    const buf = Buffer.from(await r.arrayBuffer());
    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Cache-Control', 'public, s-maxage=86400, max-age=86400');
    return res.status(200).send(buf);
  } catch (e) {
    return res.status(500).json({ error: 'Gagal memanggil ElevenLabs' });
  }
};
