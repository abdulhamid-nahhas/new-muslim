// Everything the person chooses stays on the device.
const KEY = 'new-muslim-1';
const base = {
  lang: null,
  sex: null,
  done: [],
  city: 'makkah',
  loc: null,
  method: 'auto',
  asr: 'standard',
  alerts: { fajr: 'sound', dhuhr: 'sound', asr: 'sound', maghrib: 'sound', isha: 'sound' },
  pre: 0,
  pause: false,
  neutral: false,
  size: 1,
  theme: 'light',
  style: 'soft',
  accent: 'orange',
  tone: 'stone',
  tints: {}, // the accent chosen for each of the other looks
  counts: {},
  cityOk: false,
  last: null,
  days: { n: 0, at: 0 },
};
const prefs = () => window.Capacitor?.Plugins?.Preferences;
export const S = { ...base };
const read = () => {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
};
export async function load() {
  let raw = read();
  // iOS may clear web storage when the device is short of space; the native copy survives that.
  if (!raw && prefs())
    try {
      raw = (await prefs().get({ key: KEY })).value;
    } catch {}
  if (raw)
    try {
      const x = JSON.parse(raw);
      // Earlier versions put Riyadh for everyone in the Saudi time zone, without asking. The default is Makkah until the person chooses.
      if (!('cityOk' in x)) x.city === 'riyadh' ? (x.city = 'makkah') : (x.cityOk = !!x.city);
      Object.assign(S, x);
    } catch {}
}
// Starts from what is stored, so a second tab left open cannot put back older choices.
export function save(p) {
  try {
    const x = JSON.parse(read());
    if (x && 'cityOk' in x) Object.assign(S, x);
  } catch {}
  Object.assign(S, p);
  const raw = JSON.stringify(S);
  try {
    localStorage.setItem(KEY, raw);
  } catch {}
  prefs()
    ?.set({ key: KEY, value: raw })
    .catch(() => {});
}
