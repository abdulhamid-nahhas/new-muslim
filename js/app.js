import{S,load,save}from'./store.js';
import{t,c,n,setLang,getLang,LANGS,locale}from'./i18n.js';
import{PRAYERS,CITIES,METHODS,place,dayIn,timesOn,next,qibla}from'./prayer.js';
import{icon,badge,pattern,lessonArt,mosque,star}from'./art.js';
import{stopSound,lessonPages,setGlossary,setTitles,setLetters,showTerm}from'./lesson.js';
import{reschedule,available}from'./notify.js';
import{read,hush,canRead,onVoices}from'./speak.js';
import{esc,$,bar}from'./dom.js';

// The letter sounds are ElevenLabs free-plan audio: non-commercial use, with elevenlabs.io named in the title. Keep the name while they are used.
const INDEX=[[1,'path','ابدأ هنا','Start here','یہاں سے شروع کریں','এখান থেকে শুরু করুন'],[2,'star8','أركان الإسلام','Pillars of Islam','ارکانِ اسلام','ইসলামের রুকনসমূহ'],[3,'tree','أركان الإيمان','Pillars of faith','ارکانِ ایمان','ঈমানের রুকনসমূহ'],[4,'heart','الإحسان','Ihsan','احسان','ইহসান'],[5,'drop','الطهارة','Purification','طہارت','পবিত্রতা'],[6,'today','الصلاة','Prayer','نماز','নামাজ'],[7,'letter','الحروف العربية، الصوت من elevenlabs.io','Arabic letters, audio by elevenlabs.io','عربی حروف، آواز: elevenlabs.io','আরবি হরফ, অডিও: elevenlabs.io'],[8,'learn','سور من القرآن','Surahs','قرآن کی سورتیں','কুরআনের সূরা'],[9,'sun','الأذكار','Adhkar','اذکار','যিকির'],[10,'chat','أحاديث صحيحة','Authentic hadiths','صحیح احادیث','সহীহ হাদীস'],[11,'home','حياتك الجديدة','Your new life','آپ کی نئی زندگی','আপনার নতুন জীবন']].map(([id,ic,ar,en,ur,bn])=>({id,ic,title:{ar,en,ur,bn}}));
// The shortest way to the first prayer. Lessons not in the content yet are skipped.
const FIRST=['1.4','1.2','1.3','2.1','5.5','5.7','5.8','5.3','6.1','6.2','8.1','6.6','6.9'];
let DATA,byId={},timer;
const app=$('#app');
const forMe=x=>!x.audience||x.audience==='all'||x.audience===S.sex;
const lessonsOf=s=>(DATA.sections.find(x=>x.section===s)?.lessons||[]).filter(forMe);
const mine=()=>INDEX.flatMap(s=>lessonsOf(s.id));
const path=()=>FIRST.map(i=>byId[i]).filter(l=>l&&forMe(l));
const nextLesson=()=>[...path(),...mine()].find(l=>!S.done.includes(l.id));
const href=l=>'#lesson-'+l.id.replace('.','-');
const go=h=>{if(location.hash===h)route();else location.hash=h};
const clock=(d,tz)=>new Intl.DateTimeFormat(locale(),{hour:'numeric',minute:'2-digit',timeZone:tz}).format(d);
const partOfDay=()=>{const p=place(S),now=new Date(),x=timesOn(S,dayIn(p.tz)),h=36e5;return now<+x.fajr||now>+x.maghrib+h?'night':now<+x.sunrise+h?'dawn':now>+x.maghrib-h?'dusk':'day'};
const cityName=()=>{const p=place(S);return p.name?c(p.name):t('myLoc')};
const jumuah=k=>k==='dhuhr'&&S.sex==='men'&&dayIn(place(S).tz).getDay()===5?'jumuah':k;

const modeSwitch=()=>`<button class="mode" role="switch" aria-checked="${S.theme==='dark'}" aria-label="${t('nightMode')}">${icon('sun',18)}${icon('moon',18)}</button>`;
// Day is the default; the choice is kept on the device.
const theme=()=>{const dark=S.theme==='dark';document.documentElement.dataset.theme=dark?'dark':'light';$('meta[name=theme-color]').content=dark?'#1E1F23':'#E6E5E1';document.querySelectorAll('.mode').forEach(b=>b.setAttribute('aria-checked',dark))};
const lessonRow=l=>`<a class="row" href="${href(l)}"><span class="tick${S.done.includes(l.id)?' on':''}">${S.done.includes(l.id)?icon('check',20):''}</span><span class="grow">${esc(c(l.title))}</span>${icon('fwd',18)}</a>`;
const shell=(tab,html)=>{app.className='tabbed';app.innerHTML=`${html}<nav class="tabs" aria-label="${t('app')}">${[['today','today'],['learn','learn'],['prayer','clock'],['adhkar','sun']].map(([k,i])=>`<a href="#${k}"${k===tab?' aria-current="page"':''}>${icon(i,25)}<span>${t(k)}</span></a>`).join('')}</nav>`};

// First guess for the city: one in the device's time zone. The person can change it on the prayer screen.
const cityHere=()=>{const z=Intl.DateTimeFormat().resolvedOptions().timeZone;return z==='Asia/Riyadh'?'riyadh':CITIES.find(x=>x.tz===z)?.id||S.city};
function welcome(){
  let lang=getLang(),sex=S.sex;
  const draw=()=>{app.className='welcome';app.innerHTML=`${mosque('dawn')}<main><h1>${t('welcome')}</h1><p class="muted">${t('welcomeSub')}</p>
    <div class="chips" role="group" aria-label="${t('language')}">${Object.entries(LANGS).map(([k,v])=>`<button data-l="${k}" lang="${k}" aria-pressed="${k===lang}">${v}</button>`).join('')}</div>
    <h2>${t('choose')}</h2><div class="pick">${[['men','man','<path d="M60 58c-24 0-34 8-36 22h72c-2-14-12-22-36-22z" fill="var(--muted)"/><path d="M53 50h14v14H53z" fill="#C99B73"/><ellipse cx="60" cy="37" rx="14" ry="17" fill="#C99B73"/><path d="M45 32c0-22 30-22 30 0z" fill="#E4D3AE"/>'],['women','woman','<path d="M60 12c-17 0-23 13-23 28 0 13-12 20-14 40h74c-2-20-14-27-14-40 0-15-6-28-23-28z" fill="var(--muted)"/><ellipse cx="60" cy="38" rx="12" ry="15" fill="#C99B73"/>']].map(([k,l,p])=>`<button data-s="${k}" aria-pressed="${k===sex}"><svg width="72" height="66" viewBox="22 8 76 72" aria-hidden="true">${p}</svg>${t(l)}</button>`).join('')}</div>
    <button class="cta" id="go"${sex?'':' disabled'}>${t('start')}</button></main>`;
    app.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{setLang(lang=b.dataset.l);draw()});
    app.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{sex=b.dataset.s;draw()});
    $('#go').onclick=()=>{save({lang,sex,city:cityHere()});reschedule(true);go('#today')}};
  draw();
}

function today(){
  const l=nextLesson(),tz=place(S).tz,day=dayIn(tz),k=Math.floor(Date.UTC(day.getFullYear(),day.getMonth(),day.getDate())/864e5);
  const H=lessonsOf(10).filter(x=>x.items[0].evidence[0].text_ar.length<190),h=H.length&&H[k%H.length],e=h&&h.items[0].evidence[0];
  const acts=mine().flatMap(x=>(x.activities||[]).filter(a=>a.type==='daily_action').flatMap(a=>a.data.actions)),three=acts.length?[0,1,2].map(i=>(k*3+i)%acts.length):[],a=S.action?.day===k?S.action:null;
  // Only Arabic and Urdu have a natural short name for the Hijri era; elsewhere the month name says enough.
  const ownScript=['ar','ur'].includes(getLang());
  const P=path(),greg=new Intl.DateTimeFormat(locale(),{weekday:'long',day:'numeric',month:'long',timeZone:tz}).format(new Date()),hij=new Intl.DateTimeFormat(locale()+(locale().includes('-u-')?'-ca-islamic-umalqura':'-u-ca-islamic-umalqura'),{day:'numeric',month:'long',year:'numeric',timeZone:tz}).formatToParts(new Date()).filter((x,i,a)=>ownScript||x.type!=='era'&&!(x.type==='literal'&&(!i||a[i+1]?.type==='era'||a[i-1].type==='era'))).map(x=>x.value).join('').trim();
  shell('today',`<header class="hero ${partOfDay()}">${mosque(partOfDay(),1)}<div class="hero-t"><div><h1>${t('greet')}</h1><p><bdi>${greg}</bdi> · <bdi>${hij}</bdi></p></div><div class="hero-b">${modeSwitch()}<a class="round" href="#prefs" aria-label="${t('settings')}">${icon('gear')}</a></div></div></header>
  <main><a class="next" href="#prayer"><span><small>${t('nextPrayer')} · ${esc(cityName())}</small><b id="np"></b></span><span class="end"><b id="nt"></b><small id="nc"></small></span></a>
  ${l?`<section><h2>${t('nextStep')}</h2><a class="step" href="${href(l)}">${lessonArt(l)}<span class="step-t"><b>${esc(c(l.title))}</b><span class="muted">${esc(c(l.summary))}</span></span></a></section>`:`<p class="note">${t('allRead')}</p>`}
  <section><h2>${t('firstPath')}</h2><div class="trail">${P.map((x,i)=>`<a href="${href(x)}"${S.done.includes(x.id)?' class="on"':''}>${badge(S.done.includes(x.id)?'✓':n(i+1))}<span>${esc(c(x.title))}</span></a>`).join('')}</div></section>
  ${h?`<section><h2>${t('hadithToday')}</h2><a class="hcard" href="${href(h)}">${pattern('currentColor',.05)}<p class="hd" lang="ar" dir="rtl">${esc(e.text_ar)}</p>${getLang()==='ar'?'':`<p>${esc(c(e.explanation))}</p>`}<span class="ref">${esc(refOf(e))}</span></a></section>`:''}
  ${three.length?`<section><h2>${t('actionToday')}</h2><div class="list">${three.map(i=>`<button class="row act" data-a="${i}" aria-pressed="${a?.i===i}"><span class="tick${a?.i===i?' on':''}">${a?.i===i?icon('check',20):''}</span><span class="grow">${esc(c(acts[i]))}</span></button>`).join('')}</div></section>`:''}</main>`);
  const tick=()=>{const x=next(S),m=Math.max(0,Math.ceil((x.at-Date.now())/6e4)),h=Math.floor(m/60);if(!$('#np'))return;$('#np').textContent=t(jumuah(x.key));$('#nt').textContent=clock(x.at,tz);$('#nc').textContent=span(h,m%60)};
  tick();timer=setInterval(tick,15e3);
  app.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const i=+b.dataset.a;save({action:a?.i===i?null:{day:k,i}});const y=scrollY;today();scrollTo(0,y)});
}
const span=(h,m)=>{const v=`${h?n(h)+' '+t('hr')+' '+n(m)+' '+t('mn'):n(m)+' '+t('mn')}`,l=getLang();return ['ur','bn'].includes(l)?`${v} ${t('in_')}`:`${t('in_')} ${v}`};
const digits=x=>String(x).replace(/\d+/g,d=>n(+d));
export const refOf=e=>e.kind==='quran'?`${c(e.surah_name)} ${n(e.surah)}:${digits(e.ayah)}`:digits(getLang()==='ar'?e.ref:c(e.ref_tr)||e.ref);

function learn(){
  shell('learn',`<header class="top"><h1>${t('yourLessons')}</h1><p>${t('learnSub')}</p></header><main class="secs">${INDEX.map((s,i)=>{const L=lessonsOf(s.id),d=L.filter(l=>S.done.includes(l.id)).length;
    const head=`<span class="ico${i%2?' sand':''}">${icon(s.ic,26)}</span><span class="grow"><b>${c(s.title)}</b><small>${L.length?`${n(d)} ${t('of')} ${n(L.length)} ${t('lessons')}`:t('soon')}</small></span>`;
    return L.length?`<details name="s" id="sec-${s.id}"><summary>${head}${icon('fwd',18)}</summary><div class="list">${L.map(lessonRow).join('')}</div></details>`:`<div class="sec off">${head}</div>`}).join('')}</main>`);
  app.querySelectorAll('details').forEach(d=>d.ontoggle=()=>{if(d.open)try{sessionStorage.sec=d.id}catch{}});
  try{const o=document.getElementById(sessionStorage.sec);if(o){o.open=true;o.scrollIntoView({block:'center'})}}catch{}
}

const ALERT={sound:'bell',silent:'bellq',off:'belloff'};
function prayer(){
  const p=place(S),x=timesOn(S,dayIn(p.tz)),nx=next(S),L=lessonsOf(6);
  shell('prayer',`<header class="hero short ${partOfDay()}">${mosque(partOfDay())}</header><main><div class="between"><div><h1>${t('times')}</h1><p class="muted">${new Intl.DateTimeFormat(locale(),{weekday:'long',day:'numeric',month:'long',timeZone:p.tz}).format(new Date())}</p></div><a class="pill" href="#city">${icon('pin',20)}${esc(cityName())}</a></div>
  <div class="times">${['fajr','sunrise','dhuhr','asr','maghrib','isha'].map(k=>{const on=nx.key===k&&+nx.at===+x[k],a=S.pause?'off':S.alerts[k];return k==='sunrise'?`<div class="time sub">${icon('rise',22)}<span class="grow">${t(k)}</span><span>${clock(x[k],p.tz)}</span></div>`:`<div class="time${on?' on':''}">${icon(k==='fajr'||k==='isha'?'moon':'sun')}<span class="grow">${t(jumuah(k))}${on?` <small>${t('nextPrayer')}</small>`:''}</span><b>${clock(x[k],p.tz)}</b>${available()?`<button class="bell" data-k="${k}" aria-label="${t('alert')} ${t(k)}: ${t('a_'+a)}"${S.pause?' disabled':''}>${icon(ALERT[a],22)}</button>`:''}</div>`}).join('')}</div>
  ${available()?`<p class="hint" id="al" role="status">${t('alertNote')}</p>`:''}
  ${available()&&S.sex==='women'?toggle('pause',t('pause'),t('pauseSub')):''}
  <a class="qrow" href="#qibla"><span class="ico">${icon('compass',26)}</span><b class="grow">${t('qibla')}</b><span>${n(Math.round(qibla(S)))}°</span>${icon('fwd',18)}</a>
  ${L.length?`<h2>${c(INDEX[5].title)}</h2><div class="list">${L.map(lessonRow).join('')}</div>`:''}
  <p class="hint">${S.method==='auto'?methodName(p.method):methodName(S.method)}. ${t('mosqueNote')}</p></main>`);
  app.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const o=['sound','silent','off'],k=b.dataset.k,v=o[(o.indexOf(S.alerts[k])+1)%3];save({alerts:{...S.alerts,[k]:v}});b.innerHTML=icon(ALERT[v],22);b.setAttribute('aria-label',`${t('alert')} ${t(k)}: ${t('a_'+v)}`);$('#al').textContent=`${t(k)}: ${t('a_'+v)}`;reschedule(true)});
  bindToggles();
}
const methodName=m=>c(METHODS[m]);
const toggle=(k,a,b)=>`<label class="tog"><span class="grow"><b>${a}</b><small>${b}</small></span><input type="checkbox" id="t-${k}" data-t="${k}"${S[k]?' checked':''}><i></i></label>`;
const bindToggles=()=>app.querySelectorAll('[data-t]').forEach(i=>i.onchange=()=>{save({[i.dataset.t]:i.checked});reschedule();if(i.dataset.t==='pause')route()});

function city(){
  app.className='';app.innerHTML=`${bar(t('city'),'','#prayer')}<main><button class="cta soft" id="loc">${icon('pin')}${t('locate')}</button><p class="hint" id="msg" role="status"></p><input id="q" type="search" autocomplete="off" placeholder="${t('searchCity')}" aria-label="${t('searchCity')}"><div class="list" id="cl"></div></main>`;
  const fold=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u0652]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه');
  const draw=()=>{const q=fold($('#q').value.trim()),r=CITIES.filter(x=>fold(Object.values(x.name).join(' ')).includes(q));$('#cl').innerHTML=r.map(x=>`<button class="row" data-c="${x.id}"><span class="tick${S.city===x.id?' on':''}">${S.city===x.id?icon('check',20):''}</span><span class="grow">${esc(c(x.name))}</span></button>`).join('')||`<p class="note">${t('noCity')}</p>`;app.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{save({city:b.dataset.c});reschedule();go('#prayer')})};
  $('#q').oninput=draw;draw();
  $('#loc').onclick=()=>{const bad=()=>{const m=$('#msg');if(m)m.textContent=t('locFail')};if(!navigator.geolocation)return bad();
    navigator.geolocation.getCurrentPosition(p=>{save({city:'loc',loc:{lat:p.coords.latitude,lon:p.coords.longitude,tz:Intl.DateTimeFormat().resolvedOptions().timeZone}});reschedule();go('#prayer')},bad,{timeout:12e3,maximumAge:6e5})};
}

let offCompass=()=>{};
function qiblaView(){
  const q=qibla(S);app.className='';
  app.innerHTML=`${bar(t('qibla'),esc(cityName()),'#prayer')}<main class="center"><div class="dial" id="dial"><svg viewBox="0 0 300 300" role="img" aria-label="${t('qibla')} ${Math.round(q)}°">${star(150,150,146,'var(--calm)')}<circle cx="150" cy="150" r="104" fill="var(--card)"/>${[...Array(24)].map((_,i)=>`<path d="M150 52v${i%6?7:13}" stroke="var(--gold-line)" stroke-width="2.500" transform="rotate(${i*15} 150 150)"/>`).join('')}<text x="150" y="86" text-anchor="middle" fill="var(--muted)" font-size="17">${t('north')}</text><g transform="rotate(${q} 150 150)"><path d="M150 150V84" stroke="var(--primary)" stroke-width="6" stroke-linecap="round"/><path d="M132 34l18-9 18 9v26l-18 9-18-9z" fill="#17201F" stroke="var(--muted)"/><path d="M132 41l18 8 18-8v5l-18 8-18-8z" fill="#C9A85C"/></g><circle cx="150" cy="150" r="9" fill="var(--primary)"/></svg></div><p class="deg">${n(Math.round(q))}°</p><p class="muted">${t('qiblaDeg')}</p><button class="cta" id="cmp">${t('qiblaOn')}</button><p class="hint" id="qm" role="status">${S.city==='makkah'?t('qiblaMakkah'):''}</p></main>`;
  $('#cmp').onclick=async()=>{const m=$('#qm'),no=()=>{m.textContent=t('qiblaNo')};
    try{if(window.DeviceOrientationEvent?.requestPermission&&await DeviceOrientationEvent.requestPermission()!=='granted')return no()}catch{return no()}
    let seen=false,was=false;const ev='ondeviceorientationabsolute'in window?'deviceorientationabsolute':'deviceorientation';
    const f=e=>{const h=e.webkitCompassHeading??(e.absolute&&e.alpha!=null?360-e.alpha:null);if(h==null||!$('#dial'))return;seen=true;$('#dial').style.transform=`rotate(${-h}deg)`;const d=Math.abs(((q-h+540)%360)-180),ok=d<5;if(ok&&!was)navigator.vibrate?.(40);was=ok;m.textContent=ok?t('qiblaYes'):''};
    offCompass();addEventListener(ev,f);offCompass=()=>removeEventListener(ev,f);setTimeout(()=>{if(!seen&&m.isConnected)no()},1500)};
}

function adhkar(){
  const L=[...lessonsOf(9),byId['6.9']].filter(Boolean),X=L.length?L:mine().filter(l=>l.id==='10.17');
  shell('adhkar',`<header class="top"><h1>${t('adhkar')}</h1></header><main>${L.length?'':`<p class="note">${t('adhkarSoon')}</p><h2>${t('meanwhile')}</h2>`}<div class="list">${X.map(lessonRow).join('')}</div></main>`);
}

function settings(){
  const seg=(k,o)=>`<div class="chips" role="group">${o.map(([v,l])=>`<button data-set="${k}" data-v="${v}" aria-pressed="${String(S[k])===String(v)}">${l}</button>`).join('')}</div>`;
  app.className='';app.innerHTML=`${bar(t('settings'),'','#today')}<main class="set"><h2>${t('language')}</h2>${seg('lang',Object.entries(LANGS))}<h2>${t('look')}</h2><div class="tog"><b class="grow">${t('nightMode')}</b>${modeSwitch()}</div><h2>${t('path')}</h2>${seg('sex',[['men',t('man')],['women',t('woman')]])}<h2>${t('textSize')}</h2>${seg('size',[[.9,'<span style="font-size:14px">ا A</span>'],[1,'<span style="font-size:17px">ا A</span>'],[1.15,'<span style="font-size:21px">ا A</span>']])}
  ${available()?`<h2>${t('reminders')}</h2>${seg('pre',[[0,t('none')],...[5,10,15].map(x=>[x,`${n(x)} ${t('min')}`])])}<p class="hint">${t('pre')}</p>${toggle('neutral',t('neutral'),t('neutralSub'))}`:''}
  <h2>${t('muezzin')}</h2><div class="list">${DATA.adhans.filter(a=>a.full).map(a=>`<div class="row">${available()?`<button class="row" data-mz="${a.id}"><span class="tick${S.muezzin===a.id?' on':''}">${S.muezzin===a.id?icon('check',20):''}</span><span class="grow">${esc(c(a.name))}</span></button>`:`<span class="grow">${esc(c(a.name))}</span>`}<button class="round" data-ad="${a.full}" aria-label="${t('play')} ${esc(c(a.name))}">${icon('sound',22)}</button>${a.fajr_full?`<button class="pill" data-ad="${a.fajr_full}">${t('fajr')}</button>`:''}</div>`).join('')}</div>
  <h2>${t('method')}</h2><select id="method">${[['auto',`${t('city')}: ${methodName(place(S).method)}`],...Object.keys(METHODS).map(k=>[k,methodName(k)])].map(([k,l])=>`<option value="${k}"${S.method===k?' selected':''}>${esc(l)}</option>`).join('')}</select><h2>${t('asrM')}</h2>${seg('asr',[['standard',t('asr1')],['hanafi',t('asr2')]])}
  <h2>${t('about')}</h2><p class="note">${t('aboutText')}</p><p class="hint">${t('privacy')}</p><details class="credits hint"><summary>${t('credits')}</summary>${DATA.credits.map(x=>`<p dir="auto">${esc(x.join(' · '))}</p>`).join('')}</details></main>`;
  app.querySelectorAll('[data-set]').forEach(b=>b.onclick=()=>{const k=b.dataset.set,v=b.dataset.v;save({[k]:k==='size'||k==='pre'?+v:v});if(k==='lang')setLang(v);size();reschedule();const y=scrollY;settings();scrollTo(0,y)});
  app.querySelectorAll('[data-mz]').forEach(b=>b.onclick=()=>{save({muezzin:b.dataset.mz});reschedule();const y=scrollY;settings();scrollTo(0,y)});
  let au,cur;app.querySelectorAll('[data-ad]').forEach(b=>b.onclick=()=>{au?.pause();if(cur===b){cur=null;return}cur=b;au=new Audio(b.dataset.ad);au.play().catch(()=>{})});stop=()=>au?.pause();
  $('#method').onchange=e=>{save({method:e.target.value});reschedule()};bindToggles();
}
const size=()=>document.documentElement.style.setProperty('--z',S.size);

let stop=()=>{};
// The button appears only when the device has a voice for every language on the page.
function reader(parts){
  const show=()=>{
    if($('#rd')||!canRead(parts))return;
    const face=on=>`${icon(on?'stop':'sound',20)}<span>${t(on?'stopP':'readIt')}</span>`;
    $('main').insertAdjacentHTML('afterbegin',`<button class="pill read" id="rd" aria-pressed="false">${face(false)}</button>`);
    const b=$('#rd');let on=false;const set=v=>{on=v;b.setAttribute('aria-pressed',v);b.innerHTML=face(v)};
    b.onclick=()=>{if(on){hush();set(false);return}stopSound();set(true);read(parts,ok=>{set(false);if(!ok&&!canRead(parts))b.remove()})};
    app.querySelectorAll('[data-play],#sp').forEach(x=>x.addEventListener('click',()=>{if(on){hush();set(false)}}));
  };
  show();onVoices(show);
}
function lesson(l){
  const seq=lessonsOf(+l.id.split('.')[0]),after=seq[seq.indexOf(l)+1],pages=lessonPages(l,forMe);let i=0;
  const home=l.id.startsWith('6.')?'#prayer':l.id.startsWith('9.')?'#adhkar':'#learn';
  const draw=()=>{hush();stop();stop=()=>{};const end=i===pages.length,p=pages[i];app.className='lesson';
    app.innerHTML=`${bar(esc(c(l.title)),end?'':p.sub||'',home)}<div class="prog" aria-hidden="true">${pages.map((_,k)=>`<i${k<=i?' class="on"':''}></i>`).join('')}</div>
    <main class="page">${end?`<div class="fin">${badge('✓',1)}<h2>${t('finished')}</h2><p class="muted">${t('finishedSub')}</p></div>`:p.html}</main>
    <footer class="foot">${i?`<button class="cta soft" id="pv">${end?t('again'):t('prev')}</button>`:''}<button class="cta" id="nx">${end?(after?t('nextLesson'):t('toLessons')):i===pages.length-1?t('done'):t('next')}</button></footer>`;
    scrollTo(0,0);if(!end&&p.mount)stop=p.mount(app)||stop;
    onVoices(null);if(!end&&p.read?.length)reader(p.read);
    $('#nx').onclick=()=>{if(end)return go(after?href(after):home);i++;if(i===pages.length&&!S.done.includes(l.id))save({done:[...S.done,l.id]});draw()};
    if(i)$('#pv').onclick=()=>{i=end?0:i-1;draw()};
    app.querySelectorAll('[data-more]').forEach(b=>b.onclick=()=>{const x=b.previousElementSibling.classList.toggle('clamp');b.textContent=t(x?'more':'less')})};
  draw();
}

function route(){
  clearInterval(timer);hush();stop();stop=()=>{};offCompass();offCompass=()=>{};
  if(!S.sex||!S.lang)return welcome();
  const h=location.hash.slice(1),m=h.match(/^lesson-(\d+)-(\d+)$/),l=m&&byId[m[1]+'.'+m[2]];
  scrollTo(0,0);
  if(l&&forMe(l))lesson(l);else({today,learn,prayer,city,qibla:qiblaView,adhkar,prefs:settings,settings}[h]||today)();
}
await load();
// A language that is no longer offered opens in English.
if(S.lang&&!LANGS[S.lang])save({lang:'en'});
setLang(S.lang||(navigator.language||'ar').slice(0,2));size();theme();
DATA=await(await fetch('data/content.json')).json();
DATA.sections.forEach(s=>s.lessons.forEach(l=>byId[l.id]=l));
setGlossary(DATA.glossary);setTitles(Object.fromEntries(Object.values(byId).map(l=>[l.id,{...l.title,who:l.audience==="all"?"":l.audience}])));setLetters(DATA.sections.find(s=>s.section===7)?.lessons.flatMap(l=>l.items)||[]);
document.addEventListener('click',e=>{if(e.target.closest('.mode')){save({theme:S.theme==='dark'?'light':'dark'});theme();return}const b=e.target.closest('[data-gl]');if(b)showTerm(+b.dataset.gl)});
addEventListener('hashchange',route);document.addEventListener('visibilitychange',()=>{if(!document.hidden)reschedule()});
route();reschedule();
// Lets the site open again without a connection.
navigator.serviceWorker?.register('sw.js').catch(()=>{});
