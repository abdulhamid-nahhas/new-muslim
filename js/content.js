// The lessons and how they are ordered. The texts are in data/<language>.json, made by tools/build.py.
import { S } from './store.js';
import { c, n, getLang } from './i18n.js';

// The letter sounds are ElevenLabs free-plan audio: non-commercial use, with elevenlabs.io named in the title. Keep the name while they are used.
export const INDEX = [
  [1, 'path', 'ابدأ هنا', 'Start here', 'یہاں سے شروع کریں', 'এখান থেকে শুরু করুন'],
  [2, 'star8', 'أركان الإسلام', 'Pillars of Islam', 'ارکانِ اسلام', 'ইসলামের রুকনসমূহ'],
  [3, 'tree', 'أركان الإيمان', 'Pillars of faith', 'ارکانِ ایمان', 'ঈমানের রুকনসমূহ'],
  [4, 'heart', 'الإحسان', 'Ihsan', 'احسان', 'ইহসান'],
  [5, 'drop', 'الطهارة', 'Purification', 'طہارت', 'পবিত্রতা'],
  [6, 'today', 'الصلاة', 'Prayer', 'نماز', 'নামাজ'],
  [
    7,
    'letter',
    'الحروف العربية، الصوت من elevenlabs.io',
    'Arabic letters, audio by elevenlabs.io',
    'عربی حروف، آواز: elevenlabs.io',
    'আরবি হরফ, অডিও: elevenlabs.io',
  ],
  [8, 'learn', 'سور من القرآن', 'Surahs', 'قرآن کی سورتیں', 'কুরআনের সূরা'],
  [9, 'sun', 'الأذكار', 'Adhkar', 'اذکار', 'যিকির'],
  [10, 'chat', 'أحاديث صحيحة', 'Authentic hadiths', 'صحیح احادیث', 'সহীহ হাদীস'],
  [11, 'home', 'حياتك الجديدة', 'Your new life', 'آپ کی نئی زندگی', 'আপনার নতুন জীবন'],
].map(([id, ic, ar, en, ur, bn]) => ({ id, ic, title: { ar, en, ur, bn } }));
// The journey: the eleven sections in six stages, prayer first because it is needed from the first day.
export const STAGES = [
  { ic: 'path', s: [1], title: { ar: 'البداية', en: 'The beginning', ur: 'آغاز', bn: 'সূচনা' } },
  {
    ic: 'drop',
    s: [5, 6],
    title: { ar: 'الطهارة والصلاة', en: 'Purification and prayer', ur: 'طہارت اور نماز', bn: 'পবিত্রতা ও নামাজ' },
  },
  {
    ic: 'star8',
    s: [2, 3, 4],
    title: {
      ar: 'الإسلام والإيمان والإحسان',
      en: 'Islam, faith and ihsan',
      ur: 'اسلام، ایمان اور احسان',
      bn: 'ইসলাম, ঈমান ও ইহসান',
    },
  },
  {
    ic: 'learn',
    s: [8, 7],
    title: { ar: 'القرآن وحروفه', en: 'The Quran and its letters', ur: 'قرآن اور اس کے حروف', bn: 'কুরআন ও তার হরফ' },
  },
  {
    ic: 'sun',
    s: [9, 10],
    title: { ar: 'السنن والأذكار', en: 'Sunnah and adhkar', ur: 'سنتیں اور اذکار', bn: 'সুন্নাহ ও যিকির' },
  },
  {
    ic: 'home',
    s: [11],
    title: { ar: 'حياتك الجديدة', en: 'Your new life', ur: 'آپ کی نئی زندگی', bn: 'আপনার নতুন জীবন' },
  },
];

export let D;
export let byId = {};
let loaded;
export const isLoaded = lang => loaded === lang;
export async function loadContent(lang) {
  if (loaded === lang) return;
  const r = await fetch(`data/${lang}.json`);
  if (!r.ok) throw new Error(`data/${lang}.json: ${r.status}`);
  const d = await r.json();
  // Each piece of evidence is stored once, and the lessons name it by its place in the list.
  const fill = o => {
    if (Array.isArray(o)) o.forEach(fill);
    else if (o && typeof o === 'object') {
      if (Array.isArray(o.evidence)) o.evidence = o.evidence.map(i => d.evidence[i]);
      Object.values(o).forEach(v => v !== o.evidence && fill(v));
    }
  };
  fill(d.sections);
  d.leaves.forEach(x => (x.evidence = d.evidence[x.evidence]));
  // "What to learn first" opens the first section.
  d.sections[0].lessons.sort((a, b) => (b.id === '1.4') - (a.id === '1.4'));
  // Al-Fatihah, then the short surahs from An-Nas back to Quraysh, the order in which they are usually learnt.
  d.sections.find(s => s.section === 8).lessons.sort((a, b) => (b.surah === 1) - (a.surah === 1) || b.surah - a.surah);
  D = d;
  byId = Object.fromEntries(d.sections.flatMap(s => s.lessons).map(l => [l.id, l]));
  loaded = lang;
}

export const forMe = x => !x.audience || x.audience === 'all' || x.audience === S.sex;
export const lessonsOf = s => (D.sections.find(x => x.section === s)?.lessons || []).filter(forMe);
export const stageLessons = g => g.s.flatMap(lessonsOf);
export const mine = () => STAGES.flatMap(stageLessons);
export const stageOf = l => STAGES.find(g => g.s.includes(+l.id.split('.')[0]));
export const isDone = l => S.done.includes(l.id);
export const stageDone = g => stageLessons(g).every(isDone);
// Where to go on: the page left open, or else the first lesson not done, looking in
// the section of the last one first (whatever order it was learnt in), and then onward from it.
export const resume = () => {
  const M = mine(),
    l = S.last && byId[S.last.id],
    i = M.indexOf(l);
  if (i >= 0 && !isDone(l)) return l;
  const rest = M.slice(i + 1),
    near = l ? lessonsOf(+l.id.split('.')[0]) : [];
  return [...rest.filter(x => near.includes(x)), ...near, ...rest, ...M].find(x => !isDone(x));
};
export const href = l => '#lesson-' + l.id.replace('.', '-');
const digits = x => String(x).replace(/\d+/g, d => n(+d));
export const refOf = e =>
  e.kind === 'quran'
    ? `${c(e.surah_name)} ${n(e.surah)}:${digits(e.ayah)}`
    : digits(getLang() === 'ar' ? e.ref : c(e.ref_tr) || e.ref);
