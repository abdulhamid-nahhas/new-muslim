// Prayer times and Qibla. The astronomy is done by the adhan library (window.adhan).
const A = window.adhan;
export const PRAYERS = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
// id, Arabic, English, Urdu, Bengali, latitude, longitude, time zone, method
export const CITIES = [
  ['makkah', 'مكة المكرمة', 'Makkah', 'مکہ مکرمہ', 'মক্কা', 21.4225, 39.8262, 'Asia/Riyadh', 'UmmAlQura'],
  ['madinah', 'المدينة المنورة', 'Madinah', 'مدینہ منورہ', 'মদিনা', 24.4686, 39.6142, 'Asia/Riyadh', 'UmmAlQura'],
  ['riyadh', 'الرياض', 'Riyadh', 'ریاض', 'রিয়াদ', 24.7136, 46.6753, 'Asia/Riyadh', 'UmmAlQura'],
  ['jeddah', 'جدة', 'Jeddah', 'جدہ', 'জেদ্দা', 21.4858, 39.1925, 'Asia/Riyadh', 'UmmAlQura'],
  ['dammam', 'الدمام', 'Dammam', 'دمام', 'দাম্মাম', 26.4207, 50.0888, 'Asia/Riyadh', 'UmmAlQura'],
  ['abha', 'أبها', 'Abha', 'ابہا', 'আবহা', 18.2164, 42.5053, 'Asia/Riyadh', 'UmmAlQura'],
  ['tabuk', 'تبوك', 'Tabuk', 'تبوک', 'তাবুক', 28.3838, 36.555, 'Asia/Riyadh', 'UmmAlQura'],
  ['dubai', 'دبي', 'Dubai', 'دبئی', 'দুবাই', 25.2048, 55.2708, 'Asia/Dubai', 'Dubai'],
  ['abudhabi', 'أبوظبي', 'Abu Dhabi', 'ابوظبی', 'আবুধাবি', 24.4539, 54.3773, 'Asia/Dubai', 'Dubai'],
  ['doha', 'الدوحة', 'Doha', 'دوحہ', 'দোহা', 25.2854, 51.531, 'Asia/Qatar', 'Qatar'],
  ['kuwait', 'الكويت', 'Kuwait City', 'کویت سٹی', 'কুয়েত সিটি', 29.3759, 47.9774, 'Asia/Kuwait', 'Kuwait'],
  ['manama', 'المنامة', 'Manama', 'منامہ', 'মানামা', 26.2285, 50.586, 'Asia/Bahrain', 'UmmAlQura'],
  ['muscat', 'مسقط', 'Muscat', 'مسقط', 'মাস্কাট', 23.588, 58.3829, 'Asia/Muscat', 'MuslimWorldLeague'],
  ['sanaa', 'صنعاء', 'Sanaa', 'صنعاء', 'সানা', 15.3694, 44.191, 'Asia/Aden', 'UmmAlQura'],
  ['amman', 'عمّان', 'Amman', 'عمان (اردن)', 'আম্মান', 31.9454, 35.9284, 'Asia/Amman', 'MuslimWorldLeague'],
  [
    'jerusalem',
    'القدس',
    'Jerusalem',
    'یروشلم (القدس)',
    'জেরুজালেম (আল-কুদস)',
    31.7683,
    35.2137,
    'Asia/Hebron',
    'Egyptian',
  ],
  ['beirut', 'بيروت', 'Beirut', 'بیروت', 'বৈরুত', 33.8938, 35.5018, 'Asia/Beirut', 'Egyptian'],
  ['damascus', 'دمشق', 'Damascus', 'دمشق', 'দামেস্ক', 33.5138, 36.2765, 'Asia/Damascus', 'Egyptian'],
  ['baghdad', 'بغداد', 'Baghdad', 'بغداد', 'বাগদাদ', 33.3152, 44.3661, 'Asia/Baghdad', 'MuslimWorldLeague'],
  ['cairo', 'القاهرة', 'Cairo', 'قاہرہ', 'কায়রো', 30.0444, 31.2357, 'Africa/Cairo', 'Egyptian'],
  ['alexandria', 'الإسكندرية', 'Alexandria', 'اسکندریہ', 'আলেকজান্দ্রিয়া', 31.2001, 29.9187, 'Africa/Cairo', 'Egyptian'],
  ['khartoum', 'الخرطوم', 'Khartoum', 'خرطوم', 'খার্তুম', 15.5007, 32.5599, 'Africa/Khartoum', 'Egyptian'],
  ['tripoli', 'طرابلس', 'Tripoli', 'طرابلس', 'ত্রিপোলি', 32.8872, 13.1913, 'Africa/Tripoli', 'Egyptian'],
  ['tunis', 'تونس', 'Tunis', 'تیونس', 'তিউনিস', 36.8065, 10.1815, 'Africa/Tunis', 'MuslimWorldLeague'],
  ['algiers', 'الجزائر', 'Algiers', 'الجزائر', 'আলজিয়ার্স', 36.7538, 3.0588, 'Africa/Algiers', 'MuslimWorldLeague'],
  [
    'casablanca',
    'الدار البيضاء',
    'Casablanca',
    'کاسابلانکا',
    'কাসাব্লাঙ্কা',
    33.5731,
    -7.5898,
    'Africa/Casablanca',
    'MuslimWorldLeague',
  ],
  ['istanbul', 'إسطنبول', 'Istanbul', 'استنبول', 'ইস্তাম্বুল', 41.0082, 28.9784, 'Europe/Istanbul', 'Turkey'],
  ['ankara', 'أنقرة', 'Ankara', 'انقرہ', 'আঙ্কারা', 39.9334, 32.8597, 'Europe/Istanbul', 'Turkey'],
  ['karachi', 'كراتشي', 'Karachi', 'کراچی', 'করাচি', 24.8607, 67.0011, 'Asia/Karachi', 'Karachi'],
  ['lahore', 'لاهور', 'Lahore', 'لاہور', 'লাহোর', 31.5204, 74.3587, 'Asia/Karachi', 'Karachi'],
  ['islamabad', 'إسلام آباد', 'Islamabad', 'اسلام آباد', 'ইসলামাবাদ', 33.6844, 73.0479, 'Asia/Karachi', 'Karachi'],
  ['delhi', 'دلهي', 'Delhi', 'دہلی', 'দিল্লি', 28.6139, 77.209, 'Asia/Kolkata', 'Karachi'],
  ['mumbai', 'مومباي', 'Mumbai', 'ممبئی', 'মুম্বাই', 19.076, 72.8777, 'Asia/Kolkata', 'Karachi'],
  ['dhaka', 'دكا', 'Dhaka', 'ڈھاکہ', 'ঢাকা', 23.8103, 90.4125, 'Asia/Dhaka', 'Karachi'],
  ['kabul', 'كابل', 'Kabul', 'کابل', 'কাবুল', 34.5553, 69.2075, 'Asia/Kabul', 'Karachi'],
  ['colombo', 'كولومبو', 'Colombo', 'کولمبو', 'কলম্বো', 6.9271, 79.8612, 'Asia/Colombo', 'Karachi'],
  ['jakarta', 'جاكرتا', 'Jakarta', 'جکارتہ', 'জাকার্তা', -6.2088, 106.8456, 'Asia/Jakarta', 'Singapore'],
  [
    'kualalumpur',
    'كوالالمبور',
    'Kuala Lumpur',
    'کوالالمپور',
    'কুয়ালালামপুর',
    3.139,
    101.6869,
    'Asia/Kuala_Lumpur',
    'Singapore',
  ],
  ['singapore', 'سنغافورة', 'Singapore', 'سنگاپور', 'সিঙ্গাপুর', 1.3521, 103.8198, 'Asia/Singapore', 'Singapore'],
  ['manila', 'مانيلا', 'Manila', 'منیلا', 'ম্যানিলা', 14.5995, 120.9842, 'Asia/Manila', 'MuslimWorldLeague'],
  ['tokyo', 'طوكيو', 'Tokyo', 'ٹوکیو', 'টোকিও', 35.6762, 139.6503, 'Asia/Tokyo', 'MuslimWorldLeague'],
  ['seoul', 'سيول', 'Seoul', 'سیول', 'সিউল', 37.5665, 126.978, 'Asia/Seoul', 'MuslimWorldLeague'],
  ['beijing', 'بكين', 'Beijing', 'بیجنگ', 'বেইজিং', 39.9042, 116.4074, 'Asia/Shanghai', 'MuslimWorldLeague'],
  ['lagos', 'لاغوس', 'Lagos', 'لاگوس', 'লাগোস', 6.5244, 3.3792, 'Africa/Lagos', 'MuslimWorldLeague'],
  ['dakar', 'داكار', 'Dakar', 'ڈاکار', 'ডাকার', 14.7167, -17.4677, 'Africa/Dakar', 'MuslimWorldLeague'],
  ['nairobi', 'نيروبي', 'Nairobi', 'نیروبی', 'নাইরোবি', -1.2921, 36.8219, 'Africa/Nairobi', 'MuslimWorldLeague'],
  [
    'addis',
    'أديس أبابا',
    'Addis Ababa',
    'ادیس ابابا',
    'আদ্দিস আবাবা',
    9.0054,
    38.7636,
    'Africa/Addis_Ababa',
    'MuslimWorldLeague',
  ],
  [
    'johannesburg',
    'جوهانسبرغ',
    'Johannesburg',
    'جوہانسبرگ',
    'জোহানেসবার্গ',
    -26.2041,
    28.0473,
    'Africa/Johannesburg',
    'MuslimWorldLeague',
  ],
  ['london', 'لندن', 'London', 'لندن', 'লন্ডন', 51.5074, -0.1278, 'Europe/London', 'MuslimWorldLeague'],
  [
    'birmingham',
    'برمنغهام',
    'Birmingham',
    'برمنگھم',
    'বার্মিংহাম',
    52.4862,
    -1.8904,
    'Europe/London',
    'MuslimWorldLeague',
  ],
  ['paris', 'باريس', 'Paris', 'پیرس', 'প্যারিস', 48.8566, 2.3522, 'Europe/Paris', 'MuslimWorldLeague'],
  ['marseille', 'مرسيليا', 'Marseille', 'مارسیلز', 'মার্সেই', 43.2965, 5.3698, 'Europe/Paris', 'MuslimWorldLeague'],
  ['brussels', 'بروكسل', 'Brussels', 'برسلز', 'ব্রাসেলস', 50.8503, 4.3517, 'Europe/Brussels', 'MuslimWorldLeague'],
  [
    'amsterdam',
    'أمستردام',
    'Amsterdam',
    'ایمسٹرڈیم',
    'আমস্টারডাম',
    52.3676,
    4.9041,
    'Europe/Amsterdam',
    'MuslimWorldLeague',
  ],
  ['berlin', 'برلين', 'Berlin', 'برلن', 'বার্লিন', 52.52, 13.405, 'Europe/Berlin', 'MuslimWorldLeague'],
  ['vienna', 'فيينا', 'Vienna', 'ویانا', 'ভিয়েনা', 48.2082, 16.3738, 'Europe/Vienna', 'MuslimWorldLeague'],
  ['rome', 'روما', 'Rome', 'روم', 'রোম', 41.9028, 12.4964, 'Europe/Rome', 'MuslimWorldLeague'],
  ['madrid', 'مدريد', 'Madrid', 'میڈرڈ', 'মাদ্রিদ', 40.4168, -3.7038, 'Europe/Madrid', 'MuslimWorldLeague'],
  [
    'stockholm',
    'ستوكهولم',
    'Stockholm',
    'اسٹاک ہوم',
    'স্টকহোম',
    59.3293,
    18.0686,
    'Europe/Stockholm',
    'MuslimWorldLeague',
  ],
  ['moscow', 'موسكو', 'Moscow', 'ماسکو', 'মস্কো', 55.7558, 37.6173, 'Europe/Moscow', 'MuslimWorldLeague'],
  ['newyork', 'نيويورك', 'New York', 'نیویارک', 'নিউ ইয়র্ক', 40.7128, -74.006, 'America/New_York', 'NorthAmerica'],
  ['chicago', 'شيكاغو', 'Chicago', 'شکاگو', 'শিকাগো', 41.8781, -87.6298, 'America/Chicago', 'NorthAmerica'],
  ['houston', 'هيوستن', 'Houston', 'ہیوسٹن', 'হিউস্টন', 29.7604, -95.3698, 'America/Chicago', 'NorthAmerica'],
  [
    'losangeles',
    'لوس أنجلوس',
    'Los Angeles',
    'لاس اینجلس',
    'লস অ্যাঞ্জেলেস',
    34.0522,
    -118.2437,
    'America/Los_Angeles',
    'NorthAmerica',
  ],
  ['toronto', 'تورونتو', 'Toronto', 'ٹورنٹو', 'টরন্টো', 43.6532, -79.3832, 'America/Toronto', 'NorthAmerica'],
  ['montreal', 'مونتريال', 'Montreal', 'مونٹریال', 'মন্ট্রিয়ল', 45.5017, -73.5673, 'America/Toronto', 'NorthAmerica'],
  [
    'mexico',
    'مكسيكو',
    'Mexico City',
    'میکسیکو سٹی',
    'মেক্সিকো সিটি',
    19.4326,
    -99.1332,
    'America/Mexico_City',
    'NorthAmerica',
  ],
  [
    'saopaulo',
    'ساو باولو',
    'São Paulo',
    'ساؤ پالو',
    'সাও পাওলো',
    -23.5505,
    -46.6333,
    'America/Sao_Paulo',
    'MuslimWorldLeague',
  ],
  [
    'buenosaires',
    'بوينس آيرس',
    'Buenos Aires',
    'بیونس آئرس',
    'বুয়েনস আইরেস',
    -34.6037,
    -58.3816,
    'America/Argentina/Buenos_Aires',
    'MuslimWorldLeague',
  ],
  ['sydney', 'سيدني', 'Sydney', 'سڈنی', 'সিডনি', -33.8688, 151.2093, 'Australia/Sydney', 'MuslimWorldLeague'],
  [
    'melbourne',
    'ملبورن',
    'Melbourne',
    'میلبورن',
    'মেলবোর্ন',
    -37.8136,
    144.9631,
    'Australia/Melbourne',
    'MuslimWorldLeague',
  ],
  ['auckland', 'أوكلاند', 'Auckland', 'آکلینڈ', 'অকল্যান্ড', -36.8509, 174.7645, 'Pacific/Auckland', 'MuslimWorldLeague'],
].map(([id, ar, en, ur, bn, lat, lon, tz, method]) => ({ id, name: { ar, en, ur, bn }, lat, lon, tz, method }));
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
export const nearest = p => CITIES.reduce((m, x) => (dist(p, x) < dist(p, m) ? x : m));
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
  // Umm al-Qura sets Isha two hours after Maghrib in Ramadan instead of ninety minutes.
  if (m === 'UmmAlQura' && isRamadan(new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12)))
    q.adjustments.isha = 30;
  const x = new A.PrayerTimes(co, date, q);
  return { fajr: x.fajr, sunrise: x.sunrise, dhuhr: x.dhuhr, asr: x.asr, maghrib: x.maghrib, isha: x.isha };
}
export function next(S, now = new Date()) {
  const tz = place(S).tz;
  for (const add of [0, 1]) {
    const day = timesOn(S, dayIn(tz, now, add));
    for (const k of PRAYERS) if (day[k] > now) return { key: k, at: day[k] };
  }
}
export const qibla = S => {
  const p = place(S);
  return A.Qibla(new A.Coordinates(p.lat, p.lon));
};
