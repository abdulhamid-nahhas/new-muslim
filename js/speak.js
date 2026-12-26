// Reads explanations aloud with the device's own voices. Verses, hadith texts in Arabic and adhkar are never read by it:
// callers pass only explanations and translations, as [{lang,text}].
const synth = globalThis.speechSynthesis,
  failed = new Set();
const good = v =>
  (/natural|premium|enhanced|siri|google/i.test(v.name) ? 2 : 0) + (/^(ar.SA|en.US|ur.PK|bn.BD)/i.test(v.lang) ? 1 : 0);
const voicesFor = l =>
  (synth?.getVoices() || [])
    .filter(v => v.lang.slice(0, 2).toLowerCase() === l && !failed.has(v.voiceURI))
    .sort((a, b) => good(b) - good(a));
export const canRead = parts => !!parts.length && parts.every(p => voicesFor(p.lang).length);
export const onVoices = f => {
  if (synth) synth.onvoiceschanged = f;
};
// Some voices fall silent after about fifteen seconds, so a long text goes out in parts of whole sentences.
const HONOUR = {
    ar: ' صلى الله عليه وسلم ',
    en: ' peace be upon him ',
    ur: ' صلی اللہ علیہ وسلم ',
    bn: ' সাল্লাল্লাহু আলাইহি ওয়া সাল্লাম ',
  },
  MAX = 180;
const pieces = ({ lang, text }) => {
  const out = [];
  for (const s of text
    .replace(/ﷺ/g, HONOUR[lang] || ' ')
    .replace(/[\[\]()«»“”"*]/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/([.!?؟۔।])\s/g, '$1\n')
    .split('\n')
    .flatMap(s => (s.length <= MAX ? [s] : s.match(/.{1,180}(?:\s|$)|.{1,180}/g)))) {
    if (out.length && (out.at(-1) + s).length < MAX) out[out.length - 1] += ' ' + s;
    else out.push(s);
  }
  return out.filter(s => /[\p{L}\p{N}]/u.test(s)).map(text => ({ lang, text: text.trim() }));
};
let run = 0,
  keep;
export function hush() {
  run++;
  synth?.cancel();
}
// done(false) means that no voice on this device could read the text.
export function read(parts, done) {
  hush();
  const me = run,
    Q = parts.flatMap(pieces);
  let i = 0,
    wait;
  const say = () => {
    if (me !== run) return;
    if (i === Q.length) return done(true);
    const v = voicesFor(Q[i].lang)[0];
    if (!v) return done(false);
    const u = (keep = new SpeechSynthesisUtterance(Q[i].text));
    let over = false;
    const end = ok => {
      if (over || me !== run) return;
      over = true;
      clearTimeout(wait);
      if (ok) i++;
      else {
        failed.add(v.voiceURI);
        synth.cancel();
      }
      setTimeout(say, ok ? 120 : 60);
    };
    u.voice = v;
    u.lang = v.lang;
    u.rate = 0.9;
    u.onstart = () => clearTimeout(wait);
    u.onend = () => end(true);
    u.onerror = () => end(false);
    wait = setTimeout(() => end(false), 6000);
    synth.speak(u);
  };
  say();
}
addEventListener('pagehide', hush);
