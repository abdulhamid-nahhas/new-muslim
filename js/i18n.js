// Interface words only. Religious text always comes from data/content.json.
const ORDER=['ar','en','ur','bn'];
export const LANGS={ar:'العربية',en:'English',ur:'اردو',bn:'বাংলা'};
const T={
app:['المسلم الجديد','New Muslim','نیا مسلمان','নতুন মুসলিম'],
welcome:['أهلًا بك في الإسلام','Welcome to Islam','اسلام میں خوش آمدید','ইসলামে আপনাকে স্বাগতম'],
welcomeSub:['نتعلم معك خطوة بخطوة، من القرآن الكريم والسنة الصحيحة.','We learn with you step by step, from the Quran and the authentic Sunnah.','ہم قدم بہ قدم آپ کے ساتھ سیکھتے ہیں، قرآن کریم اور صحیح سنت سے۔','কুরআনুল কারীম ও সহীহ সুন্নাহ থেকে আমরা আপনার সঙ্গে ধাপে ধাপে শিখি।'],
choose:['اختر لنعرض لك ما يناسبك','Choose, so we show what suits you','منتخب کریں تاکہ آپ کے مطابق مواد دکھائیں','বেছে নিন, যাতে আপনার উপযোগী বিষয় দেখানো যায়'],
man:['رجل','Man','مرد','পুরুষ'],woman:['امرأة','Woman','عورت','নারী'],
start:['ابدأ','Start','شروع کریں','শুরু করুন'],next:['التالي','Next','آگے','পরবর্তী'],back:['رجوع','Back','واپس','ফিরে যান'],
prev:['السابق','Previous','پچھلا','পূর্ববর্তী'],done:['تم','Done','مکمل','সম্পন্ন'],close:['إغلاق','Close','بند کریں','বন্ধ করুন'],
today:['اليوم','Today','آج','আজ'],learn:['تعلّم','Learn','سیکھیں','শিখুন'],prayer:['الصلاة','Prayer','نماز','নামাজ'],adhkar:['الأذكار','Adhkar','اذکار','যিকির'],settings:['الإعدادات','Settings','ترتیبات','সেটিংস'],
greet:['السلام عليكم ورحمة الله وبركاته','Assalamu alaikum wa rahmatullahi wa barakatuh','السلام علیکم ورحمۃ اللہ وبرکاتہ','আসসালামু আলাইকুম ওয়া রাহমাতুল্লাহি ওয়া বারাকাতুহ'],
nextPrayer:['الصلاة القادمة','Next prayer','اگلی نماز','পরবর্তী নামাজ'],in_:['بعد','in','میں','পরে'],
nextStep:['خطوتك التالية','Your next step','آپ کا اگلا قدم','আপনার পরবর্তী ধাপ'],
allRead:['أكملت الدروس المتاحة. يمكنك الرجوع إلى أي درس متى شئت.','You have finished the lessons available. Return to any of them whenever you like.','آپ نے دستیاب اسباق مکمل کر لیے۔ جب چاہیں کسی سبق پر واپس آئیں۔','আপনি বর্তমান সব পাঠ শেষ করেছেন। যখন ইচ্ছা যেকোনো পাঠে ফিরে আসুন।'],
hadithToday:['حديث اليوم','Hadith of the day','آج کی حدیث','আজকের হাদীস'],
actionToday:['عمل صغير لليوم','A small deed for today','آج کا چھوٹا عمل','আজকের জন্য একটি ছোট আমল'],
actionHint:['اختر عملًا واحدًا','Choose one','ایک عمل منتخب کریں','একটি বেছে নিন'],
firstPath:['خطواتك الأولى','Your first steps','آپ کے پہلے قدم','আপনার প্রথম ধাপগুলো'],
yourLessons:['دروسك','Your lessons','آپ کے اسباق','আপনার পাঠসমূহ'],learnSub:['ابدأ من حيث شئت، والترتيب يساعدك','Start anywhere; the order is there to help','جہاں سے چاہیں شروع کریں، ترتیب مدد کے لیے ہے','যেখান থেকে ইচ্ছা শুরু করুন, ক্রমটি আপনার সুবিধার জন্য'],
soon:['قيد الإعداد','In preparation','تیاری میں','প্রস্তুত হচ্ছে'],lessons:['دروس','lessons','اسباق','পাঠ'],of:['من','of','از','/'],
evidence:['الدليل','Evidence','دلیل','দলিল'],evidences:['من القرآن والسنة','From the Quran and Sunnah','قرآن و سنت سے','কুরআন ও সুন্নাহ থেকে'],
excerpt:['جزء من الآية','Part of the verse','آیت کا حصہ','আয়াতের অংশ'],excerptH:['جزء من الحديث','Part of the hadith','حدیث کا حصہ','হাদীসের অংশ'],
fullMeaning:['معنى الآية كاملة','Meaning of the full verse','پوری آیت کا ترجمہ','পূর্ণ আয়াতের অর্থ'],
more:['اعرض كاملًا','Show all','مکمل دکھائیں','সম্পূর্ণ দেখুন'],less:['اعرض أقل','Show less','کم دکھائیں','কম দেখুন'],
meaning:['المعنى','Meaning','مفہوم','অর্থ'],narrator:['عن','Narrated by','راوی','বর্ণনাকারী'],alsoIn:['ورد أيضًا في','Also in','یہ بھی','আরও আছে'],similar:['ورد بلفظ قريب في','Similar wording in','ملتے جلتے الفاظ','কাছাকাছি শব্দে আছে'],
source:['المصدر','Source','ماخذ','উৎস'],hadith:['حديث','Hadith','حدیث','হাদীস'],
activity:['نشاط','Activity','سرگرمی','অনুশীলন'],pillarsHint:['المس كل عمود ليكتمل البناء','Tap each pillar to complete the building','عمارت مکمل کرنے کے لیے ہر ستون کو چھوئیں','ভবনটি সম্পূর্ণ করতে প্রতিটি স্তম্ভ স্পর্শ করুন'],
pillarsDone:['اكتمل البناء. المس أي ركن لتقرأ درسه.','The building is complete. Tap any pillar to read its lesson.','عمارت مکمل ہو گئی۔ کسی رکن کو چھو کر اس کا سبق پڑھیں۔','ভবনটি সম্পূর্ণ হয়েছে। পাঠ পড়তে যেকোনো স্তম্ভ স্পর্শ করুন।'],
matchHint:['اختر المعنى المناسب','Choose the matching meaning','مناسب مفہوم منتخب کریں','সঠিক অর্থটি বেছে নিন'],
right:['أحسنت','Well done','بہت خوب','খুব ভালো'],tryAgain:['ليست هذه، جرب مرة أخرى','Not this one, try again','یہ نہیں، دوبارہ کوشش کریں','এটি নয়, আবার চেষ্টা করুন'],matchDone:['أكملتها كلها','You matched them all','آپ نے سب مکمل کر لیے','আপনি সবগুলো মিলিয়েছেন'],
skip:['تخطي','Skip','چھوڑیں','এড়িয়ে যান'],orderHint:['المس الخطوات بترتيبها','Tap the steps in order','مراحل کو ترتیب سے چھوئیں','ধাপগুলো ক্রমানুসারে স্পর্শ করুন'],
finished:['أتممت الدرس','Lesson complete','سبق مکمل ہوا','পাঠ সম্পন্ন হয়েছে'],finishedSub:['خذ وقتك، وارجع إليه متى احتجت.','Take your time, and come back whenever you need.','اطمینان سے سیکھیں، ضرورت ہو تو واپس آئیں۔','ধীরে ধীরে এগোন, প্রয়োজন হলে আবার ফিরে আসুন।'],
nextLesson:['الدرس التالي','Next lesson','اگلا سبق','পরবর্তী পাঠ'],toLessons:['إلى الدروس','Back to lessons','اسباق کی طرف','পাঠসমূহে ফিরুন'],again:['إعادة','Again','دوبارہ','আবার'],
fajr:['الفجر','Fajr','فجر','ফজর'],sunrise:['الشروق','Sunrise','طلوع آفتاب','সূর্যোদয়'],dhuhr:['الظهر','Dhuhr','ظہر','যোহর'],asr:['العصر','Asr','عصر','আসর'],maghrib:['المغرب','Maghrib','مغرب','মাগরিব'],isha:['العشاء','Isha','عشاء','এশা'],jumuah:['الجمعة','Jumuah','جمعہ','জুমা'],
times:['مواقيت الصلاة','Prayer times','نماز کے اوقات','নামাজের সময়সূচি'],city:['المدينة','City','شہر','শহর'],searchCity:['ابحث عن مدينتك','Search for your city','اپنا شہر تلاش کریں','আপনার শহর খুঁজুন'],
locate:['استخدم موقعي','Use my location','میرا مقام استعمال کریں','আমার অবস্থান ব্যবহার করুন'],locFail:['لم نتمكن من معرفة موقعك. اختر أقرب مدينة إليك.','We could not find your location. Choose the city nearest to you.','آپ کا مقام معلوم نہ ہو سکا۔ قریب ترین شہر منتخب کریں۔','আপনার অবস্থান পাওয়া যায়নি। সবচেয়ে কাছের শহরটি বেছে নিন।'],myLoc:['موقعي','My location','میرا مقام','আমার অবস্থান'],noCity:['لا توجد مدينة بهذا الاسم. اختر أقرب مدينة إليك.','No city by that name. Choose the nearest one.','اس نام کا شہر نہیں ملا۔ قریب ترین منتخب کریں۔','এই নামে কোনো শহর নেই। সবচেয়ে কাছেরটি বেছে নিন।'],
method:['طريقة الحساب','Calculation method','حساب کا طریقہ','হিসাবের পদ্ধতি'],asrM:['وقت العصر','Asr time','عصر کا وقت','আসরের সময়'],asr1:['المعتاد','Standard','معمول','সাধারণ'],asr2:['المتأخر (الحنفي)','Later (Hanafi)','تاخیر سے (حنفی)','বিলম্বিত (হানাফি)'],
mosqueNote:['الأوقات محسوبة فلكيًا. إن اختلفت عن مسجدك فاتبع مسجدك.','Times are calculated. If your mosque differs, follow your mosque.','اوقات حسابی ہیں۔ اگر آپ کی مسجد کا وقت مختلف ہو تو مسجد کی پیروی کریں۔','সময়গুলো হিসাব করে নির্ধারিত। আপনার মসজিদের সময় ভিন্ন হলে মসজিদকে অনুসরণ করুন।'],
alert:['التنبيه','Alert','اطلاع','সতর্কবার্তা'],a_sound:['بصوت','With sound','آواز کے ساتھ','শব্দসহ'],a_silent:['صامت','Silent','خاموش','নিঃশব্দ'],a_off:['بلا تنبيه','No alert','اطلاع نہیں','সতর্কবার্তা নেই'],
alertNote:['المس الجرس لتختار تنبيه كل صلاة. التنبيهات تصلك في التطبيق المثبت على الجوال.','Tap the bell to choose each prayer’s alert. Alerts arrive in the app installed on a phone.','ہر نماز کی اطلاع کے لیے گھنٹی کو چھوئیں۔ اطلاعات فون پر نصب ایپ میں آتی ہیں۔','প্রতিটি নামাজের সতর্কবার্তা বেছে নিতে ঘণ্টাটি স্পর্শ করুন। সতর্কবার্তা ফোনে ইনস্টল করা অ্যাপে আসে।'],
pre:['تذكير قبل الوقت','Reminder before','وقت سے پہلے یاد دہانی','সময়ের আগে মনে করিয়ে দিন'],none:['بدون','None','نہیں','না'],hr:['س','h','گھنٹے','ঘণ্টা'],mn:['د','min','منٹ','মিনিট'],qiblaMakkah:['داخل مكة يختلف الاتجاه من حي لآخر. استخدم موقعك من شاشة المدينة.','Inside Makkah the direction differs by district. Use your location on the city screen.','مکہ کے اندر سمت علاقے کے لحاظ سے بدلتی ہے۔ شہر کی اسکرین سے اپنا مقام استعمال کریں۔','মক্কার ভেতরে এলাকা অনুযায়ী দিক ভিন্ন হয়। শহরের পাতা থেকে আপনার অবস্থান ব্যবহার করুন।'],
min:['دقائق','min','منٹ','মিনিট'],
pause:['إيقاف تذكير الصلاة مؤقتًا','Pause prayer reminders','نماز کی یاد دہانی عارضی طور پر روکیں','নামাজের স্মরণিকা সাময়িকভাবে বন্ধ রাখুন'],pauseSub:['يبقى هذا الاختيار على جهازك فقط','This stays on your device only','یہ صرف آپ کے آلے پر رہتا ہے','এটি শুধু আপনার ডিভাইসেই থাকে'],
neutral:['إشعارات بعبارة محايدة','Discreet notifications','غیر نمایاں اطلاعات','অপ্রকাশ্য বিজ্ঞপ্তি'],neutralSub:['لا يظهر في الإشعار أنه عن الصلاة','The notification does not mention prayer','اطلاع میں نماز کا ذکر نہیں ہوتا','বিজ্ঞপ্তিতে নামাজের কথা উল্লেখ থাকে না'],neutralText:['موعدك الآن','Your reminder','آپ کی یاد دہانی','আপনার স্মরণিকা'],timeFor:['حان وقت صلاة','It is time for','نماز کا وقت','নামাজের সময় হয়েছে:'],soonP:['اقتربت صلاة','Coming soon:','نماز قریب ہے','শীঘ্রই:'],
qibla:['اتجاه القبلة','Qibla direction','قبلہ کی سمت','কিবলার দিক'],qiblaDeg:['من الشمال باتجاه عقارب الساعة','clockwise from north','شمال سے گھڑی کی سمت میں','উত্তর থেকে ঘড়ির কাঁটার দিকে'],qiblaOn:['تشغيل البوصلة','Turn on the compass','قطب نما چلائیں','কম্পাস চালু করুন'],qiblaNo:['البوصلة تعمل على الجوال. هنا يظهر الاتجاه من الشمال.','The compass works on a phone. Here the direction is shown from north.','قطب نما فون پر کام کرتا ہے۔ یہاں سمت شمال سے دکھائی گئی ہے۔','কম্পাস ফোনে কাজ করে। এখানে উত্তর থেকে দিক দেখানো হয়েছে।'],qiblaYes:['أنت باتجاه القبلة','You are facing the Qibla','آپ قبلہ رخ ہیں','আপনি কিবলামুখী আছেন'],north:['ش','N','ش','উ'],
adhkarSoon:['أذكار الصباح والمساء وأذكار الصلاة قيد الإعداد مع مراجعها.','Morning, evening and prayer adhkar are being prepared with their references.','صبح و شام اور نماز کے اذکار حوالوں کے ساتھ تیار ہو رہے ہیں۔','সকাল, সন্ধ্যা ও নামাজের যিকির তথ্যসূত্রসহ প্রস্তুত করা হচ্ছে।'],meanwhile:['إلى ذلك الحين','Meanwhile','تب تک','ততক্ষণ'],
language:['اللغة','Language','زبان','ভাষা'],path:['المسار','Path','راستہ','পথ'],textSize:['حجم الخط','Text size','متن کا سائز','লেখার আকার'],reminders:['التذكيرات','Reminders','یاد دہانیاں','স্মরণিকা'],
about:['عن المحتوى','About the content','مواد کے بارے میں','বিষয়বস্তু সম্পর্কে'],aboutText:['نسخة تجريبية. الآيات ومعانيها من موسوعة القرآن الكريم (QuranEnc.com)، والأحاديث من موسوعة الأحاديث النبوية (HadeethEnc.com) وصحيحي البخاري ومسلم وكتب السنن. الشرح مبسط، ولم يراجعه مختص بعد.','Trial version. Verses and their meanings are from QuranEnc.com, and hadiths from HadeethEnc.com, Sahih al-Bukhari, Sahih Muslim and the Sunan. The explanations are simplified and have not yet been reviewed by a scholar.','آزمائشی نسخہ۔ آیات اور ان کا ترجمہ QuranEnc.com سے، اور احادیث HadeethEnc.com، صحیح بخاری، صحیح مسلم اور سنن کی کتابوں سے ہیں۔ تشریح آسان کی گئی ہے۔ تشریح، اذکار اور بعض احادیث کا اردو ترجمہ اس ویب سائٹ کا اپنا ہے، اور ابھی کسی عالم نے اس کا جائزہ نہیں لیا۔','পরীক্ষামূলক সংস্করণ। আয়াত ও অর্থ QuranEnc.com থেকে, এবং হাদীস HadeethEnc.com, সহীহ বুখারী, সহীহ মুসলিম ও সুনান গ্রন্থসমূহ থেকে নেওয়া। ব্যাখ্যাগুলো সহজ করে লেখা। ব্যাখ্যা, যিকির ও কিছু হাদীসের বাংলা অনুবাদ এই সাইটের নিজস্ব, এবং এখনো কোনো আলেম তা পর্যালোচনা করেননি।'],
privacy:['تقدمك واختياراتك محفوظة على جهازك فقط.','Your progress and choices are kept on your device only.','آپ کی پیش رفت اور انتخاب صرف آپ کے آلے پر محفوظ ہیں۔','আপনার অগ্রগতি ও পছন্দ শুধু আপনার ডিভাইসেই সংরক্ষিত থাকে।'],
letterVoice:['الصوت من elevenlabs.io','Audio by elevenlabs.io','آواز: elevenlabs.io','অডিও: elevenlabs.io'],ownTr:['','','ترجمہ: یہ ویب سائٹ','অনুবাদ: এই সাইট'],
notes:['حواشي الترجمة','Translation notes','ترجمے کے حواشی','অনুবাদের টীকা'],hadithMeaning:['معنى الحديث كاملًا','Meaning of the full hadith','پوری حدیث کا ترجمہ','পূর্ণ হাদীসের অর্থ'],example:['مثال من القرآن','Example from the Quran','قرآن سے مثال','কুরআন থেকে উদাহরণ'],whatNext:['ماذا يأتي بعد هذا؟','What comes next?','اس کے بعد کیا ہے؟','এরপর কী?'],listenPick:['اسمع واختر الحرف','Listen and pick the letter','سنیں اور حرف منتخب کریں','শুনুন ও হরফটি বেছে নিন'],muezzin:['صوت الأذان','Adhan voice','اذان کی آواز','আযানের কণ্ঠ'],fajrAdhan:['أذان الفجر','Fajr adhan','فجر کی اذان','ফজরের আযান'],stopP:['إيقاف','Stop','روکیں','থামান'],credits:['المصادر والحقوق','Sources and credits','ماخذ اور حقوق','উৎস ও স্বত্ব'],
repeat:['تكرار','Repeat','دہرائیں','পুনরাবৃত্তি'],
f_isolated:['منفصل','On its own','الگ','একক'],f_initial:['أول الكلمة','Start of word','لفظ کے شروع میں','শব্দের শুরুতে'],f_medial:['وسط الكلمة','Middle of word','لفظ کے بیچ میں','শব্দের মাঝে'],f_final:['آخر الكلمة','End of word','لفظ کے آخر میں','শব্দের শেষে'],
look:['المظهر','Appearance','ظاہری شکل','রূপ'],nightMode:['الوضع الليلي','Night mode','رات کا انداز','রাতের মোড'],
readIt:['استمع إلى الشرح','Listen to the explanation','وضاحت سنیں','ব্যাখ্যা শুনুন'],
playSlow:['استماع بطيء','Slow','آہستہ','ধীরে'],play:['استمع','Listen','سنیں','শুনুন'],hide:['إخفاء النص','Hide text','متن چھپائیں','লেখা লুকান'],show:['إظهار النص','Show text','متن دکھائیں','লেখা দেখান'],say:['ما يقال','What to say','کیا کہا جائے','যা বলতে হয়'],count:['عدّ مرة','Count one','ایک بار گنیں','একবার গুনুন'],resetC:['إعادة العد','Reset count','گنتی دوبارہ','আবার শুরু থেকে গুনুন'],
};
let lang='ar';
export const setLang=l=>{lang=LANGS[l]?l:'en';document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'||lang==='ur'?'rtl':'ltr'};
export const getLang=()=>lang;
export const t=k=>{const v=T[k];if(!v)throw new Error('missing text '+k);return v[ORDER.indexOf(lang)]||v[1]};
// Content in the chosen language, falling back to English.
export const c=o=>typeof o==='string'?o:(o&&(o[lang]||o.en||o.ar))||'';
// The language c() really shows, so that a voice of the same language reads it.
export const shown=o=>o?.[lang]?lang:o?.en?'en':'ar';
export const locale=()=>({ar:'ar-u-nu-arab',en:'en',ur:'ur-u-nu-arabext',bn:'bn'})[lang];
export const n=(x,o)=>new Intl.NumberFormat(locale(),{useGrouping:false,...o}).format(x);
export const keys=Object.keys(T);
