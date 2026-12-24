// Prayer times and Qibla. The astronomy is done by the adhan library (window.adhan).
const A=window.adhan;
export const PRAYERS=['fajr','dhuhr','asr','maghrib','isha'];
// id, Arabic, English, latitude, longitude, time zone, method
export const CITIES=[
['makkah','مكة المكرمة','Makkah',21.4225,39.8262,'Asia/Riyadh','UmmAlQura'],['madinah','المدينة المنورة','Madinah',24.4686,39.6142,'Asia/Riyadh','UmmAlQura'],['riyadh','الرياض','Riyadh',24.7136,46.6753,'Asia/Riyadh','UmmAlQura'],['jeddah','جدة','Jeddah',21.4858,39.1925,'Asia/Riyadh','UmmAlQura'],['dammam','الدمام','Dammam',26.4207,50.0888,'Asia/Riyadh','UmmAlQura'],['abha','أبها','Abha',18.2164,42.5053,'Asia/Riyadh','UmmAlQura'],['tabuk','تبوك','Tabuk',28.3838,36.5550,'Asia/Riyadh','UmmAlQura'],
['dubai','دبي','Dubai',25.2048,55.2708,'Asia/Dubai','Dubai'],['abudhabi','أبوظبي','Abu Dhabi',24.4539,54.3773,'Asia/Dubai','Dubai'],['doha','الدوحة','Doha',25.2854,51.5310,'Asia/Qatar','Qatar'],['kuwait','الكويت','Kuwait City',29.3759,47.9774,'Asia/Kuwait','Kuwait'],['manama','المنامة','Manama',26.2285,50.5860,'Asia/Bahrain','UmmAlQura'],['muscat','مسقط','Muscat',23.5880,58.3829,'Asia/Muscat','MuslimWorldLeague'],['sanaa','صنعاء','Sanaa',15.3694,44.1910,'Asia/Aden','UmmAlQura'],
['amman','عمّان','Amman',31.9454,35.9284,'Asia/Amman','MuslimWorldLeague'],['jerusalem','القدس','Jerusalem',31.7683,35.2137,'Asia/Hebron','Egyptian'],['beirut','بيروت','Beirut',33.8938,35.5018,'Asia/Beirut','Egyptian'],['damascus','دمشق','Damascus',33.5138,36.2765,'Asia/Damascus','Egyptian'],['baghdad','بغداد','Baghdad',33.3152,44.3661,'Asia/Baghdad','MuslimWorldLeague'],
['cairo','القاهرة','Cairo',30.0444,31.2357,'Africa/Cairo','Egyptian'],['alexandria','الإسكندرية','Alexandria',31.2001,29.9187,'Africa/Cairo','Egyptian'],['khartoum','الخرطوم','Khartoum',15.5007,32.5599,'Africa/Khartoum','Egyptian'],['tripoli','طرابلس','Tripoli',32.8872,13.1913,'Africa/Tripoli','Egyptian'],['tunis','تونس','Tunis',36.8065,10.1815,'Africa/Tunis','MuslimWorldLeague'],['algiers','الجزائر','Algiers',36.7538,3.0588,'Africa/Algiers','MuslimWorldLeague'],['casablanca','الدار البيضاء','Casablanca',33.5731,-7.5898,'Africa/Casablanca','MuslimWorldLeague'],
['istanbul','إسطنبول','Istanbul',41.0082,28.9784,'Europe/Istanbul','Turkey'],['ankara','أنقرة','Ankara',39.9334,32.8597,'Europe/Istanbul','Turkey'],
['karachi','كراتشي','Karachi',24.8607,67.0011,'Asia/Karachi','Karachi'],['lahore','لاهور','Lahore',31.5204,74.3587,'Asia/Karachi','Karachi'],['islamabad','إسلام آباد','Islamabad',33.6844,73.0479,'Asia/Karachi','Karachi'],['delhi','دلهي','Delhi',28.6139,77.2090,'Asia/Kolkata','Karachi'],['mumbai','مومباي','Mumbai',19.0760,72.8777,'Asia/Kolkata','Karachi'],['dhaka','دكا','Dhaka',23.8103,90.4125,'Asia/Dhaka','Karachi'],['kabul','كابل','Kabul',34.5553,69.2075,'Asia/Kabul','Karachi'],['colombo','كولومبو','Colombo',6.9271,79.8612,'Asia/Colombo','Karachi'],
['jakarta','جاكرتا','Jakarta',-6.2088,106.8456,'Asia/Jakarta','Singapore'],['kualalumpur','كوالالمبور','Kuala Lumpur',3.1390,101.6869,'Asia/Kuala_Lumpur','Singapore'],['singapore','سنغافورة','Singapore',1.3521,103.8198,'Asia/Singapore','Singapore'],['manila','مانيلا','Manila',14.5995,120.9842,'Asia/Manila','MuslimWorldLeague'],['tokyo','طوكيو','Tokyo',35.6762,139.6503,'Asia/Tokyo','MuslimWorldLeague'],['seoul','سيول','Seoul',37.5665,126.9780,'Asia/Seoul','MuslimWorldLeague'],['beijing','بكين','Beijing',39.9042,116.4074,'Asia/Shanghai','MuslimWorldLeague'],
['lagos','لاغوس','Lagos',6.5244,3.3792,'Africa/Lagos','MuslimWorldLeague'],['dakar','داكار','Dakar',14.7167,-17.4677,'Africa/Dakar','MuslimWorldLeague'],['nairobi','نيروبي','Nairobi',-1.2921,36.8219,'Africa/Nairobi','MuslimWorldLeague'],['addis','أديس أبابا','Addis Ababa',9.0054,38.7636,'Africa/Addis_Ababa','MuslimWorldLeague'],['johannesburg','جوهانسبرغ','Johannesburg',-26.2041,28.0473,'Africa/Johannesburg','MuslimWorldLeague'],
['london','لندن','London',51.5074,-0.1278,'Europe/London','MuslimWorldLeague'],['birmingham','برمنغهام','Birmingham',52.4862,-1.8904,'Europe/London','MuslimWorldLeague'],['paris','باريس','Paris',48.8566,2.3522,'Europe/Paris','MuslimWorldLeague'],['marseille','مرسيليا','Marseille',43.2965,5.3698,'Europe/Paris','MuslimWorldLeague'],['brussels','بروكسل','Brussels',50.8503,4.3517,'Europe/Brussels','MuslimWorldLeague'],['amsterdam','أمستردام','Amsterdam',52.3676,4.9041,'Europe/Amsterdam','MuslimWorldLeague'],['berlin','برلين','Berlin',52.5200,13.4050,'Europe/Berlin','MuslimWorldLeague'],['vienna','فيينا','Vienna',48.2082,16.3738,'Europe/Vienna','MuslimWorldLeague'],['rome','روما','Rome',41.9028,12.4964,'Europe/Rome','MuslimWorldLeague'],['madrid','مدريد','Madrid',40.4168,-3.7038,'Europe/Madrid','MuslimWorldLeague'],['stockholm','ستوكهولم','Stockholm',59.3293,18.0686,'Europe/Stockholm','MuslimWorldLeague'],['moscow','موسكو','Moscow',55.7558,37.6173,'Europe/Moscow','MuslimWorldLeague'],
['newyork','نيويورك','New York',40.7128,-74.0060,'America/New_York','NorthAmerica'],['chicago','شيكاغو','Chicago',41.8781,-87.6298,'America/Chicago','NorthAmerica'],['houston','هيوستن','Houston',29.7604,-95.3698,'America/Chicago','NorthAmerica'],['losangeles','لوس أنجلوس','Los Angeles',34.0522,-118.2437,'America/Los_Angeles','NorthAmerica'],['toronto','تورونتو','Toronto',43.6532,-79.3832,'America/Toronto','NorthAmerica'],['montreal','مونتريال','Montreal',45.5017,-73.5673,'America/Toronto','NorthAmerica'],['mexico','مكسيكو','Mexico City',19.4326,-99.1332,'America/Mexico_City','NorthAmerica'],['saopaulo','ساو باولو','São Paulo',-23.5505,-46.6333,'America/Sao_Paulo','MuslimWorldLeague'],['buenosaires','بوينس آيرس','Buenos Aires',-34.6037,-58.3816,'America/Argentina/Buenos_Aires','MuslimWorldLeague'],
['sydney','سيدني','Sydney',-33.8688,151.2093,'Australia/Sydney','MuslimWorldLeague'],['melbourne','ملبورن','Melbourne',-37.8136,144.9631,'Australia/Melbourne','MuslimWorldLeague'],['auckland','أوكلاند','Auckland',-36.8509,174.7645,'Pacific/Auckland','MuslimWorldLeague'],
].map(([id,ar,en,lat,lon,tz,method])=>({id,name:{ar,en,ur:ar},lat,lon,tz,method}));
export const METHODS={UmmAlQura:['أم القرى','Umm al-Qura'],MuslimWorldLeague:['رابطة العالم الإسلامي','Muslim World League'],Egyptian:['الهيئة المصرية','Egyptian Authority'],Karachi:['جامعة كراتشي','Karachi'],Turkey:['رئاسة الشؤون الدينية، تركيا','Diyanet, Türkiye'],NorthAmerica:['أمريكا الشمالية (ISNA)','North America (ISNA)'],Dubai:['دبي','Dubai'],Qatar:['قطر','Qatar'],Kuwait:['الكويت','Kuwait'],Singapore:['سنغافورة','Singapore']};
const rad=x=>x*Math.PI/180;
const dist=(a,b)=>{const h=Math.sin(rad(b.lat-a.lat)/2)**2+Math.cos(rad(a.lat))*Math.cos(rad(b.lat))*Math.sin(rad(b.lon-a.lon)/2)**2;return 12742*Math.asin(Math.sqrt(h))};
export const nearest=p=>CITIES.reduce((m,x)=>dist(p,x)<dist(p,m)?x:m);
// The place in use: the device's position when it was allowed, otherwise the chosen city.
export function place(S){
  if(S.city==='loc'&&S.loc)return{id:'loc',name:null,lat:S.loc.lat,lon:S.loc.lon,tz:S.loc.tz,method:nearest(S.loc).method};
  return CITIES.find(x=>x.id===S.city)||CITIES[0];
}
export function dayIn(tz,now=new Date(),add=0){
  const p=Object.fromEntries(new Intl.DateTimeFormat('en-u-ca-gregory-nu-latn',{timeZone:tz,year:'numeric',month:'numeric',day:'numeric'}).formatToParts(now).map(x=>[x.type,+x.value]));
  return new Date(p.year,p.month-1,p.day+add);
}
const isRamadan=d=>+new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn',{month:'numeric'}).formatToParts(d).find(x=>x.type==='month').value===9;
export function timesOn(S,date){
  const p=place(S),m=S.method==='auto'?p.method:S.method,co=new A.Coordinates(p.lat,p.lon),q=A.CalculationMethod[m]();
  q.madhab=S.asr==='hanafi'?A.Madhab.Hanafi:A.Madhab.Shafi;
  q.highLatitudeRule=A.HighLatitudeRule.recommended(co);
  // Umm al-Qura sets Isha two hours after Maghrib in Ramadan instead of ninety minutes.
  if(m==='UmmAlQura'&&isRamadan(new Date(date.getFullYear(),date.getMonth(),date.getDate(),12)))q.adjustments.isha=30;
  const x=new A.PrayerTimes(co,date,q);
  return{fajr:x.fajr,sunrise:x.sunrise,dhuhr:x.dhuhr,asr:x.asr,maghrib:x.maghrib,isha:x.isha};
}
export function next(S,now=new Date()){
  const tz=place(S).tz;
  for(const add of[0,1]){const day=timesOn(S,dayIn(tz,now,add));for(const k of PRAYERS)if(day[k]>now)return{key:k,at:day[k]}}
}
export const qibla=S=>{const p=place(S);return A.Qibla(new A.Coordinates(p.lat,p.lon))};
