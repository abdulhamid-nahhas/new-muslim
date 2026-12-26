// Prayer times and Qibla. The astronomy is done by the adhan library (window.adhan).
import { CITIES } from './cities.js';
const A = window.adhan;
export const PRAYERS = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
export const METHODS = {
  UmmAlQura: { ar: 'أم القرى', en: 'Umm al-Qura', ur: 'ام القریٰ', bn: 'উম্মুল কুরা' },
  MuslimWorldLeague: {
    ar: 'رابطة العالم الإسلامي',
    en: 'Muslim World League',
    ur: 'رابطہ عالمِ اسلامی',
    bn: 'মুসলিম ওয়ার্ল্ড লীগ',
  },
  Egyptian: { ar: 'الهيئة المصرية', en: 'Egyptian Authority', ur: 'مصری ادارہ', bn: 'মিশরীয় কর্তৃপক্ষ' },
  Karachi: { ar: 'جامعة كراتشي', en: 'Karachi', ur: 'جامعہ کراچی', bn: 'করাচি বিশ্ববিদ্যালয়' },
  Turkey: { ar: 'رئاسة الشؤون الدينية، تركيا', en: 'Diyanet, Türkiye', ur: 'دیانت، ترکی', bn: 'দিয়ানেত, তুরস্ক' },
  NorthAmerica: {
    ar: 'أمريكا الشمالية (ISNA)',
    en: 'North America (ISNA)',
    ur: 'شمالی امریکہ (ISNA)',
    bn: 'উত্তর আমেরিকা (ISNA)',
  },
  Dubai: { ar: 'دبي', en: 'Dubai', ur: 'دبئی', bn: 'দুবাই' },
  Qatar: { ar: 'قطر', en: 'Qatar', ur: 'قطر', bn: 'কাতার' },
  Kuwait: { ar: 'الكويت', en: 'Kuwait', ur: 'کویت', bn: 'কুয়েত' },
  Singapore: { ar: 'سنغافورة', en: 'Singapore', ur: 'سنگاپور', bn: 'সিঙ্গাপুর' },
};
const rad = x => (x * Math.PI) / 180;
const dist = (a, b) => {
  const h =
    Math.sin(rad(b.lat - a.lat) / 2) ** 2 +
    Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(rad(b.lon - a.lon) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
};
const nearest = p => CITIES.reduce((m, x) => (dist(p, x) < dist(p, m) ? x : m));
// The place in use: the device's position when it was allowed, otherwise the chosen city.
export function place(S) {
  if (S.city === 'loc' && S.loc)
    return { id: 'loc', name: null, lat: S.loc.lat, lon: S.loc.lon, tz: S.loc.tz, method: nearest(S.loc).method };
  return CITIES.find(x => x.id === S.city) || CITIES[0];
}
export function dayIn(tz, now = new Date(), add = 0) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-u-ca-gregory-nu-latn', {
      timeZone: tz,
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
    })
      .formatToParts(now)
      .map(x => [x.type, +x.value]),
  );
  return new Date(p.year, p.month - 1, p.day + add);
}
const isRamadan = d =>
  +new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { month: 'numeric' })
    .formatToParts(d)
    .find(x => x.type === 'month').value === 9;
export function timesOn(S, date) {
  const p = place(S),
    m = S.method === 'auto' ? p.method : S.method,
    co = new A.Coordinates(p.lat, p.lon),
    q = A.CalculationMethod[m]();
  q.madhab = S.asr === 'hanafi' ? A.Madhab.Hanafi : A.Madhab.Shafi;
  q.highLatitudeRule = A.HighLatitudeRule.recommended(co);
  // Where the sun does not rise or set on this day, the times of the nearest latitude where it does.
  q.polarCircleResolution = A.PolarCircleResolution.AqrabBalad;
  // Umm al-Qura sets Isha two hours after Maghrib in Ramadan instead of ninety minutes.
  if (m === 'UmmAlQura' && isRamadan(new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12)))
    q.adjustments.isha = 30;
  const x = new A.PrayerTimes(co, date, q);
  return { fajr: x.fajr, sunrise: x.sunrise, dhuhr: x.dhuhr, asr: x.asr, maghrib: x.maghrib, isha: x.isha };
}
export function next(S, now = new Date()) {
  const tz = place(S).tz;
  // Yesterday comes first: in summer in the north its Isha may be after midnight.
  for (const add of [-1, 0, 1]) {
    const day = timesOn(S, dayIn(tz, now, add));
    for (const k of PRAYERS) if (day[k] > now) return { key: k, at: day[k] };
  }
}
export const qibla = S => {
  const p = place(S);
  return A.Qibla(new A.Coordinates(p.lat, p.lon));
};
